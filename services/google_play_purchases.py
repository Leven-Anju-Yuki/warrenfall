"""Préparation Google Play : registre de TEST séparé des sauvegardes des joueurs.

Aucune route publique et aucun crédit utilisable dans le jeu. L'appelant devra
authentifier le compte avant de fournir son identifiant opaque associé à Play.
Les achats réels sont volontairement refusés tant que le portefeuille serveur,
les remboursements et l'application Android ne sont pas raccordés.
"""
from contextlib import closing
import sqlite3
from urllib.parse import quote


class GooglePlayGateway:
    """Utilise une session OAuth google-auth configurée côté serveur seulement.

    Fournir google.auth.transport.requests.AuthorizedSession(credentials) avec
    le scope androidpublisher. Aucun secret ni jeton OAuth ne vient du client.
    Une panne, un refus d'accès ou une réponse invalide ne doit jamais créditer.
    """
    def __init__(self, authorized_session, package_name):
        if not isinstance(package_name, str) or not package_name or "/" in package_name:
            raise ValueError("Package Android incorrect")
        self.session = authorized_session
        self.package = package_name

    def get_purchase(self, token):
        if not isinstance(token, str) or not 1 <= len(token) <= 4096:
            raise ValueError("Jeton d'achat incorrect")
        url = ("https://androidpublisher.googleapis.com/androidpublisher/v3/applications/"
               + quote(self.package, safe="") + "/purchases/productsv2/tokens/"
               + quote(token, safe=""))
        try:
            response = self.session.get(url, timeout=20)
        except Exception:
            # Les exceptions HTTP peuvent embarquer l'URL privée du reçu.
            raise ConnectionError("Vérification Google Play interrompue ; réessayer ultérieurement") from None
        # Ne pas journaliser l'URL : elle contient le jeton d'achat privé.
        if response.status_code != 200:
            raise ConnectionError(f"Vérification Google Play indisponible (HTTP {response.status_code})")
        value = response.json()
        if not isinstance(value, dict):
            raise ValueError("Réponse Google Play incorrecte")
        return value


class GooglePlayTestPurchases:
    """Journal additif et idempotent : un jeton = un achat de test, même après panne.

    Le nombre de carottes provient de la configuration serveur, jamais du
    téléphone. Le compte opaque est fourni par l'authentification serveur future,
    pas par un champ libre dans une requête. Aucun lien avec localStorage/JSON.
    """
    def __init__(self, database, products):
        self.database = str(database)
        self.products = dict(products)
        if not self.products or any(
            not isinstance(key, str) or not key or type(value) is not int
            or not 0 < value <= 1_000_000 for key, value in self.products.items()
        ):
            raise ValueError("Produits de test incorrects")
        with closing(self.connect()) as db, db:
            db.execute("""CREATE TABLE IF NOT EXISTS google_play_test_purchases (
                token TEXT PRIMARY KEY, account TEXT NOT NULL, product TEXT NOT NULL,
                carrots INTEGER NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )""")

    def connect(self):
        db = sqlite3.connect(self.database, timeout=15)
        db.row_factory = sqlite3.Row
        return db

    def verify(self, authenticated_account, product, token, gateway):
        if (not isinstance(authenticated_account, str)
            or not 1 <= len(authenticated_account) <= 64
            or not isinstance(product, str) or product not in self.products
            or not isinstance(token, str) or not 1 <= len(token) <= 4096):
            raise ValueError("Demande d'achat incorrecte")
        # Retrouver un résultat déjà validé permet une reprise pendant une panne
        # Google sans re-traiter un achat ni recréer un crédit.
        with closing(self.connect()) as db:
            previous = db.execute("SELECT * FROM google_play_test_purchases WHERE token=?", (token,)).fetchone()
        if previous:
            return self._previous(previous, authenticated_account, product)

        purchase = gateway.get_purchase(token)
        if not isinstance(purchase, dict):
            raise ValueError("Réponse Google Play incorrecte")
        state = purchase.get("purchaseStateContext")
        if not isinstance(state, dict):
            raise ValueError("État Google Play manquant")
        if state.get("purchaseState") in ("PENDING", "CANCELLED"):
            return {"status": state["purchaseState"].lower(), "credited": False}
        if state.get("purchaseState") != "PURCHASED":
            raise ValueError("État Google Play inconnu")
        test = purchase.get("testPurchaseContext")
        if not isinstance(test, dict) or test.get("fopType") != "TEST":
            raise ValueError("Les achats réels ne sont pas activés")
        if purchase.get("obfuscatedExternalAccountId") != authenticated_account:
            raise ValueError("Cet achat appartient à un autre compte")
        items = purchase.get("productLineItem")
        if (not isinstance(items, list) or len(items) != 1
            or not isinstance(items[0], dict) or items[0].get("productId") != product):
            raise ValueError("Produit Google Play incorrect")
        offer = items[0].get("productOfferDetails")
        if (not isinstance(offer, dict) or type(offer.get("quantity")) is not int
            or offer["quantity"] != 1 or type(offer.get("refundableQuantity")) is not int
            or offer["refundableQuantity"] != 1
            or "rentOfferDetails" in offer or "preorderOfferDetails" in offer
            or offer.get("consumptionState") != "CONSUMPTION_STATE_YET_TO_BE_CONSUMED"):
            raise ValueError("Achat remboursé, déjà consommé ou offre non prise en charge")

        with closing(self.connect()) as db, db:
            db.execute("BEGIN IMMEDIATE")
            previous = db.execute("SELECT * FROM google_play_test_purchases WHERE token=?", (token,)).fetchone()
            if previous:
                return self._previous(previous, authenticated_account, product)
            db.execute("INSERT INTO google_play_test_purchases(token,account,product,carrots) VALUES (?,?,?,?)",
                       (token, authenticated_account, product, self.products[product]))
        return {"status": "verified_test", "credited": False, "new": True}

    @staticmethod
    def _previous(row, account, product):
        if row["account"] != account or row["product"] != product:
            raise ValueError("Jeton d'achat déjà associé à un autre compte ou produit")
        return {"status": "verified_test", "credited": False, "new": False}
