"""Tests sans réseau, sans clés et sans ouverture d'une sauvegarde joueur."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from dataclasses import replace
from services.carrot_payments import Pack, Payment, Payments


class PurchasesTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        # Tarifs fictifs de test seulement, aucune offre commerciale publiée.
        self.pack = Pack("test", 100, 199, "eur", "price_test_only")
        self.path = Path(self.temp.name) / "payments.sqlite"
        self.service = Payments(self.path, [self.pack])
        self.order = self.service.create_order("player-a", "test", "click-1")
        self.service.attach_session(self.order["id"], "session-test")
        self.payment = Payment("session-test", self.order["id"], True, 199, "eur", "price_test_only")

    def gateway(self, payment=None):
        value = self.payment if payment is None else payment
        return type("FakeGateway", (), {"retrieve_payment": lambda _, session: value})()

    def test_paid_once_and_survives_restart(self):
        self.assertTrue(self.service.confirm("session-test", self.gateway()))
        restored = Payments(self.path, [self.pack])
        self.assertFalse(restored.confirm("session-test", self.gateway()))
        self.assertEqual(restored.purchased_total("player-a"), 100)
        self.assertEqual(restored.purchased_total("player-b"), 0)

    def test_concurrent_notifications(self):
        with ThreadPoolExecutor(max_workers=4) as pool:
            results = list(pool.map(lambda _: self.service.confirm("session-test", self.gateway()), range(8)))
        self.assertEqual(sum(results), 1)
        self.assertEqual(self.service.purchased_total("player-a"), 100)

    def test_unpaid_then_delayed_success(self):
        self.assertFalse(self.service.confirm("session-test", self.gateway(replace(self.payment, paid=False))))
        self.assertEqual(self.service.purchased_total("player-a"), 0)
        self.assertTrue(self.service.confirm("session-test", self.gateway()))

    def test_mismatch_never_credits(self):
        for changes in [dict(session_id="other"), dict(order_id="other"), dict(amount_minor=1),
                        dict(currency="usd"), dict(provider_price="unknown"), dict(quantity=2),
                        dict(live=True), dict(amount_minor=True), dict(quantity=True)]:
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                self.service.confirm("session-test", self.gateway(replace(self.payment, **changes)))
        self.assertEqual(self.service.purchased_total("player-a"), 0)

    def test_create_idempotent_and_frozen_amount(self):
        changed = Payments(self.path, [replace(self.pack, carrots=500, amount_minor=999)])
        order = changed.create_order("player-a", "test", "click-1")
        self.assertEqual(order["id"], self.order["id"])
        self.assertEqual(order["carrots"], 100)
        self.assertEqual(order["amount"], 199)
        with self.assertRaises(ValueError):
            changed.create_order("player-a", "other", "click-1")

    def test_missing_pack_or_player(self):
        for args in [("", "test", "id"), ("player", "unknown", "id"), ("player", "test", "")]:
            with self.assertRaises(ValueError):
                self.service.create_order(*args)

    def test_provider_failure_no_credit_and_retry(self):
        class Offline:
            def retrieve_payment(self, session):
                raise ConnectionError("provider unavailable")
        with self.assertRaises(ConnectionError):
            self.service.confirm("session-test", Offline())
        self.assertEqual(self.service.purchased_total("player-a"), 0)
        self.assertTrue(self.service.confirm("session-test", self.gateway()))

    def test_cannot_rebind_session(self):
        with self.assertRaises(ValueError):
            self.service.attach_session(self.order["id"], "another-session")


if __name__ == "__main__":
    unittest.main(verbosity=2)
