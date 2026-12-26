"""File durable des alertes, indépendante des sauvegardes et du portefeuille.

SQLite partageable avec carrot_payments : migrations additives exclusivement.
Le réseau est injecté pour les tests ; aucune simulation ne contacte OneSignal.
"""
import hashlib
import hmac
import json
import re
import sqlite3
import time
import uuid
from contextlib import closing
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError


class ProviderError(Exception):
    def __init__(self, code, retryable=True, retry_after=60):
        super().__init__(code)
        self.code, self.retryable, self.retry_after = code, retryable, retry_after


def identifier(value):
    if not isinstance(value, str) or str(uuid.UUID(value)) != value.lower():
        raise ValueError('Identifiant incorrect')
    return value.lower()


def credential(value):
    if not isinstance(value, str) or not re.fullmatch(r'[a-f0-9]{64}', value):
        raise PermissionError('Authentification requise')
    return hashlib.sha256(value.encode()).hexdigest()


class OneSignal:
    """Clé privée côté serveur seulement ; ni corps réseau ni token dans les logs."""
    def __init__(self, app_id, api_key, game_url):
        self.app_id = identifier(app_id)
        self.api_key, self.game_url = api_key, game_url

    def request(self, method, path, body=None):
        request = Request('https://api.onesignal.com' + path,
                          data=None if body is None else json.dumps(body).encode(),
                          headers={'Authorization': 'Key ' + self.api_key,
                                   'Content-Type': 'application/json'}, method=method)
        try:
            with urlopen(request, timeout=10) as response:
                return json.load(response)
        except HTTPError as error:
            delay = error.headers.get('Retry-After', '60')
            delay = min(3600, max(30, int(delay))) if delay.isdigit() else 60
            raise ProviderError('onesignal_http_' + str(error.code),
                                error.code in (408, 429) or error.code >= 500, delay) from None
        except (URLError, TimeoutError, ValueError, OSError):
            raise ProviderError('onesignal_network_or_invalid_response') from None

    def verify(self, user_id, subscription, push_token):
        result = self.request('GET', f'/apps/{self.app_id}/users/by/onesignal_id/{identifier(user_id)}')
        return any(s.get('id') == subscription and s.get('type') in ('ChromePush', 'FirefoxPush', 'SafariPush', 'WebPush')
                   and s.get('enabled') is True and isinstance(s.get('token'), str)
                   and hmac.compare_digest(s['token'], push_token)
                   for s in result.get('subscriptions', []))

    def send(self, subscription, job, key):
        # Contenu choisi côté serveur : jamais de texte ou lien arbitraire du client.
        if job['type'] == 'event_start':
            titles = {'en': 'A new season begins!', 'fr': 'Une nouvelle période commence !', 'es': '¡Comienza una nueva temporada!', 'de': 'Eine neue Saison beginnt!', 'ja': '新しいシーズンが始まります！'}
            bodies = {'en': 'Seasonal companions are waiting for you in Warrenfall.', 'fr': 'Les compagnons de saison t’attendent à Warrenfall.', 'es': 'Tus compañeros de temporada te esperan en Warrenfall.', 'de': 'Die saisonalen Gefährten warten in Warrenfall auf dich.', 'ja': '季節の仲間たちがWarrenfallで待っています。'}
        else:
            titles = {'en': 'An exploration is complete!', 'fr': 'Une exploration est terminée !', 'es': '¡Una exploración ha terminado!', 'de': 'Eine Erkundung ist abgeschlossen!', 'ja': '探索が完了しました！'}
            bodies = {'en': 'Discover your findings in Garden → Explore.', 'fr': 'Les trouvailles t’attendent dans le Jardin → Explorer.', 'es': 'Descubre tus hallazgos en Jardín → Explorar.', 'de': 'Deine Funde warten unter Garten → Erkunden.', 'ja': '庭の探索メニューで見つけたものを確認しよう。'}
        result = self.request('POST', '/notifications?c=push', {
            'app_id': self.app_id, 'include_subscription_ids': [subscription],
            'target_channel': 'push', 'headings': titles,
            'contents': bodies, 'web_url': self.game_url,
            'idempotency_key': key, 'ttl': max(1, min(21600, int(job['expiresAt'] - time.time()))),
        })
        if not result.get('id'):
            raise ProviderError('onesignal_no_recipient', False)
        return identifier(result['id'])


class Notifications:
    def __init__(self, database, provider=None, clock=time.time):
        self.database, self.provider, self.clock = str(database), provider, clock
        Path(database).parent.mkdir(parents=True, exist_ok=True)
        with closing(self.connect()) as db:
            db.executescript('''
                PRAGMA journal_mode=WAL;
                CREATE TABLE IF NOT EXISTS notification_schema (
                    version INTEGER PRIMARY KEY, applied_at TEXT DEFAULT CURRENT_TIMESTAMP);
                INSERT OR IGNORE INTO notification_schema(version) VALUES(1);
                CREATE TABLE IF NOT EXISTS notification_devices (
                    subscription TEXT PRIMARY KEY, credential TEXT NOT NULL UNIQUE,
                    enabled INTEGER NOT NULL DEFAULT 1, revision INTEGER NOT NULL DEFAULT 0,
                    updated REAL NOT NULL);
                CREATE TABLE IF NOT EXISTS notification_jobs (
                    device TEXT NOT NULL REFERENCES notification_devices(subscription),
                    logical_key TEXT NOT NULL, payload TEXT NOT NULL,
                    idempotency TEXT NOT NULL UNIQUE, state TEXT NOT NULL,
                    due REAL NOT NULL, expires REAL NOT NULL, attempts INTEGER NOT NULL DEFAULT 0,
                    next_attempt REAL NOT NULL, provider_id TEXT, last_error TEXT,
                    PRIMARY KEY(device, logical_key));
                CREATE INDEX IF NOT EXISTS notification_jobs_due ON notification_jobs(state,next_attempt,due);
                CREATE TABLE IF NOT EXISTS notification_receipts (
                    device TEXT NOT NULL, atom TEXT NOT NULL, accepted REAL NOT NULL,
                    PRIMARY KEY(device,atom));
            ''')

    def connect(self):
        db = sqlite3.connect(self.database, timeout=15)
        db.row_factory = sqlite3.Row
        db.execute('PRAGMA foreign_keys=ON')
        return db

    def register(self, token, body):
        hashed = credential(token)
        if set(body) != {'subscriptionId', 'userId', 'pushToken'}:
            raise ValueError('Inscription incorrecte')
        subscription, user = identifier(body['subscriptionId']), identifier(body['userId'])
        push_token = body['pushToken']
        if not isinstance(push_token, str) or not 16 <= len(push_token) <= 8192:
            raise ValueError('Jeton de notification incorrect')
        if not self.provider:
            raise ProviderError('provider_not_configured')
        if not self.provider.verify(user, subscription, push_token):
            raise PermissionError('Abonnement non vérifié')
        with closing(self.connect()) as db, db:
            db.execute('BEGIN IMMEDIATE')
            previous = db.execute('SELECT subscription FROM notification_devices WHERE credential=?', (hashed,)).fetchone()
            if previous and previous['subscription'] != subscription:
                raise ValueError('Appareil déjà lié à un autre abonnement')
            db.execute('''INSERT INTO notification_devices(subscription,credential,updated) VALUES(?,?,?)
                ON CONFLICT(subscription) DO UPDATE SET credential=excluded.credential,enabled=1,updated=excluded.updated''',
                       (subscription, hashed, self.clock()))
        return {'registered': True}

    def authenticated(self, db, token):
        row = db.execute('SELECT * FROM notification_devices WHERE credential=?', (credential(token),)).fetchone()
        if not row:
            raise PermissionError('Appareil inconnu')
        return row

    def jobs(self, values):
        if not isinstance(values, list) or len(values) > 64:
            raise ValueError('Programme trop volumineux')
        now, jobs = self.clock(), []
        for value in values:
            if not isinstance(value, dict) or set(value) - {'id', 'type', 'dueAt', 'expiresAt', 'members'}:
                raise ValueError('Contenu de programme incorrect')
            kind, name = value.get('type'), value.get('id')
            if kind not in ('event_start', 'exploration_return') or not isinstance(name, str) or not 1 <= len(name) <= 160:
                raise ValueError('Catégorie incorrecte')
            if kind == 'event_start' and not re.fullmatch(r'event:(noel|paques|halloween|nouvel_an_chinois):20\d\d', name):
                raise ValueError('Période incorrecte')
            due, expires = value.get('dueAt'), value.get('expiresAt')
            if any(type(n) not in (int, float) for n in (due, expires)):
                raise ValueError('Date incorrecte')
            due, expires = due / 1000, expires / 1000
            horizon = 370 if kind == 'event_start' else 31
            if not now - 86400 <= due <= now + horizon * 86400 or not due < expires <= due + 86400:
                raise ValueError('Échéance incorrecte')
            members = value.get('members', [])
            if (not isinstance(members, list) or len(members) > 16 or
                any(not isinstance(m, str) or not 1 <= len(m) <= 160 for m in members)):
                raise ValueError('Membres incorrects')
            if kind == 'exploration_return' and not members:
                raise ValueError('Exploration sans identifiant')
            atoms = sorted(set('trip:' + m for m in members)) if kind == 'exploration_return' else [name]
            jobs.append({'type': kind, 'dueAt': due, 'expiresAt': expires, 'atoms': atoms})
        return jobs

    def replace(self, token, revision, values):
        if type(revision) is not int or not 0 < revision < 9007199254740991:
            raise ValueError('Révision incorrecte')
        jobs, now = self.jobs(values), self.clock()
        with closing(self.connect()) as db, db:
            db.execute('BEGIN IMMEDIATE')
            device = self.authenticated(db, token)
            if revision <= device['revision']:
                return {'applied': False, 'revision': device['revision']}
            if not device['enabled']:
                raise PermissionError('Notifications désactivées')
            device = device['subscription']
            db.execute("UPDATE notification_jobs SET state='cancelled' WHERE device=? AND state='pending'", (device,))
            # Un groupe garde sa clé même après regroupement par une ancienne
            # sauvegarde ou après une réponse réseau perdue. Ses atomes ne sont
            # jamais réattribués à une deuxième requête fournisseur.
            owners = {}
            for row in db.execute('SELECT * FROM notification_jobs WHERE device=?', (device,)):
                for atom in json.loads(row['payload'])['atoms']:
                    owners[atom] = row
            for job in jobs:
                job['atoms'] = [atom for atom in job['atoms'] if not db.execute(
                    'SELECT 1 FROM notification_receipts WHERE device=? AND atom=?', (device, atom)).fetchone()]
                if not job['atoms'] or job['expiresAt'] <= now:
                    continue
                for atom in job['atoms']:
                    previous = owners.get(atom)
                    if previous and previous['state'] in ('pending', 'cancelled'):
                        db.execute("UPDATE notification_jobs SET state='pending' WHERE device=? AND logical_key=?",
                                   (device, previous['logical_key']))
                job['atoms'] = [atom for atom in job['atoms'] if atom not in owners]
                if not job['atoms']:
                    continue
                key = hashlib.sha256(json.dumps([job['type'], job['atoms']], sort_keys=True).encode()).hexdigest()
                db.execute('''INSERT INTO notification_jobs(device,logical_key,payload,idempotency,state,due,expires,next_attempt)
                    VALUES(?,?,?,?,'pending',?,?,?)''',
                           (device, key, json.dumps(job), str(uuid.uuid4()), job['dueAt'], job['expiresAt'], max(now, job['dueAt'])))
                owners.update({atom: {'state': 'pending', 'logical_key': key} for atom in job['atoms']})
            db.execute('UPDATE notification_devices SET revision=?,updated=? WHERE subscription=?', (revision, now, device))
        return {'applied': True, 'revision': revision}

    def disable(self, token):
        with closing(self.connect()) as db, db:
            db.execute('BEGIN IMMEDIATE')
            device = self.authenticated(db, token)['subscription']
            db.execute('UPDATE notification_devices SET enabled=0,updated=? WHERE subscription=?', (self.clock(), device))
            db.execute("UPDATE notification_jobs SET state='cancelled' WHERE device=? AND state='pending'", (device,))
        return {'disabled': True}

    def tick(self):
        """Un envoi par transaction : arrêt brutal => rollback, même clé au redémarrage.

        Le verrou sérialise aussi le désabonnement. Après confirmation HTTP de
        désactivation, aucun nouvel envoi ne peut commencer pour cet appareil.
        Un message déjà accepté chez OneSignal ne peut plus être rappelé.
        """
        if not self.provider:
            return False
        now = self.clock()
        with closing(self.connect()) as db, db:
            db.execute('BEGIN IMMEDIATE')
            db.execute("UPDATE notification_jobs SET state='expired' WHERE state='pending' AND expires<=?", (now,))
            row = db.execute('''SELECT j.* FROM notification_jobs j JOIN notification_devices d ON d.subscription=j.device
                WHERE d.enabled=1 AND j.state='pending' AND j.due<=? AND j.next_attempt<=?
                ORDER BY j.due LIMIT 1''', (now, now)).fetchone()
            if not row:
                return False
            job = json.loads(row['payload'])
            if any(db.execute('SELECT 1 FROM notification_receipts WHERE device=? AND atom=?', (row['device'], atom)).fetchone()
                   for atom in job['atoms']):
                db.execute("UPDATE notification_jobs SET state='cancelled' WHERE device=? AND logical_key=?", (row['device'], row['logical_key']))
                return True
            try:
                provider_id = self.provider.send(row['device'], job, row['idempotency'])
            except ProviderError as error:
                state = 'pending' if error.retryable else 'blocked'
                delay = min(3600, max(error.retry_after, 30 * 2 ** min(row['attempts'], 7)))
                db.execute('''UPDATE notification_jobs SET state=?,attempts=attempts+1,next_attempt=?,last_error=?
                    WHERE device=? AND logical_key=?''', (state, now + delay, error.code, row['device'], row['logical_key']))
            else:
                if not provider_id:
                    raise ValueError('Réponse fournisseur sans identifiant')
                db.execute("UPDATE notification_jobs SET state='sent',attempts=attempts+1,provider_id=?,last_error=NULL WHERE device=? AND logical_key=?",
                           (provider_id, row['device'], row['logical_key']))
                db.executemany('INSERT OR IGNORE INTO notification_receipts(device,atom,accepted) VALUES(?,?,?)',
                               [(row['device'], atom, now) for atom in job['atoms']])
        return True

    def summary(self):
        with closing(self.connect()) as db:
            counts = {row['state']: row['n'] for row in db.execute('SELECT state,COUNT(*) n FROM notification_jobs GROUP BY state')}
            errors = [dict(row) for row in db.execute('SELECT last_error code,COUNT(*) count FROM notification_jobs WHERE last_error IS NOT NULL GROUP BY last_error')]
        return {'automaticReady': self.provider is not None, 'jobs': counts, 'errors': errors}
