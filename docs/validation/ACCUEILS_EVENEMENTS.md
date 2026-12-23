# Accueils réutilisables des événements

Les quatre fêtes existantes (Noël, Halloween, Pâques et Nouvel An chinois)
disposent d'une illustration sans texte, date, chiffre ou année. Les dates
de début et fin et le compte à rebours sont des éléments HTML séparés,
calculés depuis le calendrier existant du jeu. Modifier une période ne
demande donc pas de régénérer une image.

## Apparence et chargement

- Noël : Azazel, Santa Rabbit, Mrs Claus et Elf Rabbit échangent leurs cadeaux.
- Halloween : Azazel découpe une citrouille pendant que Lord Noctis et Lady
  Etheria emballent les bonbons pour la fête.
- Pâques : Azazel, Easter King et Tooth Fairy peignent les œufs avec leurs
  pinceaux, aidés par Egg Guardian, dans un véritable atelier de peinture.
- Nouvel An chinois : Azazel, Jinfu, Denghua et Longyun installent une lanterne.

Les compagnons saisonniers remplacent Azur et Myco. Leur apparence est guidée
par les images des personnages réellement présents dans le jeu. Les trois ou
quatre personnages gardent des silhouettes séparées et de l'espace autour d'eux.
Le doré d'Azazel conserve des ramifications organiques en forme d'arbre,
avec de petites branches qui se divisent ; de simples traits ne conviennent pas.
Seule leur densité à Noël est réduite pour laisser le pelage nettement visible.
Les autres fêtes reprennent le motif ramifié qui avait été retenu auparavant.
Les anciennes illustrations restent conservées.

Les illustrations sont générées avec l'outil intégré image_gen puis exportées
en WebP 1280 × 720. Le fichier `season-activity-prompts.json` conserve les
prompts de correction du motif et des activités. `season-cast-prompts.json`
décrit le choix des compagnons et leurs références.
Les prompts précédents et les fichiers PNG d'origine sont conservés.

Chaque accueil utilise les textes de la langue choisie (français, anglais,
espagnol, allemand et japonais), les mêmes contrôles de fermeture et la même
préférence de consultation, indépendante des sauvegardes. Aucun gain, inventaire,
achat, compte ou progression n'est modifié.

Le module choisit l'image de la première fête active et liste les dates de
toutes les fêtes actives en cas de chevauchement. L'accueil n'est présenté
qu'une fois par fête et par année sur ce navigateur ; le bouton permet de le
rouvrir. Une image manquante laisse les informations et boutons accessibles.
Le bandeau temporaire historique reste un secours si le module est absent.

Noël garde son préchargement facultatif. Les trois autres images sont chargées
à l'ouverture de leur accueil et mises en cache à leur consultation. Elles ne
sont pas toutes téléchargées au démarrage.

## Vérification

`node tools/test-season-events.mjs` contrôle les périodes, les années, les
ressources dans les cinq langues et l'absence d'accès aux sauvegardes.

`node tools/validate-season-events.cjs` ouvre réellement les quatre accueils
dans Chrome aux formats 1280 × 800, 915 × 412 et 390 × 844 avec des dates simulées.
Il vérifie le changement d'image et de titre, leur décodage, les dates,
la fermeture, l'absence de réouverture intempestive et la conservation exacte
d'une ancienne sauvegarde synthétique. Les ancres mobiles de ce test sont
injectées pour tester l'interface et ne constituent pas une éphéméride.
