# Achats de carottes sur Google Play

## État de la préparation

Google Play est le premier canal choisi pour Android. Le jeu reste une application Web ; il n'existe pas encore de raccordement opérationnel à Play Billing ni de paiement réel activé. `carrotPurchasesEnabled` reste `false`. Les sauvegardes historiques, leurs carottes et leur inventaire ne sont pas modifiés.

Les quatre lots proposés dans `lapinous-shop.json` restent des propositions : 250 carottes à 1,99 €, 700 à 4,99 €, 1 500 à 9,99 € et 3 200 à 19,99 €. Les identifiants de produits, prix localisés et offres devront être configurés puis relus depuis Google Play. Ne jamais utiliser un prix renvoyé librement par le navigateur pour attester un paiement.

## Vérification serveur préparée

`services/google_play_purchases.py` ajoute deux composants sans route publique :

- `GooglePlayGateway` relit un jeton auprès de `purchases.productsv2.getproductpurchasev2`, avec une session OAuth serveur fournie par `google-auth`, un package fixe et un délai réseau de 20 secondes. Les erreurs ne doivent pas exposer le jeton contenu dans l'URL.
- `GooglePlayTestPurchases` conserve uniquement un registre de tests. Il exige l'état `PURCHASED`, le contexte `TEST`, le compte opaque attendu et un produit autorisé avec une quantité de un. Il refuse les achats réels, remboursés, déjà consommés, les locations et précommandes. Les états `PENDING` et `CANCELLED` ne créent aucune attestation.

La table `google_play_test_purchases` est additive. Une transaction SQLite et l'unicité du jeton empêchent les doubles attestations, même avec deux traitements simultanés ou un redémarrage. Le nombre de carottes de test est figé au premier enregistrement. Un résultat déjà attesté reste relisible pendant une panne du fournisseur. Les bases existantes et leurs tables ne sont ni remplacées ni réinitialisées.

**Cette attestation ne crédite aucun portefeuille, ne consomme aucun achat chez Google et ne modifie aucun fichier de partie.** Il s'agit de la préparation du contrôle serveur, pas d'un circuit commercial terminé.

## Raccordements nécessaires avant les achats réels

1. Disposer du compte Play Console, d'une application Android de test et de son nom de package définitif. Un simple raccourci PWA installé depuis Chrome ne suffit pas à intégrer Play Billing.
2. Créer une identité joueur récupérable et vérifiée côté serveur. Associer son identifiant opaque au flux Play Billing ; le serveur ne doit pas faire confiance à un identifiant de compte fourni librement par le téléphone.
3. Créer les produits consommables et les comptes de test de licence dans Play Console. Configurer les accès du compte de service côté serveur, sans clé dans Git, le JavaScript public ou les sauvegardes.
4. Construire le portefeuille serveur, ses dépenses idempotentes et la récupération après réinstallation. Séparer les crédits achetés attestés de la progression héritée importable, sans retirer les ressources des anciennes parties.
5. Après attribution durable au portefeuille, consommer l'achat côté serveur avec une reprise idempotente. Traiter les notifications Google et les achats annulés/remboursés. La consommation ne doit pas précéder l'attribution durable.
6. Vérifier sur Android réel : achat de test, attente, annulation, réseau perdu après paiement, fermeture de l'application, retour différé, remboursement et restauration sur un autre appareil. Aucun paiement réel avant cette recette.

## Régression locale

Depuis la racine :

```powershell
python -m unittest tools.test_google_play_purchases tools.test_carrot_payments
```

Les huit tests Google Play couvrent la reprise, les doublons concurrents, le changement de catalogue après attestation, les états différés, le mauvais compte, le mauvais produit, les quantités invalides, le remboursement, l'achat déjà consommé et les erreurs HTTP. Le format des réponses suit l'API officielle. Les bases sont temporaires et contiennent une table historique témoin qui doit rester inchangée. Aucun appel Google ni paiement réel n'est exécuté par ces tests.

Sources techniques : [API ProductPurchaseV2](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.productsv2), [méthode de vérification](https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.productsv2/getproductpurchasev2), [protection des achats et attribution côté serveur](https://developer.android.com/google/play/billing/security).
