"""API locale/derrière proxy HTTPS, avec worker interne ; aucune tâche Windows.

Lancement depuis la racine : python -m services.notification_server --init
Puis --serve. La clé OneSignal provient exclusivement de l'environnement.
"""
import argparse
import json
import os
import threading
import time
from collections import OrderedDict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
from .notification_service import Notifications, OneSignal, ProviderError
from .carrot_payments import Payments

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DB = ROOT / '.cloudinary-local/server-data/warrenfall.sqlite3'


def handler(service, origins):
    rates, rate_lock = OrderedDict(), threading.Lock()

    class Handler(BaseHTTPRequestHandler):
        # Pas de fichiers statiques, pas de paramètres privés dans les journaux.
        def log_message(self, *_):
            pass

        def setup(self):
            super().setup()
            self.connection.settimeout(20)

        def reply(self, status, value):
            data = json.dumps(value, ensure_ascii=False).encode()
            self.send_response(status)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.send_header('Content-Length', str(len(data)))
            self.send_header('Vary', 'Origin')
            if self.headers.get('Origin') in origins:
                self.send_header('Access-Control-Allow-Origin', self.headers['Origin'])
                self.send_header('Access-Control-Allow-Headers', 'Authorization, Content-Type')
                self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS')
            self.end_headers()
            self.wfile.write(data)

        def do_OPTIONS(self):
            self.reply(204 if self.headers.get('Origin') in origins else 403, {})

        def do_GET(self):
            if self.path == '/health':
                self.reply(200, {'service': 'warrenfall-notifications', 'version': 1,
                                 'automaticReady': service.provider is not None})
            else:
                self.reply(404, {'error': 'not_found'})

        def process(self):
            if self.headers.get('Origin') not in origins:
                self.reply(403, {'error': 'origin_not_allowed'})
                return
            now, ip = time.monotonic(), self.client_address[0]
            with rate_lock:
                count, started = rates.get(ip, (0, now))
                if now - started > 60:
                    count, started = 0, now
                rates[ip] = count + 1, started
                rates.move_to_end(ip)
                while len(rates) > 4096:
                    rates.popitem(last=False)
            if count >= 60:
                self.reply(429, {'error': 'rate_limit'})
                return
            try:
                length = int(self.headers.get('Content-Length', '0'))
                if not 0 < length <= 32768 or self.headers.get_content_type() != 'application/json':
                    self.reply(413, {'error': 'invalid_body_size_or_type'})
                    return
                authorization = self.headers.get('Authorization', '')
                if not authorization.startswith('Bearer '):
                    raise PermissionError()
                token = authorization[7:]
                body = json.loads(self.rfile.read(length))
                if not isinstance(body, dict):
                    raise ValueError()
                if self.command == 'POST' and self.path == '/v1/installations':
                    result = service.register(token, body)
                elif self.command == 'PUT' and self.path == '/v1/schedule' and set(body) == {'revision', 'jobs'}:
                    result = service.replace(token, body['revision'], body['jobs'])
                elif self.command == 'POST' and self.path == '/v1/disable' and not body:
                    result = service.disable(token)
                else:
                    self.reply(404, {'error': 'not_found'})
                    return
                self.reply(200, result)
            except PermissionError:
                self.reply(403, {'error': 'device_not_authorized'})
            except (ValueError, KeyError, TypeError):
                self.reply(400, {'error': 'invalid_request'})
            except ProviderError as error:
                self.reply(503, {'error': error.code})
            except Exception:
                self.reply(503, {'error': 'service_unavailable'})

        do_POST = do_PUT = process

    return Handler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--database', type=Path, default=DEFAULT_DB)
    parser.add_argument('--init', action='store_true')
    parser.add_argument('--serve', action='store_true')
    parser.add_argument('--once', action='store_true')
    parser.add_argument('--backup', action='store_true')
    parser.add_argument('--port', type=int, default=8769)
    args = parser.parse_args()
    config = json.loads((ROOT / 'notifications-config.json').read_text(encoding='utf-8-sig'))
    key = os.environ.get('WARRENFALL_ONESIGNAL_API_KEY', '')
    provider = OneSignal(config['appId'], key, config['gameUrl']) if key else None
    service = Notifications(args.database, provider)
    # Même schéma d'achats, sans créer ni confirmer une seule commande.
    Payments(args.database, [])
    if args.backup:
        import sqlite3
        from contextlib import closing
        folder = args.database.parent / 'backups'
        folder.mkdir(exist_ok=True)
        destination = folder / ('warrenfall-' + str(time.time_ns()) + '.sqlite3')
        with closing(service.connect()) as source, closing(sqlite3.connect(destination)) as target:
            source.backup(target)
        print('Copie cohérente conservée :', destination)
    if args.once:
        service.tick()
    print(json.dumps(service.summary()))
    if not args.serve:
        return
    origins = {config['origin']}
    for origin in os.environ.get('WARRENFALL_NOTIFICATION_LOCAL_ORIGINS', '').split(','):
        if origin and urlparse(origin).hostname in ('localhost', '127.0.0.1'):
            origins.add(origin)
    server = ThreadingHTTPServer(('127.0.0.1', args.port), handler(service, origins))
    stop = threading.Event()

    def worker():
        while not stop.is_set():
            try:
                worked = service.tick()
            except Exception:
                # Aucun détail contenant des identifiants ; les jobs restent durables.
                print('notification_worker_error', flush=True)
                worked = False
            stop.wait(0.1 if worked else 5)

    thread = threading.Thread(target=worker, daemon=True)
    thread.start()
    print(f'API locale sur http://127.0.0.1:{args.port}, arrêt : Ctrl+C', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        stop.set()
        server.server_close()
        thread.join(timeout=15)


if __name__ == '__main__':
    main()
