"""Réponses au format officiel Play, base temporaire, aucun paiement réel."""
import copy
from contextlib import closing
import sqlite3
import sys
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from services.google_play_purchases import GooglePlayGateway, GooglePlayTestPurchases


class PlayTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path = Path(self.temp.name) / "test.sqlite"
        with closing(sqlite3.connect(self.path)) as db, db:
            db.execute("CREATE TABLE legacy_progress (data TEXT)")
            db.execute("INSERT INTO legacy_progress VALUES (?)", ('{"carrots":77,"inventory":{"old":3}}',))
        self.service = GooglePlayTestPurchases(self.path, {"test_carrots_100": 100})
        self.purchase = {
            "purchaseStateContext": {"purchaseState": "PURCHASED"},
            "testPurchaseContext": {"fopType": "TEST"},
            "obfuscatedExternalAccountId": "opaque-server-account",
            "productLineItem": [{"productId": "test_carrots_100", "productOfferDetails": {
                "quantity": 1, "refundableQuantity": 1,
                "consumptionState": "CONSUMPTION_STATE_YET_TO_BE_CONSUMED"}}]
        }

    def verify(self, value=None, account="opaque-server-account", token="test-token"):
        data = self.purchase if value is None else value
        gateway = type("Gateway", (), {"get_purchase": lambda _, token: copy.deepcopy(data)})()
        return self.service.verify(account, "test_carrots_100", token, gateway)

    def test_once_restart_and_catalog_change(self):
        self.assertTrue(self.verify()["new"])
        self.service = GooglePlayTestPurchases(self.path, {"test_carrots_100": 900})
        self.assertFalse(self.verify()["new"])
        with closing(sqlite3.connect(self.path)) as db:
            self.assertEqual(db.execute("SELECT carrots FROM google_play_test_purchases").fetchall(), [(100,)])
            self.assertEqual(db.execute("SELECT data FROM legacy_progress").fetchone()[0], '{"carrots":77,"inventory":{"old":3}}')

    def test_concurrent_deliveries(self):
        with ThreadPoolExecutor(max_workers=4) as pool:
            results = list(pool.map(lambda _: self.verify(), range(8)))
        self.assertEqual(sum(r["new"] for r in results), 1)
        self.assertTrue(all(r["credited"] is False for r in results))

    def test_pending_cancelled_then_completed(self):
        for state in ("PENDING", "CANCELLED"):
            value = copy.deepcopy(self.purchase)
            value["purchaseStateContext"]["purchaseState"] = state
            self.assertFalse(self.verify(value)["credited"])
        self.assertTrue(self.verify()["new"])

    def test_real_payment_and_wrong_owner_rejected(self):
        for change in ({"testPurchaseContext": None}, {"testPurchaseContext": {}},
                       {"obfuscatedExternalAccountId": "another"},
                       {"purchaseStateContext": {}}, {"productLineItem": []}):
            with self.subTest(change=change), self.assertRaises(ValueError):
                self.verify({**self.purchase, **change})

    def test_invalid_refunded_consumed_or_multi_quantity(self):
        for change in ({"quantity": 2}, {"quantity": True}, {"refundableQuantity": 0},
                       {"consumptionState": "CONSUMPTION_STATE_CONSUMED"},
                       {"rentOfferDetails": {}}, {"preorderOfferDetails": {}}):
            value = copy.deepcopy(self.purchase)
            value["productLineItem"][0]["productOfferDetails"].update(change)
            with self.subTest(change=change), self.assertRaises(ValueError):
                self.verify(value)
        value = copy.deepcopy(self.purchase)
        value["productLineItem"][0]["productId"] = "other"
        with self.assertRaises(ValueError):
            self.verify(value)

    def test_replay_other_account(self):
        self.verify()
        with self.assertRaises(ValueError):
            self.verify(account="different")

    def test_api_failure_retry_without_duplicate(self):
        class Offline:
            def get_purchase(self, token):
                raise TimeoutError("offline")
        with self.assertRaises(TimeoutError):
            self.service.verify("opaque-server-account", "test_carrots_100", "test-token", Offline())
        self.assertTrue(self.verify()["new"])
        # Résultat déjà attesté relu localement après redémarrage/panne réseau.
        self.assertFalse(self.service.verify("opaque-server-account", "test_carrots_100", "test-token", Offline())["new"])

    def test_http_timeout_encoding_and_sanitized_errors(self):
        class Session:
            def get(self, url, timeout):
                self.url, self.timeout = url, timeout
                return type("Response", (), {"status_code": 429})()
        session = Session()
        gateway = GooglePlayGateway(session, "test.warrenfall")
        with self.assertRaises(ConnectionError) as error:
            gateway.get_purchase("secret/token?abc")
        self.assertNotIn("secret", str(error.exception))
        self.assertTrue(session.url.endswith("secret%2Ftoken%3Fabc"))
        self.assertEqual(session.timeout, 20)


if __name__ == "__main__":
    unittest.main()
