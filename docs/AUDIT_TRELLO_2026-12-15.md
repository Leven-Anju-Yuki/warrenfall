# Audit Trello Warrenfall — 15 décembre 2026

Lecture de l'ensemble des listes ouvertes : 86 cartes. La liste Réalisé reste sous validation humaine. Aucun déplacement, aucune case cochée automatiquement. Les descriptions historiques sont conservées ; les nouvelles avancées sont ajoutées séparément.

## Travail de cette intervention

### [P1 — Équilibrage des boss](https://trello.com/c/mmVo687F)

Mesure locale : 252 scénarios / 5 040 combats, vraie tacticalAction, vingt graines fixes, niveaux 1/20/40/60/80/100, solo Azur, équipe mixte et Azazel. Aucun combat à la limite des 250 tours. Rapport reproductible : tools/audit-combat-balance.mjs et docs/validation/combat-balance.md/.json. Pas de modification des PV, dégâts, prix ou récompenses. L'équilibrage humain et les stratégies alternatives restent à valider.

### [P1 — Indicateur de difficulté plus fiable](https://trello.com/c/IKQE1aox)

Indicateur local remplacé : PV, une action par tour de lapin, techniques réellement débloquées, améliorations, soins, protections, résistance des repas, charge critique et pression des renforts/pouvoirs. Avantage estimé / Combat disputé / Risque élevé, aucune promesse de victoire. Zéro scénario « Avantage estimé » perdant une majorité sur les 252 scénarios mesurés (ce n'est pas une garantie hors échantillon). Fichiers : assets/js/combat-estimate.js, script.js, tools/test-combat-estimate.mjs. Tests de non-mutation et sensibilité réussis. Validation visuelle et publication restantes.

### [P3 — Records supplémentaires](https://trello.com/c/BCeqHOvC)

Records locaux ajoutés : meilleure distance d'agilité, victoires de boss sans K.O. à partir de cette version, record du plus haut niveau Memory déjà enregistré, minimum de coups entre les lapins au même niveau. Aucun historique de victoire inventé. Résultat tactique testé : échec de sauvegarde annulé, reprise créditée une seule fois. Fichiers : assets/js/achievements.js, script.js, tools/test-personal-records.mjs, tools/test-records-result-safety.mjs. Validation visuelle et publication restantes.

### [P2 — SEO](https://trello.com/c/qXqE8cSX)

Compléments locaux : canonical Warrenfall, texte de présentation HTML à l'adoption, texte alternatif Open Graph et noindex/nofollow du Dashboard. Noindex n'est pas une protection d'accès. Fichiers : index.html et dashboard.html. Contrôle Search Console, partage réel et indexation après publication restent à faire ; pas de résultat SEO externe annoncé.

### [P2 — Accessibilité](https://trello.com/c/dFQXGxIh)

Compléments locaux : focus clavier visible commun ; fenêtre Succès et records avec focus initial, boucle Tab/Maj+Tab, Échap et retour au bouton d'origine. Le vrai gestionnaire est testé hors navigateur. Fichiers : assets/css/style.css, assets/js/script.js, tools/test-records-keyboard.mjs. Les autres fenêtres, contrastes et lecteur d'écran restent à auditer et à valider réellement.

### [P2 — Performance](https://trello.com/c/vEMkqMbD)

Instrumentation locale sans télémétrie : LapinousStartupDiagnostics contient durée totale, durées et succès par tentative, nombre de chargements. Aucun nouvel appel réseau ni donnée de partie envoyée. Fichiers : assets/js/startup.js, tools/test-startup.mjs. Mesures sur téléphone physique/réseau lent et optimisation des médias restent ouvertes. Les portraits de l'encyclopédie sont préchargés selon la demande du joueur.

## Sécurité supplémentaire corrigée localement

- [Catalogues Admin](https://trello.com/c/R5Sr11KU) : les vrais getters des lapins, boss et petits adversaires ignorent désormais les brouillons locaux en dehors des hôtes de développement. Les données restent conservées, aucune sauvegarde réécrite. Tests : tools/test-catalog-host-boundary.mjs.
- [Textes importés](https://trello.com/c/Bczoj9Av) : les noms des relations de combat sont échappés en HTML, sans modification de leur stockage. Test du vrai rendu : tools/test-affinity-text.mjs. Les autres templates restent à auditer.

## Dépendances et travail restant

Vérification finale : 18 suites réussies (estimation, effets/renforts, orientations, dialogues, règles d'équipe, records, résultat réel et annulation sur refus de sauvegarde, clavier, succès, compatibilité des sauvegardes, fichiers de sauvegarde, démarrage, frontière des catalogues, noms, lots de carottes, catalogue magasin, PWA et liens). Banc : 5 040 combats, aucun dépassement ; zéro scénario « Avantage estimé » perdant la majorité dans cet échantillon. Aucune validation visuelle dans un navigateur ou sur téléphone n'est déduite de ces tests.

- Paiement réel : compte marchand/prestataire, authentification et portefeuille serveur, webhooks vérifiés, hébergement persistant et recette en mode test. Les lots restent en aperçu Admin.
- Notifications jeu fermé : configuration OneSignal et serveur de programmation, consentement et validation téléphone.
- Anti-triche absolue : autorité serveur pour gains, horloge, tirages et records partagés. Les protections locales ne prouvent pas la provenance d'une sauvegarde.
- Validation physique : installation, tactile, sons, chargement, hors connexion, contrastes et lecteur d'écran.
- Décorations et branches d'amélioration : conception des objets, coûts et effets encore à définir ; ne pas assimiler les idées à des fonctions livrées.

## Inventaire complet lu

| Liste | Carte | État retenu |
|---|---|---|
| P1 — Fiabiliser | [Repère — violet : À vérifier / À valider](https://trello.com/c/NN3T3N6R) | Ouvert : analyse/conception ou raccordement restant |
| P1 — Fiabiliser | [Repères — feuille de route du 08-10-2026](https://trello.com/c/lTc0Do2e) | Ouvert : analyse/conception ou raccordement restant |
| P1 — Fiabiliser | [P1 — Équilibrage des boss](https://trello.com/c/mmVo687F) | Avancée locale dans cette intervention, validation restante |
| P1 — Fiabiliser | [P1 — Indicateur de difficulté plus fiable](https://trello.com/c/IKQE1aox) | Avancée locale dans cette intervention, validation restante |
| P3 — Évolutions | [Améliorations de soin — ancienne piste à réévaluer](https://trello.com/c/9DGzG9jQ) | Ouvert : analyse/conception ou raccordement restant |
| P3 — Évolutions | [P3 — Techniques uniques](https://trello.com/c/4AI6nGEG) | Ouvert : analyse/conception ou raccordement restant |
| P3 — Évolutions | [P3 — Décorations plaçables](https://trello.com/c/4I2djrCF) | Ouvert : analyse/conception ou raccordement restant |
| P3 — Évolutions | [P3 — Branches d’amélioration](https://trello.com/c/gzb0wAUk) | Ouvert : analyse/conception ou raccordement restant |
| P3 — Évolutions | [P3 — Mode pixel art](https://trello.com/c/4of2g6Me) | Déjà présent : pixel-coloring.js ; validation restante |
| P3 — Évolutions | [Publication — juridique, droits et paiement](https://trello.com/c/WwK7kp8T) | Ouvert : analyse/conception ou raccordement restant |
| En cours | [P3 — Nouveaux consommables et équilibre des prix](https://trello.com/c/9KU5XeKS) | Ouvert : analyse/conception ou raccordement restant |
| En cours | [P3 — Records supplémentaires](https://trello.com/c/BCeqHOvC) | Avancée locale dans cette intervention, validation restante |
| En cours | [P2 — SEO](https://trello.com/c/qXqE8cSX) | Avancée locale dans cette intervention, validation restante |
| En cours | [P2 — Accessibilité](https://trello.com/c/dFQXGxIh) | Avancée locale dans cette intervention, validation restante |
| En cours | [P2 — Performance](https://trello.com/c/vEMkqMbD) | Avancée locale dans cette intervention, validation restante |
| À valider en jeu | [P1 — Progression et déblocage des équipements](https://trello.com/c/r6kcsfXG) | Validation humaine toujours attendue |
| À valider en jeu | [P1 — Placement des lapins et commandes](https://trello.com/c/sl91vwVJ) | Validation humaine toujours attendue |
| À valider en jeu | [P1 — Préparation du combat](https://trello.com/c/cCp86Wls) | Validation humaine toujours attendue |
| À valider en jeu | [P1 — Sauvegardes](https://trello.com/c/A4kqw1Kz) | Validation humaine toujours attendue |
| À valider en jeu | [P3 — Nouvelles grilles de Lapidoku](https://trello.com/c/XkleNMn5) | Validation humaine toujours attendue |
| À valider en jeu | [P1 — Sons](https://trello.com/c/X8tXE3uk) | Validation humaine toujours attendue |
| À valider en jeu | [P2 — Notifications](https://trello.com/c/QTkD89kf) | Validation humaine toujours attendue |
| À valider en jeu | [P2 — Guide de démarrage](https://trello.com/c/K7uhUucP) | Validation humaine toujours attendue |
| À valider en jeu | [À valider — Puzzle à coupelle et couturière](https://trello.com/c/isWD7HW8) | Validation humaine toujours attendue |
| À valider en jeu | [À valider — Boutique et apothicaire](https://trello.com/c/AKZ9otfo) | Validation humaine toujours attendue |
| À valider en jeu | [P2 — Relations des personnages](https://trello.com/c/zT30AVax) | Validation humaine toujours attendue |
| À valider en jeu | [À valider — Memory 30 niveaux](https://trello.com/c/VEqDWjTR) | Validation humaine toujours attendue |
| À valider en jeu | [À valider — Besoins admin et jeux adaptés à l’écran](https://trello.com/c/hoohREhn) | Validation humaine toujours attendue |
| À valider en jeu | [Valider accueil apothicaire, bouclier et visibilité du Dashboard](https://trello.com/c/oPKKg3vO) | Validation humaine toujours attendue |
| À valider en jeu | [Valider puzzles verrouillés et Memory compact](https://trello.com/c/DnnJaGsY) | Validation humaine toujours attendue |
| À valider en jeu | [Valider accès Admin aux derniers niveaux et noms après rechargement](https://trello.com/c/6gpi1vnD) | Validation humaine toujours attendue |
| À valider en jeu | [Valider cartes puzzles Dashboard et taux des œufs](https://trello.com/c/erHCRg6c) | Validation humaine toujours attendue |
| À valider en jeu | [Valider Dashboard en accordéons et catalogue magasin](https://trello.com/c/F2gaLgAC) | Validation humaine toujours attendue |
| À valider en jeu | [Valider Dashboard visuel, taux des œufs et poids README](https://trello.com/c/N3BeVYyA) | Validation humaine toujours attendue |
| À valider en jeu | [Valider cuisine, Marché et évolutions progressives](https://trello.com/c/0vn9TmSL) | Validation humaine toujours attendue |
| À valider en jeu | [Valider frigo cliquable et nouveaux aliments du Marché](https://trello.com/c/7scBPgFT) | Validation humaine toujours attendue |
| Idées à sélectionner | [Boss à comportements distincts](https://trello.com/c/5AwYo5tK) | Piste à confronter au code existant avant développement |
| Idées à sélectionner | [Défis de combat](https://trello.com/c/6qsN3Kif) | Piste à confronter au code existant avant développement |
| Idées à sélectionner | [Journal de collection](https://trello.com/c/fJ088co7) | Piste à confronter au code existant avant développement |
| Idées à sélectionner | [Expéditions courtes](https://trello.com/c/QAgoWHei) | Piste à confronter au code existant avant développement |
| Idées à sélectionner | [Albums saisonniers](https://trello.com/c/Czemf5ml) | Piste à confronter au code existant avant développement |
| Idées à sélectionner | [Sauvegarde de secours](https://trello.com/c/kkkQrUaO) | Piste à confronter au code existant avant développement |
| Idées à sélectionner | [Idée — Carnet de recettes et provenance des ingrédients](https://trello.com/c/5ylq7dy5) | Piste à confronter au code existant avant développement |
| Idées à sélectionner | [Idée — Bilan illustré après chaque mini-jeu](https://trello.com/c/qIuP9Rh6) | Piste à confronter au code existant avant développement |
| Réalisé — code et historique | [Équipes favorites](https://trello.com/c/bK6JARQX) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [faire une modal qui souvre avec un bouton image livre pour afficher les regles du jeu](https://trello.com/c/UL1dj7cB) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [faire le clicker pour lui donner a manger le brosser](https://trello.com/c/QFjsacG0) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Barres de besoins et niveau d’amitié](https://trello.com/c/Y0jKWOOa) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [trouver un gif de lapin heureux](https://trello.com/c/V4eZZSFF) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Retour au Salon et informations du lapin](https://trello.com/c/kEVyBCnU) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [trouver les images](https://trello.com/c/hkvmJvG3) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [faire une zone soin alimentation sommeil et jeu avec des fond différent](https://trello.com/c/fYTBwbfO) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [thème sur les lapins](https://trello.com/c/CJVVQQTy) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [faire un salon avec des bouton de base  pour les diffèrent lieu et une fleche pour revenir en arriere](https://trello.com/c/JylSW5my) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Adoption, traits, collection et encyclopédie](https://trello.com/c/8nXOSaXF) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Progression indépendante par lapin](https://trello.com/c/VEZIy9Tf) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Combat tactique — équipe, mode manuel et automatique](https://trello.com/c/yvgAXc0K) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Ultimes et barres de charge — lapins et boss](https://trello.com/c/iqik5joP) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Listes de 1 à 6 attaques selon la rareté](https://trello.com/c/9zjnS8qi) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Fragments — amélioration de la technique choisie](https://trello.com/c/l5petbKm) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Œufs illustrés — ouverture individuelle et par 10](https://trello.com/c/oLeHPM9I) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Décors de saisons jour/nuit et événements prioritaires](https://trello.com/c/aD4Fcxes) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Admin local — tests rapides et Dashboard](https://trello.com/c/VG00Szpr) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Dashboard — graphiques de rareté harmonisés](https://trello.com/c/7OVezDCu) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Sauvegardes nommées, datées et remplacement confirmé](https://trello.com/c/qoef1nzq) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Mini-jeux — Memory 30 niveaux et puzzles cousus](https://trello.com/c/q78aVvOi) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Défis quotidiens, succès et récompenses](https://trello.com/c/fqjTnpY3) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Audio — soins courts, volumes et défaite](https://trello.com/c/IntLayDB) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Audio original livré — ambiance et sommeil](https://trello.com/c/GHIyqnIx) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Notifications et combat lisible — corrections livrées](https://trello.com/c/dqh8J32R) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Salon — compagnons ensemble et placement corrigé](https://trello.com/c/CNNqjx7K) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [README et arborescence — actualisés le 08-10-2026](https://trello.com/c/i78a1llF) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Magasin et inventaire — code livré](https://trello.com/c/3OkyHtRt) | Historique conservé, pas de revalidation déduite |
| Réalisé — code et historique | [Accompagnateurs et lapins — médias centralisés](https://trello.com/c/srDGoZd3) | Historique conservé, pas de revalidation déduite |
| Anti-triche — à sécuriser | [P1 — Sauvegardes — authenticité des gains et modification locale](https://trello.com/c/U7gTgugC) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P1 — Horloge — durées d’exploration, bonus et défis quotidiens](https://trello.com/c/ZdgvXg3e) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P1 — Reprise d’anciennes copies — rejeu des tirages et des récompenses](https://trello.com/c/FXV8KCGl) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P1 — Catalogues locaux — séparer les réglages Admin du jeu public](https://trello.com/c/R5Sr11KU) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P1 — Textes importés — empêcher l’interprétation de HTML dans les noms](https://trello.com/c/Bczoj9Av) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P1 — Actions directes — revérifier coûts, possession et déblocages](https://trello.com/c/cD9BTIyV) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P1 — Concurrence — deux onglets, doubles clics et récompenses uniques](https://trello.com/c/zgErnpEG) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P1 — Exploration — cohérence des voyages et butins importés](https://trello.com/c/wwL5KXZi) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P2 — Aléatoire — tirages locaux et modification des probabilités](https://trello.com/c/dxaDMXbC) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P2 — Mini-jeux — solutions et bonnes réponses accessibles au client](https://trello.com/c/FPRD0KPH) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P2 — Automatisation des actions — autoclics, vitesse et limites métier](https://trello.com/c/I7GpGCvh) | Protections locales partielles ; provenance serveur non garantie |
| Anti-triche — à sécuriser | [P2 — Imports — compléter les invariants de progression et les limites](https://trello.com/c/K0s5ory6) | Protections locales partielles ; provenance serveur non garantie |
