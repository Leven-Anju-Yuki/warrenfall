# Priorités immédiate et 1 — 20 décembre 2026

## Livré en ligne

Le commit `6fb51ec` conserve le PNG fixe dans le jardin et restaure le GIF pendant l'agilité. Le déploiement [50677651647](https://github.com/Leven-Anju-Yuki/warrenfall/actions/runs/50677651647) a réussi. Le GIF servi sur le site contient les mêmes 484 382 octets que le fichier local validé (huit images), vérification SHA-256 concordante. L'original de la sauvegarde permanente n'a pas été déplacé ni modifié.

## Défaut d'import corrigé et livré

Le vrai `applyLoadedGame` pouvait remplacer la partie en mémoire puis ignorer le refus d'`autoSave`. Il reprenait aussi la révision actuelle du stockage, au lieu de vérifier celle connue de la fenêtre : un import pouvait ainsi écraser une écriture plus récente d'un autre onglet.

Le candidat est maintenant validé et enregistré par `LapinousSaveSafety.write` **avant** de remplacer la partie visible, avec la révision attendue de cette fenêtre. Un quota ou un conflit interrompt l'import sans remplacer la partie active. La copie de migration, la précédente sauvegarde et les champs inconnus sont conservés. Le format de sauvegarde et sa version restent identiques. Publication sur main autorisée explicitement le 21 décembre 2026, version du script `save-import-233` et cache `shell-v120`. La recette publique sera distinguée de la qualification locale dans le rapport navigateur.

Régression reproductible : `node tools/test-load-save-commit.mjs`. Le test échouait avant correction sur l'import en stockage plein ; il vérifie maintenant le quota, le conflit de révision, le chargement réussi et la conservation de la copie originale. Le test du frigo a aussi été remis en accord avec le contexte réel de sélection des recettes, sans modifier ce fonctionnement dans le jeu.

## Recette navigateur

Le correctif a été publié dans `a47a865` ; le [déploiement 50692990725](https://github.com/Leven-Anju-Yuki/warrenfall/actions/runs/50692990725) a réussi. Le code `save-import-233` a été vérifié sur l'URL publique.

Après la qualification initiale avec le script local, `p1-browser.json` décrit désormais la **recette du 22 décembre sur le site public sans remplacement de code** : seize contrôles réussis. Les profils sont éphémères, les parties entièrement fictives et les fichiers joueurs existants ne sont jamais ouverts.

- Ancienne sauvegarde chargée : monnaie, œufs, objets inconnus, niveaux et champs futurs conservés.
- Cuisine et bain : un bouton de soin, centre à moins d'un pixel, tailles tactiles 844 × 390, 915 × 412 et 840 × 360.
- Frigo ouvert par son contrôle tactile, vrai rendu des provisions, aucun débit de stock par simple ouverture.
- Ouverture de Memory, Lapidoku, puzzles et coloriage ; agilité avec GIF, sortie volontaire et reprise après rechargement.
- Export par le vrai bouton de téléchargement puis lecture du fichier portable.
- Import via le vrai champ fichier et FileReader ; quota injecté sur l'écriture Storage, sans remplir physiquement le disque ; partie active préservée.
- Deux onglets, refus d'écriture sur révision dépassée puis reprise après rechargement.
- Déconnexion, copie conservée et nouvelle adoption sans effacer la partie précédente.
- Aucune exception JavaScript pendant ce parcours.

Cette recette mesure les fonctions et la disposition. Le masque de préchargement et le tutoriel sont écartés dans le harnais de test : elle ne prouve pas la durée du chargement initial ni la réussite de chaque niveau des mini-jeux.

`p1-offline.json` provient d'une session distincte sur le **site public sans remplacement de code** et avec le vrai service worker : installation du cache, rechargement hors connexion, conservation de l'inventaire et de la monnaie, ouverture du frigo et reprise en ligne réussis. Une première visite en ligne reste nécessaire. Tous les médias non visités ne sont pas promis disponibles hors connexion.

Reproduction : `npm install --prefix .cloudinary-local/mobile-check playwright`, puis `node tools/validate-mobile-priorities.cjs` et `node tools/validate-pwa-offline.cjs`. Après publication du correctif d'import, utiliser `node tools/validate-mobile-priorities.cjs --public`. Les rapports produits ne contiennent que des données de test.

## Combats et économie

- Banc de base : 252 scénarios, 5 040 combats, niveaux 1, 20, 40, 60, 80 et 100 ; solo, équipe mixte et Azazel.
- Banc complémentaire : 350 scénarios, 3 500 combats, niveaux mixtes, amis, rivaux, blocage des renforts, fragments et repas du catalogue.
- Total : **602 scénarios / 8 540 combats**. Aucun dépassement de la limite de tours ; aucun scénario étiqueté « Avantage estimé » perdant une majorité des essais dans ces échantillons. Ce n'est pas une garantie pour toute équipe ou stratégie humaine.
- Les PV, dégâts, prix, récompenses et stocks existants ne sont pas changés sans problème démontré.
- L'audit économique appelle les fonctions réelles du jeu. L'œuf à 45 carottes équivaut à 12 petites victoires ou 23 mini-jeux débutants, hors succès et autres gains.
- Un modèle explicite de sept journées fictives (20 mini-jeux débutants et six petits combats par jour, un œuf acheté chaque jour) produit sept œufs et un solde final de 133 carottes. Ce calcul **ne constitue pas sept jours de tests humains** et ne suppose aucun temps de jeu réel.
- Les bonus courts chers sont listés dans `economy-balance.md` pour mesurer leur utilité auprès des bêta-testeurs avant une nouvelle hausse ou baisse. La valeur de confort n'est pas déduite d'un simple coût numérique.

Reproduction : `node tools/audit-combat-balance.mjs`, `node tools/audit-combat-variants.mjs`, `node tools/audit-game-economy.mjs`.

## Validation humaine restante

Les essais ci-dessus utilisent Chrome sur ordinateur en émulation tactile. Ils ne constituent pas une recette sur un vrai Android, un iPhone ou une application installée sur téléphone.

- Android installé : mettre à jour, ouvrir le jardin et l'agilité, revenir au jeu après verrouillage et vérifier la reprise et la coupure du son.
- Android et iPhone : toucher, clavier virtuel, encoches, rotation, ouverture du frigo et export/import dans les fichiers du téléphone.
- Partie de test exportée avant essai : terminer un mini-jeu, fermer puis rouvrir ; vérifier record, récolte et absence de gain en double.
- Retours sur plusieurs jours : temps pour le premier œuf, difficulté ressentie, fréquence des soins et utilité des bonus courts.

Aucune carte Trello n'a été déplacée dans « Réalisé » sur la base de cette recette automatisée.
