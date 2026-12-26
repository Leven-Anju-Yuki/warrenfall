# Agilité, sauvegardes portables et priorités

## Lot qualifié, version 244

L'agilité ne suspend plus automatiquement le jeu tous les 100 mètres. Le palier devient une indication temporaire sans déplacement du focus. Le saut réagit à l'appui et reste à droite, sous la piste. La sortie volontaire conserve les règles existantes de record, récolte et enregistrement. Le GIF du coureur est conservé.

La disquette ajoute un partage volontaire du JSON courant et un téléchargement de secours. Le tutoriel explique le transfert par mail entre téléphone et ordinateur ainsi que ses limites : nouvelle copie avant chaque changement, absence de fusion et absence de synchronisation automatique. La liste des instantanés, auparavant placée dans un bloc historique masqué, est accessible dans un tiroir. Aucun format ni version de sauvegarde n'est migré par ce changement.

Les catalogues anglais, espagnol, allemand et japonais couvrent les 2 518 textes de l'inventaire statique, avec 2 394 entrées simples et 267 modèles par langue. Le rapport `translation-coverage.json` ne relève aucune entrée manquante nécessitant une traduction, aucune réponse Google en attente ni aucun repère technique résiduel. Cette mesure ne remplace pas une relecture humaine ni l'exploration de toutes les branches du jeu. Les résultats Google sont contrôlés, les traductions existantes préservées et trois fiches corrigées après perte ou confusion de noms. Le tableau Google temporaire a été placé à la corbeille après récupération et vérification des copies locales privées. Le jeu ne dépend d'aucun classeur et ne contacte pas Google Traduction pendant une partie.

## Vérifications réalisées

- `node tools/test-agility-exits.mjs` : paliers non bloquants, double saut, collisions/récolte, record, refus d'enregistrement et reprise sans double gain.
- `node tools/test-save-sharing.mjs` : même fichier fourni au partage ou au téléchargement, annulation sans téléchargement, repli en cas de refus, aucun envoi de mail ni écriture de progression.
- `node tools/test-load-save-commit.mjs` : refus d'import avant remplacement en stockage plein ou en cas de conflit entre onglets ; import réussi et copie originale conservée.
- `node tools/validate-agility-sharing.cjs` : vrais fragments de rendu et vraies feuilles de style, Chrome isolé, 1280 × 800, 915 × 412, 844 × 390, 390 × 844 et 320 × 640. Commande à droite hors de la piste, cible tactile d'au moins 44 px, aucun débordement horizontal, un saut par appui, double saut, palier non bloquant, vrai téléchargement du fichier portable décodé avec inventaire témoin intact. Ouverture du tiroir et sélection d'un instantané témoin dans la vraie modale.
- `node tools/test-game-languages.mjs` : libellés de partage, modèle variable du palier, paramètres conservés et absence d'écriture dans les sauvegardes.
- `node tools/test-import-player-translations.mjs` et `node tools/audit-translation-coverage.mjs` : réponses incomplètes refusées, noms et paramètres protégés, couverture statique des quatre langues. Les modèles précis précèdent les modèles génériques.
- `python -m unittest tools.test_google_play_purchases tools.test_carrot_payments tools.test_notification_service` : contrôle des achats de test et régression des services isolés.

Les captures et mesures de la qualification navigateur sont générées dans `.cloudinary-local/agility-sharing-proof/`. Elles utilisent des données synthétiques, sans ouvrir de partie utilisateur ni envoyer de mail. L'émulation tactile sur ordinateur ne prouve pas une recette sur un téléphone physique ni la disponibilité de chaque application de messagerie.

## Vérification de la publication

Le commit `d78f6806e28d12f43f809fdb69f105649b5a921a` a été publié sur main. Le [déploiement GitHub Pages 51935758836](https://github.com/Leven-Anju-Yuki/warrenfall/actions/runs/51935758836) a réussi. Neuf fichiers servis, dont la page, le service worker, les scripts de langue/partage, le CSS d'agilité et les quatre catalogues, correspondent octet pour octet au commit publié (comparaison SHA-256).

La recette publique `node tools/validate-mobile-priorities.cjs --public` a réussi ses **17 contrôles** le 26 décembre 2026. Le rapport `p1-browser.json` couvre l'ancienne partie fictive, les soins centrés, le frigo tactile sans débit de stock, les mini-jeux, le GIF d'agilité résolu par Cloudinary, la sortie et la reprise, le vrai export, l'import refusé sur quota, le conflit entre onglets, l'import historique, les quatre langues et le retour au français, puis la nouvelle adoption avec ancienne partie retrouvable. Aucune exception JavaScript pendant le parcours. L'accueil saisonnier est fermé par son vrai bouton dans le test. Aucune sauvegarde réelle n'est ouverte.

Ces contrôles utilisent Chrome avec émulation tactile ; ils ne constituent pas une recette physique Android ou iPhone. Les données de test et les captures restent séparées des fichiers des joueurs.

## Points qui demandent encore un raccordement réel

Le service de notifications local existe mais `schedulerUrl` est encore vide : aucun envoi automatique jeu fermé n'est attesté en production. Le choix et l'accès au compte d'hébergement restent nécessaires. La base locale permanente n'est ni déplacée ni réinitialisée par ces tests.

La préparation Google Play est décrite dans `docs/GOOGLE_PLAY_ACHATS.md`. Elle refuse les paiements réels et n'ajoute pas de carottes au jeu. Identité récupérable, portefeuille serveur, application Android, consommation des achats et remboursements restent à raccorder.

La validation Android/iPhone/PWA sur appareils physiques reste ouverte. Aucune carte Trello n'est déplacée dans « Réalisé » sur la base de cette qualification. Aucun push GitHub ni nouvelle tâche Windows n'est effectué.
