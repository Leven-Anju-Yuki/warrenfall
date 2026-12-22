"""Recette réelle SQLite + HTTP local ; fournisseur simulé, aucun joueur réel."""
import json
import sqlite3
import sys
import tempfile
import threading
import unittest
import uuid
from contextlib import closing
from concurrent.futures import ThreadPoolExecutor
from http.server import ThreadingHTTPServer
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services.notification_service import Notifications, OneSignal, ProviderError
from services.notification_server import handler
from services.carrot_payments import Pack, Payment, Payments


class FakeProvider:
    def __init__(self):
        self.calls, self.deliveries, self.fail = [], {}, None

    def verify(self, user, subscription, token):
        return token == 'synthetic_push_token_only'

    def send(self, subscription, job, key):
        self.calls.append((subscription, key, job))
        if self.fail == '429':
            self.fail = None
            raise ProviderError('onesignal_http_429', True, 120)
        if self.fail == '401':
            raise ProviderError('onesignal_http_401', False)
        result = self.deliveries.setdefault(key, str(uuid.uuid4()))
        if self.fail == 'crash':
            self.fail = None
            raise SystemExit('process stopped after provider acceptance')
        if self.fail == 'lost_response':
            self.fail = None
            raise ProviderError('timeout_after_acceptance')
        return result


class NotificationTest(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        self.path = Path(self.folder.name) / 'private.sqlite3'
        self.now = 1800000000
        self.provider = FakeProvider()
        self.token, self.sub, self.user = 'a' * 64, str(uuid.uuid4()), str(uuid.uuid4())
        self.service = Notifications(self.path, self.provider, lambda: self.now)
        self.body = {'subscriptionId': self.sub, 'userId': self.user, 'pushToken': 'synthetic_push_token_only'}
        self.service.register(self.token, self.body)

    def job(self, members=None, due=None):
        return {'id': 'exploration:synthetic', 'type': 'exploration_return',
                'dueAt': (self.now - 1 if due is None else due) * 1000,
                'expiresAt': (self.now + 3600) * 1000, 'members': members or ['trip-a']}

    def restart(self):
        return Notifications(self.path, self.provider, lambda: self.now)

    def test_persistence_restart_and_old_save_replay(self):
        self.service.replace(self.token, 1, [self.job()])
        self.assertTrue(self.restart().tick())
        self.restart().replace(self.token, 2, [self.job()])
        self.assertFalse(self.restart().tick())
        self.assertEqual(len(self.provider.deliveries), 1)

    def test_duplicate_revision_and_out_of_order_requests(self):
        self.service.replace(self.token, 10, [self.job()])
        result = self.service.replace(self.token, 9, [])
        self.assertFalse(result['applied'])
        self.assertTrue(self.service.tick())

    def test_cancel_before_due(self):
        self.service.replace(self.token, 1, [self.job()])
        self.service.replace(self.token, 2, [])
        self.assertFalse(self.service.tick())

    def test_unsubscribe_persists_and_blocks_new_schedule(self):
        self.service.replace(self.token, 1, [self.job()])
        self.service.disable(self.token)
        self.assertFalse(self.restart().tick())
        with self.assertRaises(PermissionError):
            self.service.replace(self.token, 2, [self.job()])
        self.service.disable(self.token)  # Idempotent.

    def test_retry_429_and_persistent_key(self):
        self.service.replace(self.token, 1, [self.job()])
        self.provider.fail = '429'
        self.service.tick()
        self.assertFalse(self.restart().tick())
        self.now += 121
        self.assertTrue(self.restart().tick())
        self.assertEqual(self.provider.calls[0][1], self.provider.calls[1][1])

    def test_timeout_after_send_and_regrouped_old_save(self):
        self.service.replace(self.token, 1, [self.job(['trip-a', 'trip-b'])])
        self.provider.fail = 'lost_response'
        self.service.tick()
        self.service.replace(self.token, 2, [self.job(['trip-b'])])
        self.now += 61
        self.restart().tick()
        self.assertEqual(len(self.provider.deliveries), 1)
        self.assertEqual(self.provider.calls[0][1], self.provider.calls[1][1])

    def test_crash_between_provider_and_database_commit(self):
        self.service.replace(self.token, 1, [self.job()])
        self.provider.fail = 'crash'
        with self.assertRaises(SystemExit):
            self.service.tick()
        self.assertTrue(self.restart().tick())
        self.assertEqual(len(self.provider.deliveries), 1)
        self.assertEqual(self.provider.calls[0][1], self.provider.calls[1][1])

    def test_two_workers_only_one_delivery(self):
        self.service.replace(self.token, 1, [self.job()])
        with ThreadPoolExecutor(max_workers=2) as pool:
            list(pool.map(lambda _: self.restart().tick(), range(2)))
        self.assertEqual(len(self.provider.calls), 1)

    def test_bad_auth_and_no_arbitrary_text_or_url(self):
        with self.assertRaises(PermissionError):
            self.service.replace('b' * 64, 1, [])
        self.assertRaises(ValueError, self.service.replace, self.token, 1, [{**self.job(), 'body': 'arbitrary text'}])
        self.assertRaises(ValueError, self.service.replace, self.token, 1, [self.job() for _ in range(65)])
        self.assertRaises(PermissionError, self.service.register, 'b' * 64, {**self.body, 'pushToken': 'another_token_that_is_not_valid'})

    def test_future_and_expired_messages(self):
        self.service.replace(self.token, 1, [self.job(due=self.now + 60)])
        self.assertFalse(self.service.tick())
        self.now += 4000
        self.assertFalse(self.service.tick())
        self.assertEqual(self.service.summary()['jobs']['expired'], 1)

    def test_auth_failure_blocked_not_claimed_sent(self):
        self.service.replace(self.token, 1, [self.job()])
        self.provider.fail = '401'
        self.service.tick()
        self.assertEqual(self.restart().summary()['jobs']['blocked'], 1)
        self.assertEqual(len(self.provider.deliveries), 0)

    def test_payments_and_legacy_data_untouched(self):
        payments = Payments(self.path, [Pack('test', 100, 199, 'eur', 'test-price')])
        order = payments.create_order('authenticated-test-player', 'test', 'click-1')
        payments.attach_session(order['id'], 'verified-test-session')
        payment = Payment('verified-test-session', order['id'], True, 199, 'eur', 'test-price')
        gateway = type('Gateway', (), {'retrieve_payment': lambda _, __: payment})()
        payments.confirm('verified-test-session', gateway)
        with closing(self.service.connect()) as db, db:
            db.execute('CREATE TABLE legacy_save (value TEXT)')
            db.execute('INSERT INTO legacy_save VALUES (?)', ('unchanged bytes',))
        self.service.replace(self.token, 1, [self.job()])
        self.restart().tick()
        self.service.disable(self.token)
        self.assertEqual(payments.purchased_total('authenticated-test-player'), 100)
        with closing(self.service.connect()) as db:
            self.assertEqual(db.execute('SELECT value FROM legacy_save').fetchone()[0], 'unchanged bytes')
            self.assertNotEqual(db.execute('SELECT credential FROM notification_devices').fetchone()[0], self.token)
        copy = Path(self.folder.name) / 'backup.sqlite3'
        with closing(self.service.connect()) as source, closing(sqlite3.connect(copy)) as destination:
            source.backup(destination)
        restored = Notifications(copy, self.provider, lambda: self.now)
        self.assertFalse(restored.tick())

    def test_provider_verifies_token_and_channel(self):
        gateway = OneSignal(str(uuid.uuid4()), 'synthetic-private-key', 'https://example.test/')
        gateway.request = lambda *args: {'subscriptions': [{'id': self.sub, 'type': 'ChromePush', 'enabled': True, 'token': 'valid-token'}]}
        self.assertTrue(gateway.verify(self.user, self.sub, 'valid-token'))
        self.assertFalse(gateway.verify(self.user, self.sub, 'wrong-token'))

    def test_http_real_registration_schedule_dispatch_disable(self):
        origin = 'http://localhost'
        server = ThreadingHTTPServer(('127.0.0.1', 0), handler(self.service, {origin}))
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            base = f'http://127.0.0.1:{server.server_port}'
            def request(path, method='GET', body=None, token=self.token, allowed=origin):
                req = Request(base + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                              headers={'Origin': allowed, 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'})
                with urlopen(req, timeout=5) as response:
                    return json.load(response)
            self.assertTrue(request('/health')['automaticReady'])
            self.assertTrue(request('/v1/installations', 'POST', self.body)['registered'])
            self.assertTrue(request('/v1/schedule', 'PUT', {'revision': 1, 'jobs': [self.job()]})['applied'])
            self.assertTrue(self.restart().tick())
            self.assertTrue(request('/v1/disable', 'POST', {})['disabled'])
            for path, method, body, token, allowed, expected in [
                ('/v1/schedule', 'PUT', {'revision': 2, 'jobs': []}, 'b'*64, origin, 403),
                ('/v1/disable', 'POST', {}, self.token, 'https://other.example', 403),
                ('/private.sqlite3', 'GET', None, self.token, origin, 404),
                ('/v1/schedule', 'PUT', {'revision': 3, 'jobs': [dict(self.job(), carrots=999)]}, self.token, origin, 400),
            ]:
                with self.assertRaises(HTTPError) as caught:
                    request(path, method, body, token, allowed)
                self.assertEqual(caught.exception.code, expected)
        finally:
            server.shutdown()
            server.server_close()
            thread.join()


if __name__ == '__main__':
    unittest.main(verbosity=2)
