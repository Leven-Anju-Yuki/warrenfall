"""Moteur serveur des achats. Aucun accès aux sauvegardes locales du jeu.

Ce module n'expose pas de serveur HTTP : l'identité joueur devra provenir
d'une authentification serveur, jamais d'un identifiant envoyé librement.
Le prestataire est injecté pour tester sans paiement ni identifiant réel.
"""
from dataclasses import dataclass
from contextlib import closing
import sqlite3
import uuid

MAX_SAFE_INTEGER = 9007199254740991


@dataclass(frozen=True)
class Pack:
    id: str
    carrots: int
    amount_minor: int  # Centimes, jamais des nombres flottants.
    currency: str
    provider_price: str


@dataclass(frozen=True)
class Payment:
    session_id: str
    order_id: str
    paid: bool
    amount_minor: int
    currency: str
    provider_price: str
    quantity: int = 1
    live: bool = False


class Payments:
    def __init__(self, database, packs, *, live=False):
        self.database = str(database)
        self.packs = {p.id: p for p in packs}
        if len(self.packs) != len(packs):
            raise ValueError("Pack dupliqué")
        for p in packs:
            if (not p.id or not p.provider_price or p.currency != "eur"
                or type(p.carrots) is not int or not 0 < p.carrots <= MAX_SAFE_INTEGER
                or type(p.amount_minor) is not int or p.amount_minor <= 0):
                raise ValueError("Pack incorrect")
        self.live = live
        with closing(self.connect()) as db:
            db.executescript("""
                CREATE TABLE IF NOT EXISTS carrot_orders (
                    id TEXT PRIMARY KEY, player TEXT NOT NULL, request_id TEXT NOT NULL,
                    pack TEXT NOT NULL, carrots INTEGER NOT NULL, amount INTEGER NOT NULL,
                    currency TEXT NOT NULL, price TEXT NOT NULL,
                    session TEXT UNIQUE, live INTEGER NOT NULL,
                    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    UNIQUE(player, request_id)
                );
                CREATE TABLE IF NOT EXISTS carrot_credits (
                    order_id TEXT PRIMARY KEY REFERENCES carrot_orders(id),
                    session TEXT NOT NULL UNIQUE,
                    credited_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
                );
            """)

    def connect(self):
        db = sqlite3.connect(self.database, timeout=15)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys=ON")
        return db

    def create_order(self, authenticated_player, pack_id, request_id):
        """L'appelant authentifie le joueur ; seul le pack est choisi par le client.

        Prix et carottes sont figés côté serveur. Un nouvel essai du même clic
        retrouve la même commande, même après redémarrage du service.
        """
        if not all(isinstance(v, str) and 0 < len(v) <= 128
                   for v in (authenticated_player, pack_id, request_id)):
            raise ValueError("Commande incorrecte")
        with closing(self.connect()) as db, db:
            db.execute("BEGIN IMMEDIATE")
            previous = db.execute(
                "SELECT * FROM carrot_orders WHERE player=? AND request_id=?",
                (authenticated_player, request_id),
            ).fetchone()
            if previous:
                if previous["pack"] != pack_id:
                    raise ValueError("Cette demande concerne un autre pack")
                return dict(previous)
            pack = self.packs.get(pack_id)
            if pack is None:
                raise ValueError("Pack indisponible")
            order_id = uuid.uuid4().hex
            db.execute("""INSERT INTO carrot_orders
                (id,player,request_id,pack,carrots,amount,currency,price,live)
                VALUES (?,?,?,?,?,?,?,?,?)""", (order_id, authenticated_player,
                request_id, pack.id, pack.carrots, pack.amount_minor,
                pack.currency, pack.provider_price, int(self.live)))
            return dict(db.execute("SELECT * FROM carrot_orders WHERE id=?", (order_id,)).fetchone())

    def attach_session(self, order_id, session_id):
        """Réservé au serveur après création du paiement chez le prestataire.

        Utiliser order_id comme clé d'idempotence chez le prestataire aussi.
        Ne jamais exposer cette méthode comme route publique au navigateur.
        """
        if not isinstance(session_id, str) or not 0 < len(session_id) <= 255:
            raise ValueError("Session incorrecte")
        with closing(self.connect()) as db, db:
            db.execute("BEGIN IMMEDIATE")
            order = db.execute("SELECT session FROM carrot_orders WHERE id=?", (order_id,)).fetchone()
            if not order or order["session"] not in (None, session_id):
                raise ValueError("Commande inconnue ou déjà liée")
            db.execute("UPDATE carrot_orders SET session=? WHERE id=?", (session_id, order_id))

    def confirm(self, session_id, gateway):
        """Relit le paiement depuis l'API du prestataire, jamais le retour navigateur.

        gateway.retrieve_payment doit utiliser les identifiants privés serveur.
        La signature du webhook doit être vérifiée par l'adaptateur HTTP avant
        d'appeler cette méthode. Les essais ne touchent aucune API réelle.
        """
        payment = gateway.retrieve_payment(session_id)
        if not isinstance(payment, Payment) or payment.session_id != session_id:
            raise ValueError("Réponse du prestataire incorrecte")
        if payment.paid is not True:
            return False
        with closing(self.connect()) as db, db:
            db.execute("BEGIN IMMEDIATE")
            order = db.execute("SELECT * FROM carrot_orders WHERE session=?", (session_id,)).fetchone()
            if (not order or payment.order_id != order["id"]
                or type(payment.amount_minor) is not int or payment.amount_minor != order["amount"]
                or payment.currency != order["currency"]
                or payment.provider_price != order["price"]
                or type(payment.quantity) is not int or payment.quantity != 1
                or type(payment.live) is not bool or payment.live != bool(order["live"])):
                raise ValueError("Le paiement ne correspond pas à la commande")
            if db.execute("SELECT 1 FROM carrot_credits WHERE order_id=?", (order["id"],)).fetchone():
                return False
            total = db.execute("""SELECT COALESCE(SUM(o.carrots),0) FROM carrot_credits c
                JOIN carrot_orders o ON o.id=c.order_id WHERE o.player=?""", (order["player"],)).fetchone()[0]
            if total + order["carrots"] > MAX_SAFE_INTEGER:
                raise ValueError("Solde hors limites : intervention nécessaire")
            db.execute("INSERT INTO carrot_credits(order_id,session) VALUES (?,?)", (order["id"],session_id))
            return True

    def purchased_total(self, authenticated_player):
        """Total acheté, pas solde dépensable : aucun transfert aveugle au jeu local.

        Le débit et la récupération après ancienne sauvegarde doivent être
        traités par le futur portefeuille authentifié, avant activation réelle.
        """
        with closing(self.connect()) as db:
            return db.execute("""SELECT COALESCE(SUM(o.carrots),0) FROM carrot_credits c
                JOIN carrot_orders o ON o.id=c.order_id WHERE o.player=?""", (authenticated_player,)).fetchone()[0]
