# Warrenfall - suivi des travaux et validations

## Priorités immédiate et 1 — 20 décembre 2026

Cette section remplace les anciennes mentions de livraison contradictoires ci-dessous, sans supprimer l'historique.

- [x] GIF de course rétabli dans l'agilité, PNG conservé dans le jardin : publié `6fb51ec`, déploiement 50677651647 réussi, fichier en ligne vérifié identique.
- [x] Compatibilité des sauvegardes et vrai parcours navigateur : migration, export/import, quota, deux onglets, déconnexion/nouvelle adoption et ancienne partie conservée.
- [x] Défaut d'import reproduit puis corrigé : écriture durable et contrôle de la révision avant remplacement de la partie active. Test `tools/test-load-save-commit.mjs` ; livraison confirmée ci-dessous.
- [x] Frigo tactile, ouverture des mini-jeux, agilité animée et commandes centrées sur trois formats paysage vérifiés en émulation Chrome.
- [x] Vrai cache PWA public : rechargement hors connexion, monnaie/inventaire, frigo et retour en ligne vérifiés dans un profil de test séparé.
- [x] Mesures de combat : 8 540 combats, 602 scénarios, aucun blocage ni scénario annoncé avantageux perdant la majorité dans l'échantillon. Affinités, rivalités, fragments, anti-renforts et repas inclus.
- [x] Économie mesurée sans modifier les gains acquis : œuf à 45 carottes, 12 petites victoires ou 23 mini-jeux débutants. Modèle explicite de sept journées fictives documenté ; ce n'est pas un test de sept jours par des joueurs.
- [x] Publication du correctif d'import et de ses preuves autorisée explicitement le 21 décembre 2026 ; livraison `save-import-233`, cache `shell-v120`. La recette navigateur précise si le code testé est local ou public.
- [x] Correctif livré `a47a865`, déploiement 50692990725 réussi ; seize contrôles du parcours navigateur réussis sur le site public le 22 décembre, sans substitution locale du script.
- [ ] Valider sur vrais téléphones Android/iPhone, application installée, rotation, verrouillage, clavier et import/export dans les fichiers.
- [ ] Recueillir le rythme ressenti sur plusieurs jours avant de modifier les prix des bonus courts ou les statistiques des boss.

Preuves, limites et commandes de reproduction : [recette des priorités](docs/validation/PRIORITES_2026-12-20.md).

## Récolte, double saut et visuel de l'agilité — 15 décembre 2026, local

- Carottes visibles à partir de 20 m puis tous les 25 m, hauteurs alternées et bornées à la piste. Seul le contact avec le lapin compte ; chaque carotte est ramassée une fois. Récolte ajoutée aux récompenses habituelles lors de l'enregistrement de fin, y compris arrêt volontaire, porte ou collisions. Contrôle de dépassement des entiers ; aucun crédit partiel en cas d'échec.
- Deux sauts par passage en l'air, recharge au sol ; clavier maintenu ignoré, mêmes règles au clic/tactile. Compteur de sauts et prochaine porte, récolte affichée dans le bandeau et au résultat. Le résultat en attente empêche de recommencer.
- Habillage du sentier dédié dans assets/css/agility.css : cadre bois/parchemin, piste terre/herbe, compteurs, ramassage lumineux et commandes adaptées aux petits écrans. Aucune nouvelle image ni modification des médias.
- Test de la vraie boucle : double saut, refus du troisième, recharge au sol, pause de porte, contact unique, carotte manquée, gain différé, annulation et reprise sur sauvegarde refusée. Compatibilité sauvegardes et PWA vérifiées. Rendu visuel et téléphone réel à valider ; non publié.

## Portes de sortie d'agilité — 15 décembre 2026, local

- Une porte tous les 100 m met le parcours en pause : rentrer au terrier ou continuer vers la suivante. Temps, obstacles et collisions figés durant le choix ; reprise sans rattraper le temps de pause.
- Arrêt volontaire toujours possible, distance et meilleur record conservés, gains et coûts existants inchangés. Résultat persistant à l'écran avec Rejouer / Retour au jardin, sans obligation de subir trois collisions.
- Attribution et record annulés en mémoire si l'enregistrement échoue ; résultat gelé conservé pour réessayer une seule fois sans double gain. Test de la vraie boucle et du vrai arrêt : pause, reprise unique, porte, arrêt court, ancien record supérieur, échec de sauvegarde et reprise réussis. Aucun fichier joueur modifié, publication et validation visuelle restantes.

## Avancement Trello — 15 décembre 2026, local

- Tableau complet lu : 86 cartes ouvertes, 9 listes. Inventaire et limites dans docs/AUDIT_TRELLO_2026-12-15.md ; aucune carte déplacée ni sous-tâche cochée automatiquement.
- Difficulté des combats : estimation selon PV, action unique par tour, techniques débloquées, repas, soins, protections et critiques, avec prudence pour pouvoirs/renforts. Remplace la seule comparaison de puissance et le mot « Faisable ». Tests de non-mutation et de sensibilité réussis.
- Équilibrage mesuré sans modifier les règles : 252 scénarios, 5 040 vrais combats tactiques hors navigateur, niveaux 1/20/40/60/80/100, équipes mixte et Azazel, 20 graines fixes ; zéro dépassement de 250 tours, zéro scénario Avantage estimé perdant la majorité. Rapports reproductibles dans docs/validation/combat-balance.md/.json. Stratégies humaines et équilibrage final toujours à valider.
- Records : distance maximale d'agilité, victoires de boss sans K.O. à partir de cette version, meilleur score du niveau Memory le plus avancé déjà enregistré. Pas de récompense supplémentaire ni d'historique inventé. Test du vrai résultat : échec d'enregistrement annulé, reprise unique.
- Accessibilité : focus visible commun et clavier dans les succès (focus initial, Tab, Maj+Tab, Échap, retour au bouton). SEO : canonical, présentation HTML, alternative Open Graph, noindex Dashboard (pas une authentification).
- Performance : durée totale et de chaque tentative dans LapinousStartupDiagnostics, sans télémétrie ni requête supplémentaire. Mesure téléphone/réseau lent et contrôle d'indexation après publication restent ouverts.
- Sécurité : brouillons de statistiques lapins/boss/mobs ignorés sur le site public, conservés sans effacement pour localhost. Noms des affinités échappés à l'affichage. Tests des anciens fichiers, champs inconnus, copies et progression réussis. Une autorité serveur reste nécessaire pour garantir l'origine des gains.
- Huit cartes Trello documentées avec leurs correspondances de fichiers, historique conservé. Non publié ; validation visuelle humaine restante. Les médias déjà déplacés par le relais et les fichiers d'état locaux ne font pas partie de cette intervention.

## Lots de carottes — 15 décembre 2026, local

- Onglet Carottes : quatre offres configurables dans lapinous-shop.json (250 / 1,99 €, 700 / 4,99 €, 1 500 / 9,99 €, 3 200 / 19,99 €), prix en centimes et comparaison par 100 carottes. Cartes sur quatre ou deux colonnes selon la largeur.
- Aperçu explicitement indisponible : aucun paiement ni crédit local. Visibilité admin existante conservée tant que le prestataire, l'authentification et le portefeuille serveur ne sont pas raccordés. Aucun secret client.
- Tests du rendu, des prix, des noms échappés et des boutons inactifs réussis ; huit tests du moteur serveur des paiements réussis (montant figé, confirmation unique, reprise et refus des paiements non conformes). Publication et activation commerciale restantes.

## Répartition des écrans de combat — 9 décembre 2026, local

- Sélection des boss sous les informations du haut, cartes élargies à 270 px minimum sur grand écran, panneau défilant dans l'espace disponible.
- Préparation : titre réduit, portraits moins hauts, relations sur une rangée large sous l'aperçu ; catalogue à gauche et commandes en bas.
- Équipe par défaut issue des favoris du salon, filtrée sur les compagnons possédés et disponibles. Choix de combat toujours modifiable ; favoris et progression conservés. Tests des favoris, doublons, absences et absence de mutation réussis. Vérification visuelle et publication restantes.

## Portraits de l'encyclopédie — 9 décembre 2026, local

- Ajouter au chargement initial les portraits effectifs de tous les lapins et boss, résolus par le même système d'images que les cartes. Attendre leur chargement avant l'entrée ; en cas d'échec, afficher le nom et proposer une nouvelle tentative ou une continuation explicite.
- Test d'un portrait absent alors que l'encyclopédie n'est pas encore dans le DOM : le chargement reste affiché jusqu'à la reprise. Données de partie inchangées. Tests startup et liens réussis ; validation visuelle et publication restantes.

## Combats et relations — 8 décembre 2026, local

- Sélection des adversaires : cartes plus larges, grille équilibrée et défilement, deux colonnes sur téléphone.
- Les liens d'équipe gardent leur effet de puissance existant (±10 % maximum) et influencent la fuite. Base 75 %, renfort vivant −25 points, ennemi hostile −15 points ; chances bornées entre 15 et 90 %. Chaque tentative consomme les besoins ; un échec laisse le combat ouvert avec une riposte, sans récompense.
- Un appel sous 35 % de PV reste unique et bloquable ; réussite 60 %, +20 points si alliés déclarés, +20 si lapin détesté présent (maximum 90 %). Les amis sont prioritaires, la puissance combinée reste plafonnée à celle des lapins debout.
- Hostilités initiales de combat dans boss-abilities.js, personnalisables avec hatedRabbits ; aucune modification des relations ou de la progression sauvegardées. Tests déterministes des tirages, coûts, plafonds et échecs de sauvegarde. Validation visuelle et publication restantes.

## Portrait d'Az absent — 8 décembre 2026, local + transfert Cloudinary

- Les deux portraits divins étaient présents sur le site mais absents du manifeste Cloudinary. Transférer et vérifier uniquement ces deux PNG, les raccorder au résolveur partagé et remplacer l'ancien portrait initial dans la page.
- Migrer à l'affichage les anciens chemins intégrés d'Az éventuellement conservés dans le Dashboard ; préserver les vrais portraits personnels, noms et données enregistrées. Aucun effacement de stockage.
- Copies permanentes vérifiées SHA-256, originaux locaux conservés. Tests de compatibilité des portraits et du transfert ciblé, conservation des URL des autres images. Publication du code restante.

## Chargement bloqué à 95 % — 8 décembre 2026, local

- Cause de blocage identifiée dans le préchargement : toute image absente, même une pose d'un autre atelier, retenait indéfiniment l'écran de démarrage. Contrôle réel des 93 images du catalogue : toutes accessibles au moment de l'audit ; la ressource exacte de la capture n'est pas encore confirmée.
- Après une nouvelle tentative automatique, les visuels secondaires non disponibles sont signalés dans le diagnostic sans bloquer la partie. Pour les images de l'écran courant, afficher le nom, permettre une nouvelle tentative, la reprise au retour du réseau ou l'entrée volontaire malgré les visuels manquants.
- Ne contourner aucune erreur de chargement des scripts ou de lecture de sauvegarde : ce changement ne concerne que les images. Aucun stockage joueur effacé. Tests : ressource facultative absente, image visible absente, retour réseau, réessai, poursuite volontaire, nettoyage des écouteurs et partie inchangée. Non publié.

## Animation des dialogues avant combat — 8 décembre 2026, local

- Animer légèrement les portraits : respiration ancrée aux pieds, trois petits gestes du personnage qui parle, réaction plus calme de celui qui écoute, puis retour au repos. Apparition des portraits uniquement au début de l'échange et transition courte de chaque réplique.
- Garder les personnages de trois quarts à leur place, le miroir de combat indépendant et les textes accessibles immédiatement. Pas de minuterie, de lecture automatique, de bruitage forcé ni de modification des sauvegardes ou récompenses.
- Respecter la préférence de réduction des animations de l'appareil. Tests du parcours réel sur les quatorze adversaires : alternance, confirmation finale unique, annulation et partie inchangée. Validation visuelle sur téléphone physique restante ; non publié.

## Notifications importantes sur téléphone — 8 décembre 2026, préparation locale

- Ajouter les réglages volontaires par appareil via la cloche près des ressources : début de période et retour d'exploration. Les autosauvegardes, clics et achats ordinaires ne produisent aucune alerte.
- Préparer uniquement les échéances et textes nécessaires, sans envoyer une sauvegarde entière ni les butins. Grouper les retours simultanés, retirer les voyages récupérés, ignorer les rappels trop anciens et ne pas resynchroniser un planning identique.
- Le transport distant reste non connecté : aucune permission système demandée ni alerte téléphone envoyée. L'interface indique En préparation ; un timer de page ouverte n'est pas présenté comme un service jeu fermé.
- Prochaine étape guidée : création du compte OneSignal et de l'application Web Push, puis intégration du service worker, du serveur de programmation, de la désinscription et recette sur téléphone jeu fermé. Ne pas publier de clé privée dans le jeu. Aucun abonnement payant activé, aucune sauvegarde modifiée.
- Tests : catégories autorisées, absence d'autosaves, regroupement, rappels périmés/récupérés, consentement, absence de transport, planning identique et désactivation.

## Choix des plats et sons des actions — 8 décembre 2026, local

- Séparer la sélection d'une recette de la consommation : cliquer sur un plat le sélectionne et affiche ses ingrédients, même s'il est déjà en stock. Garder la sélection lors du rechargement du garde-manger, ajouter une action Servir distincte et un repère visuel.
- Ajouter des bruitages synthétisés de pas, découpe, cuisson et forge, synchronisés avec les animations de la marchande, du Chef, de l'apothicaire et de l'artisan. Respecter les réglages muet/effets ; arrêter les sons avec l'action, à la fermeture ou en arrière-plan.
- Vérifications : sélection de plats possédés ou absents, absence de consommation au clic, reprise de sélection, arrêt des sons, mute/arrière-plan, trajets et compatibilité des sauvegardes. Aucun média externe ajouté, aucun prix ni fichier joueur modifié. Non publié.

## Proportions de l'atelier — 8 décembre 2026, local

- Agrandir légèrement l'artisan et la mage des fragments, y compris sur téléphone et écran bas, en gardant leurs pieds sur le sol et de la place devant les commandes.
- Réduire l'extracteur d'environ 30 %, sans déplacer son centre ni son point d'appui sur la table. Cache de présentation renouvelé ; aucun changement de fragments, prix ou sauvegarde. Non publié.

## Disposition des achats sur la table — 8 décembre 2026, local

- Disposer les achats deux par rangée, en utilisant davantage la profondeur du plateau. Agrandir les images, réduire légèrement le rang du fond pour la perspective et garder les quantités visibles.
- Conserver le défilement pour les paniers longs et le bord avant du plateau ; adaptation tactile. Aucun changement de panier, prix ou sauvegarde. Non publié.

## Marchande immobile au Marché : conflit CSS — 8 décembre 2026, local

- Cause : les styles du Marché imposaient `transform:none!important` au conteneur, annulant l'animation malgré un trajet correctement calculé. Animer désormais la propriété indépendante `translate` et conserver le miroir sur l'image.
- Réinitialiser la translation à la réouverture et au changement de rayon. Prix, panier, soldes et sauvegardes inchangés.
- Étendre la régression au rendu CSS réel : `tools/test-cashier-css-browser.mjs`, en plus du gestionnaire d'ajout au panier testé par `tools/test-cashier-route.mjs`. Non publié.

## Placement du dialogue selon l'annotation — 8 décembre 2026, local

- Supprimer le grand panneau translucide, le titre « Face à… », la décoration centrale et le compteur de répliques.
- Ancrer les personnages de trois quarts dans les coins inférieurs gauche/droit, au-dessus de la navigation. Garder uniquement la boîte de dialogue et ses actions en bas au centre ; masquer le bloc du joueur pendant cet échange pour ne pas superposer les personnages.
- Adapter les dimensions aux petits écrans ; conserver progression manuelle, annulation et démarrage unique du combat. Tests de dialogue/combat et liens de ressources validés. Non publié.

## Tiroir des œufs sous le nom — 7 décembre 2026, local

- Ranger les actions des œufs dans un tiroir dépliable sous le nom du lapin/joueur. Le nom ou le bouton œuf ouvrent le tiroir ; l'accès Œufs de la navigation le retrouve aussi. Aucun voile ni modale pour consulter les achats et taux.
- Garder le dialogue natif uniquement pour l'éclosion : masquer le tiroir pendant l'ouverture, puis revenir à son état précédent. Achat, tirages et sauvegardes inchangés.
- Adaptation du contrôle navigateur : position sous le nom, ouverture sans modale, éclosion accessible, retour au tiroir et débits exacts. Non publié.

## Mises à jour locales automatiques — 7 décembre 2026, local

- Sur localhost, 127.0.0.1 et boucle locale IPv6 : appliquer une mise à jour disponible sans ouvrir l'écran d'Az, après confirmation automatique de sauvegarde. Vérifier les nouvelles versions toutes les cinq secondes lorsque l'onglet est visible.
- En cas d'échec de sauvegarde, ne pas recharger ; conserver un avertissement et réessayer. Le site publié conserve la validation manuelle. Aucun effacement de cache, stockage ou sauvegarde joueur.
- Surveiller aussi les dates/ETag des fichiers HTML, scripts, styles et catalogues publics via HEAD sans cache : recharger après sauvegarde lorsque le serveur local signale un changement. Sans ces en-têtes, la détection des fichiers n'est pas disponible ; les mises à jour du service worker restent automatiques. Ne lire ni sauvegarde, ni secret, ni média pour cette surveillance.

## Compteurs visibles dans la page et le magasin — 7 décembre 2026, local

- Sortir les compteurs carottes/œufs du panneau Œufs pour les afficher sous le bandeau d'amitié de la page principale. Affichage mis à jour lors des changements de pièce, gains et sauvegardes, sans modifier la partie.
- Placer le solde de carottes dans l'en-tête du magasin, visible pendant le défilement et l'achat. Formater les grands nombres pour faciliter la lecture. Aucun changement de monnaie ni de prix ; non publié.

## Achats visibles sur la table — 7 décembre 2026, local

- Retirer le contexte de superposition du panneau uniquement dans le magasin à décor peint et placer la table des achats au-dessus de la marchande. Les images et quantités restent visibles sur le comptoir sur PC et téléphone.
- Mise à jour du cache CSS/application ; aucune modification des achats, prix ou sauvegardes. Non publié.

## Marche de la marchande — 7 décembre 2026, local

- Corriger le trajet vers les articles : il était limité au Marché. Les deux rayons Articles et Marché font maintenant marcher la marchande vers le produit, puis revenir au comptoir à l'ouverture du panier.
- Annuler une collecte à la fermeture ou au changement de partie ; empêcher les ajouts concurrents pendant le trajet. Réinitialiser le déplacement à la réouverture et au changement de rayon. Aucune modification des prix ni des sauvegardes.
- Vérification du vrai gestionnaire d'ajout au panier : deux rayons, trajets successifs, dépôt, fermeture, double clic et soldes intacts. Non publié.

## Achats de carottes en argent réel — 7 décembre 2026, préparation locale

- Moteur serveur isolé dans `services/carrot_payments.py` : commandes et confirmations persistantes SQLite, packs et prix côté serveur, montants figés, contrôle du paiement et crédits uniques même avec notifications concurrentes. Tests sans réseau dans `tools/test_carrot_payments.py`.
- À terminer : choix du prestataire, compte marchand, tarifs, authentification récupérable, portefeuille avec dépenses/remboursements, adaptateur prestataire et webhooks vérifiés, hébergement persistant puis recette complète en mode test.
- Aucun paiement réel activé, aucun crédit ajouté au jeu local, aucune sauvegarde joueur modifiée et aucun déploiement. L'onglet Carottes reste indisponible tant que la chaîne complète n'est pas prête.

## Casse des noms — 7 décembre 2026, local

- Harmoniser les noms des personnages avec une majuscule à chaque mot : Nopal, Lord Noctis, Lord Carotus, Radis Fripon. Le reste de chaque mot est en minuscules.
- Catalogue et affichage des anciens noms harmonisés, sans changer les identifiants ni réécrire les sauvegardes. Même format en collection, salon, combats, dialogues et voyages. Non publié.

## Nouveau visuel d'Azazel — 7 décembre 2026, local

- Installer les vues de face et de trois quarts assorties dans `assets/img/az/`, avec yeux ambrés, ramifications dorées et Halo des Origines. Identité du lapin conservée ; nouveaux fichiers reliés à BASE_SPECIES.az sans écraser les anciennes images.
- Renouveler la version du catalogue chargé et le cache de l'application. Aucun changement de sauvegarde, caractéristique ou pouvoir. Publication non effectuée.

## Dialogues avant combat — 7 décembre 2026, local

- Onze boss et trois petits adversaires : échange propre à chacun avec le premier lapin sélectionné, portraits, nom du compagnon et lecture manuelle. Le dernier bouton lance le combat ; retour à l'équipe possible sans coût.
- Le mode automatique attend la confirmation finale. Les sauvegardes, récompenses et caractéristiques restent inchangées. Aucun indice sur Azazel ajouté à ce stade ; cette suite reste à écrire.
- Test du vrai parcours de dialogue : couverture des quatorze adversaires, lancement unique, annulation, compagnon en exploration et échappement du nom du joueur. Publication non effectuée.

## Butins de légumes des boss — 7 décembre 2026, local

- Carotus peut donner les carottes existantes du catalogue ; Zukk peut donner les courgettes existantes. Chance conservée : 35 %, un ingrédient par butin réussi, à chaque nouvelle victoire sans limite quotidienne.
- Les autres boss conservent le tirage actuel ; aucun nouvel aliment ajouté. Les deux modes de combat transmettent le boss au tirage existant, sans changer les sauvegardes ni la protection de validation du résultat.
- Vérification : tests d’économie avec le vrai catalogue, victoires répétées, tirage manqué et correspondance absente. Non publié.

## Lore des compagnons et de la Ligue — 7 décembre 2026, local

- Réécrire les histoires des 39 lapins du catalogue et d'Azazel en conservant leurs origines, métiers, apparences et identifiants. Relier leurs souvenirs, aspirations et responsabilités ; préciser que les deux portraits Santa Rabbit concernent le même gardien. À la demande du joueur, toutes les citations d'origine ont été rétablies ; les citations ajoutées aux petits adversaires ont été retirées.
- Donner aux 11 chefs de la Ligue une histoire et des revendications distinctes : liberté, terres, eau, refuges, témoins, semences et réparation. La Grande Récolte a frappé un peuple déjà conscient ; l'énergie ancienne permet son mouvement et sa parole, elle ne crée pas une anomalie à supprimer. Droits légitimes indépendants des victoires et des méthodes contestables de certains dirigeants.
- Écrire aussi les histoires des trois petits adversaires : patrouilles protégeant leur territoire et leurs trajets, pas créatures faites pour servir de repas ou de cibles sans raisons. Noms et statistiques inchangés.
- Chronique commune dans le README. Paragraphes lisibles et texte échappé dans l'encyclopédie ; histoire de l'adversaire accessible avant le combat. Aucun ajout de quête, aucune promesse de choix diplomatique déjà implémenté.
- Comparaison automatique avec une copie de travail du catalogue avant réécriture : seules les données narratives changent. Ne toucher ni aux stocks ni aux sauvegardes des joueurs. Publication non effectuée.

## Icônes de compétences — local

- Afficher ⚔️ pour les attaques physiques, 🪄 pour les techniques magiques, 🛡️ pour les protections et 💚 pour les soins/récupérations de PV, dans les commandes de combat, les aperçus et les fiches du lapin. Même repère dans le journal d'action et libellé au survol.
- Distinction visuelle uniquement : priorité au `kind` de protection/soin ; `damageType` explicite du catalogue si présent, sinon repérage des thèmes magiques dans le nom et attaque physique par défaut. Aucun calcul de dégâts ni progression modifié. Vérification du vrai rendu de combat avec les trois icônes ; non publié.

## Prix de l'apothicairerie — 7 décembre 2026, local

- Revoir les prix selon les effets : boosts d'entraînement, bonus d'amitié et effets durables augmentés, élixir donnant un niveau porté de 1 500 à 2 400 carottes. Corriger le panier nourriture complète, anormalement moins cher que les restaurations partielles : 15 → 60. Tableau dans `docs/MAGASIN.md`.
- Garder les soins simples, lingettes, ingrédients, recettes et extracteur à leurs prix actuels. Changer uniquement dix champs `price` dans `lapinous-shop.json`, sans modifier effets, durées, stocks ou sauvegardes. Cache du code incrémenté pour la future publication. Pas de publication automatique.

## Fichiers de sauvegarde et ressources importées — lot 189 local

- [x] Ajouter aux nouveaux fichiers téléchargés, manuels et Petits nids sur disque une enveloppe portable UTF-8/base64 avec empreinte SHA-256 vérifiée avant import. Contenu retouché ou endommagé refusé avant remplacement de la partie ; original conservé. Aucun secret embarqué, aucun chiffrement annoncé et aucune attestation d'origine. Les anciens JSON restent acceptés. [trello:6afeb617c8d440056a9634e2:code:file-integrity-189]
- [x] Vérifier le montant des doublons en attente d'après la rareté publiée et la possession du compagnon ; montant incohérent conservé en attente, sans gain ni suppression. Refuser les débordements de carottes/fragments avant crédit, sans plafonner ni réduire les soldes existants. Échec d'enregistrement : choix du doublon et stocks restaurés. [trello:6afeb628903ec6f23a7437b0:code:pending-resources-189]
- Compatibilité : format interne de partie et stockage navigateur inchangés (version 2), objets historiques et champs inconnus conservés, noms Unicode et gros soldes légitimes acceptés. Les nouveaux fichiers demandent un jeu capable de lire l'enveloppe ; les anciens restent lisibles. Si les API d'intégrité manquent, l'export JSON simple de secours reste disponible avec un message explicite.
- Import asynchrone : si la partie ou sa révision enregistrée change pendant la lecture, ne pas l'écraser. Sur disque, calculer l'enveloppe avant d'ouvrir le flux de remplacement ; abandonner le flux en cas d'échec. Rotation de trois Petits nids testée en mémoire pour fichiers anciens et encodés ; fichiers manuels et fichiers endommagés conservés.
- Limite : un ancien JSON retouché mais cohérent reste impossible à distinguer d'une ancienne partie légitime ; l'empreinte publique peut être recalculée. Ce lot décourage les retouches simples et les corruptions, pas un client modifié. L'authenticité des carottes et stocks plausibles nécessite un service de confiance. Aucun ancien gain effacé pour compenser cette limite.
- Fichiers : `assets/js/save-files.js`, `assets/js/save-validation.js`, `assets/js/local-files.js`, `assets/js/script.js`, `tools/test-save-files.mjs`, `tools/test-auto-nest-files.mjs`. Tests sans ouvrir ni modifier de sauvegarde réelle. Non publié.

## Tirages restaurés, frigo tactile et mise à jour illustrée — lot 188

- [x] Suite de tirages enregistrée dans le champ optionnel `drawState`, avec canaux distincts œufs/voyages/butins. Même copie et même catalogue : mêmes prochains tirages, y compris ×1/×10. Nouvelles adoptions indépendantes, anciennes copies initialisées de façon déterministe fichier par fichier. Aucun blocage global de récompenses qui priverait une partie restaurée de ses gains. [trello:6afeb61a8de87f7a5f9e19b5:code:stable-draws-188]
- Restauration conservée : les soldes reviennent avec la copie. Limites explicites : anciennes copies différentes sans identifiant commun, catalogue/événement différent, fichiers édités, suppression du stockage et client modifié ; pas de garantie serveur. Un tirage d'œuf déjà en attente n'est jamais refait.
- Enregistrement refusé : compteur de tirages, départ, œuf simple/×10, choix du doublon et résultat tactique annulés sans débit partiel. Résultat de combat maintenu en attente dans la session pour réessayer. Tests des véritables fonctions d'œufs et de fin de combat.
- Frigo téléphone : contraintes tactiles contradictoires supprimées et zone agrandie sur le décor, sans bouton près des fruits. Couche tactile remontée ; la reproduction sur le téléphone réel reste à valider. L'ancien cache de l'application reste une cause possible, pas démontrée sur l'appareil.
- Mise à jour PWA : avis « Az a du nouveau », illustration dans la série 403/404, choix Plus tard ou Enregistrer et mettre à jour. Activation du Service Worker uniquement après confirmation d'enregistrement ; aucun effacement de stockage, aucun rechargement des autres fenêtres. Recherche au retour en ligne/premier plan. Illustration facultative en cache pour ne pas bloquer une correction si son téléchargement échoue.
- Boss : charge 34 ou 50 par tour (3 ou 2 tours), dégâts critiques inchangés et petits ennemis à 10 conservés. Noms des attaques courantes et spéciales renouvelés, par exemple Soulèvement des Racines, Brasier Écarlate et Fracas des Profondeurs ; correspondance catalogue/profils testée.
- Visuel généré avec l'outil intégré, référence `assets/img/Ouverture_du_jeu/erreur/Azazel devant la porte interdite-2.png`, fichier final `assets/img/Ouverture_du_jeu/mise_a_jour/az_travaux.png`. Prompt final : illustration panoramique dans la même série 403/404, Az noir et blanc sans halo bricole une porte du terrier, lanternes ambrées, bois sculpté et fleurs violettes, espace libre pour le titre et les boutons HTML ; aucun texte intégré. La première proposition avec halo n'est pas utilisée.
- Vérifications : 22 suites réussies, dont `tools/test-replay-draws.mjs`, `tools/test-app-updates.mjs`, `tools/test-pwa.mjs`, sauvegardes/autosauvegardes/voyages/boss/récompenses. Aucun fichier joueur réel ni sauvegarde permanente d'image modifié. Publication sur main autorisée par le joueur le 20 novembre 2026, avec l'image et les tests ; activation volontaire seulement après sauvegarde confirmée.

## Bonus, défis quotidiens et renforts de combat — lot 187

- Horloge des bonus et journées ancrée sur le compteur monotone en session ; saut de l'horloge civile détecté avant repas ou récupération quotidienne. Fuseau de la partie conservé dans `dailyTimeZone` ; repère optionnel `lastDailyClaimAt` ajouté au prochain gain quotidien, sans migration imposée. Historique ancien conservé, réattribution d'une récompense déjà cochée impossible et annulation si la sauvegarde échoue. Les limites hors ligne et de restauration de copie restent documentées.
- Boss : une tentative de renfort sous 35 % de PV, cri de début de combat, une seule créature temporaire. Puissance du boss + renfort plafonnée à la somme des lapins debout au moment de l'appel ; aucun renfort si le boss atteint déjà ce total. Le renfort diminue sa puissance si un lapin tombe K.O. Azur/Myco debout bloquent l'appel. Techniques spéciales existantes également déclenchées au moment de la tentative de renfort, et toujours annoncées.
- Fuite confirmée entre deux actions : −8 nourriture, −12 énergie, jusqu'à −5 propreté par lapin, sans récompense. Débits annulés si la sauvegarde échoue, protections de propreté conservées sur échec.
- 19 plats : bonus de 30 minutes, +10 % puissance/résistance/expérience ou jusqu'à +10 points de soins rares au départ en exploration ; cumul du même type interdit, stock consommé une fois. Recettes et stocks déjà sauvegardés restent compatibles. Aucun changement de durée de voyage ni du nombre de trouvailles.
- Tests : `tools/test-temporal-bonuses.mjs`, `tools/test-combat-support.mjs`, affichage réel des aperçus/combat et suites existantes sauvegardes, autosauvegardes, boss, voyages, recettes, récompenses. Aucune sauvegarde réelle modifiée. Publication autorisée par la demande du 20 novembre ; les cartes anti-triche restent ouvertes.

## Butins importés et horloge — lot 186 publié (5b1a400)

- [x] Contrôler avant crédit les voyages chargés : compagnon possédé, destination, durée exacte, coût et niveau lorsqu'ils sont présents, objets autorisés par zone et rareté, total cumulé limité au nombre de trouvailles. Les lignes dupliquées ne contournent pas le plafond. Une incohérence laisse le voyage et le reste de la partie intacts, avec une explication ; aucun refus supplémentaire du fichier entier à l'import. [trello:6afeb621b5f344595561762d:code:import-loot-186]
- [x] Détecter les écarts de plus de deux minutes entre horloge civile et compteur monotone pendant une session au premier plan, avant départ ou récupération. Corriger l'heure permet de réessayer ; aucune échéance sauvegardée n'est modifiée. Reprise après arrière-plan recalée pour éviter les faux positifs des téléphones suspendus. [trello:6afeb618ace0c233d29d0cae:code:foreground-clock-186]
- Tests : `tools/test-exploration-import-clock.mjs`, anciennes explorations, sauvegardes et départs. Anciens champs facultatifs et extensions futures conservés, échec d'enregistrement annulé, reprise après plusieurs jours hors ligne.
- Limites : contrôle de cohérence, pas preuve d'origine d'un butin plausible. Pas d'heure de confiance après fermeture ou arrière-plan ; bonus et défis quotidiens restent à traiter. Aucun bannissement ni effacement. Publié sur main dans le commit 5b1a400 ; bonus et défis complétés par le lot 187 ci-dessus.

## Frigo rétabli et départs d'exploration — lot 185

- Frigo : cause identifiée dans la trace fournie, `meals` supprimé alors que le rendu des plats l'utilisait encore. Tableau rétabli à partir des recettes et de leurs identifiants de stock, comme avant. Bouton ajouté près du fruit retiré ; ouverture depuis le frigo du décor conservée. Le test exécute maintenant le vrai rendu avec le catalogue réel, recettes actives/inactives, stock vide et faim pleine, sans changement d'inventaire. Le message Chrome `beforeinstallprompt` est distinct de cette exception.
- [x] Vérifier les nouvelles préparations de voyage avant débit : reçu en mémoire, contenu inchangé, niveau actuel, dates récentes, non-réutilisation après succès et copie indépendante du voyage actif. Les délais et tarifs publiés restent identiques. [trello:6afeb61e4edf50c685ff32be:code:departure-receipt-185]
- [x] Conserver la récupération des voyages déjà sauvegardés sans exiger de reçu en mémoire ; annuler entièrement les débits lors d'un échec de sauvegarde et permettre une nouvelle tentative. Aucun durcissement rétroactif de l'import, aucune nouvelle version de sauvegarde. [trello:6afeb621b5f344595561762d:code:legacy-trips-185]
- Fichiers : `assets/js/pantry.js`, `assets/js/exploration.js`, `assets/js/script.js`, `tools/test-fridge-access.mjs`, `tools/test-exploration-departure-safety.mjs`.
- Publication demandée pour ce lot et le lot 184 ci-dessous. Les cartes anti-triche restent ouvertes : identité serveur, horloge de confiance et cohérence de tous les imports ne sont pas résolues par ces gardes locales. Aucune sauvegarde joueur ni sauvegarde permanente d'image modifiée.

## Anti-triche — premier lot conservateur, 19 novembre 2026

- [x] Échapper les noms dans 40 expressions HTML du jeu : salon, collection, encyclopédie, puzzles, œufs et combats. L'échappement se fait à l'affichage, sans changer les noms bruts de la sauvegarde. Les autres textes de catalogues, URL et identifiants restent à auditer : la carte complète reste ouverte. [trello:6afeb61c2c4a2dd1fff2c202:code:names-render-184]
- [x] Ignorer les brouillons locaux de prix, taux d'œufs et fenêtres d'événements sur le site public ; les autoriser sur les hôtes locaux réels, sans se fier à une classe CSS. Ne supprimer ni brouillon ni progression. Les surcharges de personnages, boss et puzzles sont conservées à ce stade pour étudier leur compatibilité avant filtrage. [trello:6afeb61ba3d2d19c32e1b840:code:public-economy-184]
- Fichiers : `assets/js/script.js`, `assets/js/species-data.js`, `assets/js/shop.js`, `tools/test-player-text-safety.mjs`, `tools/test-public-catalogs.mjs`. Aucun changement du format, de la migration ou de la rotation des sauvegardes.
- Vérifications : 13 séries ciblées réussies, dont noms hostiles affichés littéralement, profils public/local, migration conservant noms, niveau, amitié, stocks et champs inconnus, sauvegardes anciennes et rotation des Petits nids. Tests sur données fictives ; aucune partie réelle ouverte ou modifiée. Cache du code actualisé ; modifications locales non publiées.
- Reste : tester le rendu en navigateur et sur téléphone, poursuivre les autres champs affichés et étudier les anciens personnages/catalogues personnalisés avant d'isoler leurs brouillons. Aucun durcissement rétroactif des imports ni refus d'une ancienne partie ajouté dans ce lot.

## Anti-triche — tâches ouvertes du 19 novembre 2026

Inventaire et limites : [docs/ANTI_TRICHE.md](docs/ANTI_TRICHE.md). Douze cartes créées dans « Anti-triche — à sécuriser », avec correspondances explicites et critères de validation. Suivi manuel uniquement ; aucune protection nouvelle annoncée comme réalisée et aucun déplacement automatique en Réalisé.

- [ ] P1 — Sauvegardes — authenticité des gains et modification locale [trello:6afeb617c8d440056a9634e2] — [Carte](https://trello.com/c/U7gTgugC)
  Fichiers : `assets/js/save-validation.js`, `assets/js/save-safety.js`, `assets/js/script.js`.
- [ ] P1 — Horloge — durées d’exploration, bonus et défis quotidiens [trello:6afeb618ace0c233d29d0cae] — [Carte](https://trello.com/c/ZdgvXg3e)
  Fichiers : `assets/js/exploration.js`, `assets/js/achievements.js`, `assets/js/script.js`.
- [ ] P1 — Reprise d’anciennes copies — rejeu des tirages et des récompenses [trello:6afeb61a8de87f7a5f9e19b5] — [Carte](https://trello.com/c/FXV8KCGl)
  Fichiers : `assets/js/save-safety.js`, `assets/js/auto-nests.js`, `assets/js/script.js`.
- [ ] P1 — Catalogues locaux — séparer les réglages Admin du jeu public [trello:6afeb61ba3d2d19c32e1b840] — [Carte](https://trello.com/c/R5Sr11KU)
  Fichiers : `assets/js/species-data.js`, `assets/js/shop.js`, `assets/js/dashboard.js`, `lapinous-content.json`.
- [ ] P1 — Textes importés — empêcher l’interprétation de HTML dans les noms [trello:6afeb61c2c4a2dd1fff2c202] — [Carte](https://trello.com/c/Bczoj9Av)
  Fichiers : `assets/js/script.js`, `assets/js/save-validation.js`, `assets/js/shop.js`.
- [ ] P1 — Actions directes — revérifier coûts, possession et déblocages [trello:6afeb61e4edf50c685ff32be] — [Carte](https://trello.com/c/cD9BTIyV)
  Fichiers : `assets/js/script.js`, `assets/js/shop.js`, `assets/js/exploration.js`.
- [ ] P1 — Concurrence — deux onglets, doubles clics et récompenses uniques [trello:6afeb6206963d8f0b04c4ee2] — [Carte](https://trello.com/c/zgErnpEG)
  Fichiers : `assets/js/save-safety.js`, `assets/js/script.js`, `assets/js/shop.js`, `assets/js/exploration.js`.
- [ ] P1 — Exploration — cohérence des voyages et butins importés [trello:6afeb621b5f344595561762d] — [Carte](https://trello.com/c/wwL5KXZi)
  Fichiers : `assets/js/exploration.js`, `assets/js/save-validation.js`, `lapinous-content.json`, `lapinous-shop.json`.
- [ ] P2 — Aléatoire — tirages locaux et modification des probabilités [trello:6afeb623c0c1af979acaa76e] — [Carte](https://trello.com/c/dxaDMXbC)
  Fichiers : `assets/js/script.js`, `assets/js/exploration.js`, `assets/js/species-data.js`.
- [ ] P2 — Mini-jeux — solutions et bonnes réponses accessibles au client [trello:6afeb625c351feba6fead898] — [Carte](https://trello.com/c/FPRD0KPH)
  Fichiers : `assets/js/number-sudoku.js`, `assets/js/lapidoku.js`, `assets/js/quiz.js`, `assets/js/pixel-coloring.js`, `lapinous-quiz.json`.
- [ ] P2 — Automatisation des actions — autoclics, vitesse et limites métier [trello:6afeb627b34ba466c94a8689] — [Carte](https://trello.com/c/I7GpGCvh)
  Fichiers : `assets/js/script.js`, `assets/js/pixel-coloring.js`, `assets/js/shop.js`.
- [ ] P2 — Imports — compléter les invariants de progression et les limites [trello:6afeb628903ec6f23a7437b0] — [Carte](https://trello.com/c/K0s5ory6)
  Fichiers : `assets/js/save-validation.js`, `assets/js/save-safety.js`, `assets/js/achievements.js`, `assets/js/apothecary-effects.js`.

## Arrière-plan, guide et frigo — 19 novembre 2026

- Audio : musique, effets clonés et notes saisonnières arrêtés quand la page est masquée, quittée ou gelée ; les minuteurs ne relancent pas les sons en arrière-plan. Retour dans la page respectant le choix muet du joueur. Sauvegarde au départ conservée.
- Guide : trois pages détaillent la reprise automatique, les trois Petits nids datés (rotation, intervalle et chargement), les fichiers externes, les dossiers autorisés et les limites du stockage du navigateur. Explications des besoins et des déblocages enrichies.
- Frigo : bouton visible « Frigo et provisions » ajouté aux commandes, en complément du décor ; zone tactile explicitement interactive. Restrictions de visibilité conservées ; stock vide ou faim pleine ne bloquent pas l'ouverture. Cause visuelle exacte et validation sur téléphone physique non établies : accès au navigateur interrompu pendant le contrôle.
- Tests isolés audio/arrière-plan, frigo, visibilité, sauvegardes et rotation des Petits nids ; aucun fichier joueur modifié. Modifications locales, publication non effectuée.

## État de référence après rapprochement Trello — 2 novembre 2026

Audit en lecture seule du tableau Warrenfall : **74 cartes ouvertes**, dont **30 dans Réalisé — code et historique** et **21 dans À valider en jeu**. Détail carte par carte : [AUDIT_TRELLO_A_FAIRE_2026-11-02.md](docs/AUDIT_TRELLO_A_FAIRE_2026-11-02.md).

Les notes datées plus bas sont conservées comme historique. Les mentions « non publié » antérieures ne décrivent plus nécessairement la situation actuelle : le commit local `a361711` correspond au `main` distant vérifié le 2 novembre. Cela ne vaut pas validation du rendu en jeu ni vérification d'un déploiement Pages.

- **Code présent et testé** : coloriage pixel art (album, progression et miniature), explorations en heures réelles, deux jeux de grilles distincts, Petits nids datés, récompenses réellement créditées, capacités et boucliers des boss, dépendances de visibilité et traductions partielles. Tests ciblés : 18 séries réussies ; automatisation : 119 tests simulés réussis.
- **Salon** : zones transparentes associées aux assises dans `assets/js/salon-layout.js` et `assets/css/salon-layout.css`, cadrage du fond pris en compte ; anciennes règles concurrentes retirées. Contrôle visuel Halloween du 31 octobre conservé ; autres décors et téléphone physique restent à valider.
- **Traductions** : bouton drapeau, catalogues chargés à la demande, succès, dialogues et provisions complétés. Les longues histoires et le quiz ne sont pas intégralement traduits ; ne pas cocher une traduction complète.
- **Équipes favorites : écart à clarifier**. Le classement humain en Réalisé est conservé, mais le code retrouvé concerne les trois favoris du salon. Les trois compositions de combat enregistrables et rappelables décrites par la carte ne sont pas retrouvées. Ne pas confondre ces deux fonctions.
- **Suivi devenu ancien** : Mode pixel art, Expéditions courtes et Boss à comportements distincts disposent désormais de code ; les mentions « idée sans correspondance » ci-dessous sont dépassées. Les records Memory existent ; meilleure distance et victoire sans K.O. restent non établies.
- **Sauvegarde de secours** : copies de récupération et trois autosauvegardes existent. Le rappel périodique d'export décrit dans l'idée reste à distinguer de ces fonctions.
- **Structure de suivi** : les 71 cartes configurées dans `liaisons_trello.json` ont une case principale unique, sans sous-tâche dupliquée. Les deux idées du 19 octobre et le repère violet sont hors de cette configuration ; aucune règle automatique ajoutée pendant cet audit.
- **Trello** : aucune carte déplacée, aucune case cochée/décochée, aucun commentaire envoyé. La checklist historique « niveau » conserve ses trois cases non cochées. Le test d'équipe a seulement reçu le champ `speciesNames` manquant dans sa partie fictive ; aucune règle du jeu modifiée.

Restent notamment ouverts : équilibrage des combats/prix, estimation de difficulté complète, validation physique mobile, accessibilité générale, mesures de performance, juridique/paiement, serveur anti-triche et idées non sélectionnées. Le bot Discord est préparé mais son activation n'est pas prouvée par cet audit. Les simulations ne certifient pas les déclenchements réels de production ; aucun traitement distant n'a été rejoué.

## Textes joueurs et nettoyage ciblé — 30 octobre 2026

- [x] Remplacer les deux comptages bruts par un inventaire des destinations d'affichage, champs de catalogue et cas indirects vérifiés. Dédupliquer le catalogue sans supprimer les phrases des écrans qui en ont besoin.
- [x] Sortir les quatre traductions du JavaScript ; charger seulement la langue choisie et garder le français en repli. Commenter le fonctionnement et documenter l'arborescence dans `docs/LANGUES.md`.
- [x] Retirer la seconde déclaration d'encodage HTML et un calcul inutilisé des plats dans le garde-manger. Ne supprimer aucun code ou fichier d'image sur la seule base d'une absence de référence statique ; les appels dynamiques et futures créations restent protégés.
- [x] Retirer jQuery 3.6.1 (89 666 octets) : aucun chargement dans les pages et aucun appel dans le code propre au jeu. Bootstrap est conservé ; son adaptation facultative à jQuery ne nécessite pas cette bibliothèque.
- [x] Tester les catalogues, le chargement à la demande, les changements rapides de langue et la compatibilité des sauvegardes. Japonais et allemand vérifiés dans le navigateur ; contrôle interrompu pendant le retour au français, couvert par le test automatisé.
- [ ] Générer puis relire les traductions manquantes : la réorganisation conserve les traductions existantes, elle ne rend pas encore tout le jeu multilingue. Aucun appel Google ni nouvelle clé configurée.
- [ ] Poursuivre l'audit général module par module avant de supprimer d'autres fonctions : ce lot ne certifie pas que tout le code historique est sans doublon ou inutilisé.

## Sélections Cloudinary depuis Discord — 28 octobre 2026

- [x] Préparer `/supprime` réservé au propriétaire, sélection exacte et confirmation expirant en trois minutes ; noms ambigus et suppression globale refusés.
- [x] Réutiliser la corbeille existante : sept jours, dates conservées, références actives protégées, attestation exacte et contrôle technique avant toute suppression. Journal privé des demandes et absence de rejeu des demandes confirmées.
- [x] Tester sur des données fictives, sans commande ni suppression réelle. Aucun original local lu ou modifié par le module de sélection.
- [ ] Activer après configuration `DISCORD_BOT_TOKEN`, `DISCORD_OWNER_ID` et choix d'un hébergement permanent pour fonctionner PC éteint. Guide : `docs/COMMANDES_DISCORD.md`.

## Publication avant Cloudinary — autorisation du 27 octobre 2026

- [x] Ajouter la publication Git à la chaîne Windows existante, avant le relais Cloudinary, sans nouvelle tâche ni changement d'horaire. Ne publier que le code et la documentation autorisés ; exclure secrets, sauvegardes, états privés, batterie et images originales.
- [x] Produire un message cohérent avec les domaines et corrections réellement présents dans le diff ; conserver les messages des commits déjà préparés.
- [x] Refuser les conflits distants, les pushes forcés et les index manuels ; continuer Cloudinary et le bilan après échec Git. Reçu local horodaté et transmission au bilan distant.
- [x] Première publication automatique confirmée le 27 octobre à 20:00:30 (889b4fa), secrets et sauvegardes exclus. L'absence de bilan venait d'un verrou Actions abandonné après HTTP 500, et non du push.
- [x] Incident du 27 octobre : exécution 40417264539 terminée mais verrou conservé ; reprise contrôlée sans opération en attente, puis correctifs publiés (49654b4). Écriture d'état réconciliée après HTTP 500, cycle du soir retardé après minuit dédupliqué, journal et code de sortie hybrides Windows corrigés. Rattrapage 40587838137 : trois pièces jointes confirmées par lecture Discord à 22:36:21, 22:36:30 et 22:36:52, cycle entièrement livré.

## Fiabilité et lisibilité après les essais prolongés — 27 octobre 2026

Correctifs locaux, non publiés. Prix, coefficient de progression (0,45) et déblocages progressifs conservés.

- [x] Afficher l'amitié réellement créditée dans les combats, quiz, Memory, Lapidoku, Lapinoudoku, puzzles et parcours ; le coefficient existant expliquait les +3 annoncés devenant +1.
- [x] Afficher l'amitié totale et le seuil du prochain niveau ; préciser que le premier déblocage dépense l'amitié du lapin actif.
- [x] Séparer les gains et la nourriture/énergie/propreté consommées sur le résultat des puzzles, avec les coûts réellement appliqués.
- [x] Réinitialiser la référence de sauvegarde après déconnexion, en conservant le contrôle de conflit entre fenêtres et la copie nommée de la partie précédente.
- [x] Enregistrer le tirage d'un œuf avant animation et reprendre le même résultat après rechargement ; accès simple et ×10 dans la même fenêtre.
- [x] Demander une confirmation explicite avant le départ du dernier compagnon disponible.
- [x] Ajouter un coloriage de découverte de 12 × 12 cases, trois couleurs et fond exclu ; anciennes grilles conservées.
- [x] Quiz rendu public et dépendances de visibilité vérifiées (correctif local précédent).
- [ ] Réactions propres aux compagnons et conseils d'objectifs à court terme : étape ultérieure, à concevoir sans modifier l'équilibrage.
- [ ] Faire retester la version publique après publication explicitement autorisée ; les observations sur l'ancienne version restent distinctes des contrôles locaux.

Mise à jour : 25 octobre 2026.

## Reconnaître les images des rapports Cloudinary

- [x] Préparer les noms cliquables vers la version Cloudinary exacte pour les transferts, quarantaines et suppressions bloquées ; URL absente ou ambiguë laissée sans lien plutôt que reconstruite. Rapports découpés sans perdre les noms ; 82 tests réussis.
- [x] Créer une galerie locale de consultation sous `.cloudinary-local/galerie-cloudinary-2026-10-25/index.html` : 12 aperçus issus de copies exactes SHA-256 des sauvegardes, plus 3 aperçus Cloudinary pour les blocages. Sept anciennes URL renvoient 404 ; `chef.svg` reste sans aperçu exact. Aucun original déplacé, aucune échéance ni attestation modifiée, aucun envoi Discord rejoué.
- [x] Publication ciblée autorisée des deux fichiers de rapport et tests sur `main` (d03f66b) ; les rapports déjà livrés restent inchangés. Simulation GitHub 40310109198 réussie, état distant strictement identique avant/après et aucun nouvel envoi Discord.

## Accompagnateurs du magasin sur téléphone

- [x] Agrandir la caissière, le forgeron, le mage et l'apothicaire sur téléphone, avec les bulles conservées dans la scène. Produits et étals inchangés ; proportions ordinateur conservées.
- [x] Vérifier les cinq vues dans Chrome tactile isolé en 568 × 280 et 844 × 390 ; captures et absence d'erreur JavaScript contrôlées. Versions CSS/JS actualisées pour le cache. Modifications locales, non publiées.

## Rapports après Cloudinary — diagnostic du 25 octobre

- [x] Vérifier les horaires réels : fin Cloudinary 22 h 35 Paris (20:35Z), bilan 22 h 40, pas deux heures après. Planning GitHub créé tardivement à 22 h 37 ; détail dans `docs/DIAGNOSTIC_RELAIS_2026-10-25.md`.
- [x] Corriger uniquement le déclencheur de la tâche Images existante : prochaine exécution à 20 h locale après passage à l'heure d'hiver ; action, sécurité, batterie et rattrapage inchangés, XML privé conservé.
- [x] Préparer le signal privé de fin de relais, le workflow réutilisable et la déduplication relais/planning ; 75 tests Python et vérification actionlint des deux workflows réussis. Aucun nouvel envoi Discord ni mutation Cloudinary/Trello de test.
- [x] Publication autorisée des 24 fichiers sur `main` (90454ec), workflow privé et onze secrets chiffrés configurés ; simulation GitHub 40227382731 réussie avec 75 tests d'automatisation et 46 tests Trello. État strictement identique avant/après ; aucun envoi Discord ni mutation Cloudinary/Trello.
- [x] Vérifier le signal avec le jeton limité : run push 40227674619 créé puis ignoré, conformément au garde-fou d'activation désactivé.
- [x] Validation humaine reçue et relais privé activé le 25 octobre à 22 h 19 ; rattrapage 40234987346 confirmé sur Discord à 22 h 23 : Bilan, Cloudinary (deux pages) et Trello avec leurs trois fichiers. Cycle marqué livré, verrou libéré, 12 quarantaines et 371 attestations valides conservées ; zéro suppression Cloudinary.
- [ ] Observer le prochain déclenchement quotidien PC éteint et sa ponctualité ; planning public déjà actif, aucune validation quotidienne requise. Le GIF d'ouverture sans URL Cloudinary reste à diagnostiquer séparément ; il ne bloque pas l'envoi des bilans.

## Préparation du combat lisible — révision 156

- [x] Réserver une hauteur minimale aux aperçus, sans laisser les fiches et bandeaux les écraser. Afficher les personnages entiers ; liste des lapins et fiches détaillées défilantes, commandes séparées de la scène.
- [x] Renforcer le contraste et retirer les commandes flottantes et filtres saisonniers qui recouvraient la préparation. Conserver les statistiques, affinités, capacités et sélection de l'équipe.
- [x] Vérifier une et trois sélections à 1920 × 622 (hauteur de la capture) et sur navigateur téléphone, avec contrôle des dimensions et des chevauchements. Cache actualisé ; aucune sauvegarde modifiée. Non publié.

## Les escapades du terrier — révision 155

- [x] Jardin → Explorer, accompagné du randonneur fourni. Prairie (niveau 1), forêt (niveau 1), désert (niveau 3), grottes (niveau 8) ; chaque zone possède ses ingrédients et ses soins propres. Catalogue éditable dans `lapinous-content.json > exploration`.
- [x] Sorties de 1/3/8/12 heures réelles, avec respectivement 2/4/7/10 trouvailles et coût de 10/15/25/30 énergie. Départ et échéance absolue sauvegardés : le voyage continue jeu fermé. Un voyage par lapin, plusieurs compagnons peuvent explorer séparément.
- [x] Affinités explicites : Myco en forêt, Nopal dans le désert, Caramel/Bambou dans la prairie et Nova/Umbra dans les grottes. Durée et paliers de niveau augmentent les taux de soins rares et d'œufs ; probabilités exactes affichées par trouvaille. Les œufs rejoignent le stock habituel, les ingrédients et soins leur inventaire.
- [x] Butin fixé au départ, récupération unique et sauvegardée au retour, reprise après échec de sauvegarde sans perte ni double gain. Catalogue absent : trouvailles conservées. Lapin absent des équipes et indisponible pour soins, nourriture, sommeil et agilité ; autres compagnons utilisables.
- [x] Tests des heures réelles, zones, affinités, niveaux, sauvegardes anciennes et invalides, coûts et gains uniques. Navigateur PC/téléphone : départ, exclusion des combats, rechargement réel avec échéance simulée et récupération correcte. Aucun fichier de sauvegarde joueur modifié.
- [ ] Équilibrage longue durée et confort tactile physique à valider par Florie ; non publié. L'heure utilisée est celle de l'appareil, sans serveur de temps.

## Détails des coloriages — révision 154

- [x] Renforcer les nouveaux niveaux : portraits simples 64 pixels/24 couleurs, modérés 96 pixels/40 couleurs ; scènes modérées 128 pixels/40 couleurs et difficiles 192 pixels/56 couleurs. Plus de pixels et de nuances pour conserver les visages et les détails.
- [x] Conserver les générations précédentes dans Mes coloriages ; nouvelles grilles versionnées séparément, sans effacer ni convertir un coloriage commencé. Les cases coloriées n'ont plus de bordure qui quadrille le dessin reconstitué.
- [x] Optimiser la sélection des couleurs et limiter la taille des cases du canvas sur les grandes grilles pour maîtriser la mémoire. Tests de conversion, de niveaux et de sauvegardes ; aucune image originale ni sauvegarde joueur modifiée.
- [ ] Appréciation visuelle par Florie et publication restantes.

## Petits nids — révision 153

- [x] Créer trois instantanés automatiques tournants nommés « Petit nid de [lapin] », avec date et heure à la seconde : toutes les cinq minutes pendant la partie ; mise en arrière-plan après au moins une minute. Chaque nouvelle copie remplace uniquement le plus ancien des trois nids.
- [x] Afficher un message après confirmation de l'enregistrement. Nids accessibles et rechargeables dans Sauvegardes, avec les sauvegardes manuelles conservées séparément et sans toucher aux protections de migration existantes.
- [x] Conserver les trois copies si quota insuffisant, structure illisible ou conflit détecté ; signaler l'échec sans annoncer à tort une réussite. Tests de rotation, intervalle, dates et inventaire ; sécurité des anciennes sauvegardes et cache PWA vérifiés.
- [ ] Validation physique par Florie ; non publié. Les petits nids utilisent le stockage local du navigateur.

## Palette — révision 152

- [x] Afficher les couleurs sur deux colonnes, y compris avec une barre de défilement. Lorsque la couleur sélectionnée est terminée, rendre immédiatement visible la suivante en faisant défiler uniquement la palette ; garder le dessin et son zoom fixes.

## Vérification de l'incident de l'agent à 20 h 01

- [x] Journaux des 21 et 22 octobre : erreur de validation de `6ac39e147db15f1edab9c326`, carte Équipes favorites (`https://trello.com/c/bK6JARQX`). Lecture réelle de Trello : aucune checklist. Dans la version Git précédente d'A_FAIRE, deux cases principales cochées aux lignes 76 et 277 ; aucune sous-tâche dupliquée pour cette carte.
- [x] Vérifier le correctif local déjà présent : un seul parent coché conservé, autre occurrence remplacée par un renvoi ; diagnostic précis des absences/doublons et lignes, exclusion de la carte ambiguë et de ses reprises, poursuite du rapport et alerte Discord détaillée. Aucune modification Trello nécessaire ni effectuée.
- [x] Vérifier 46 tests de l'agent et 18 tests de la migration Actions, avec API simulées : rapport en mode dégradé, cartes valides traitées, checkpoint non avancé en cas d'erreur, historique et reprises préservés. La migration réutilise le même bilan et son workflow comprend les tests de résilience ; elle reste désactivée. Aucun paramètre Windows, sauvegarde permanente ou réglage de quarantaine modifié.

## Navigation du coloriage — révision 151

- [x] Relier la boîte fournie `assets/img/Boite_Mini_Jeu/LapinPixels.png` au jeu de coloriage, avec sa propre référence dans le catalogue des boîtes et la visibilité des puzzles conservée.
- [x] Limiter le dézoom à la taille de la vue recentrée pour les boutons et les pincements ; borner le déplacement pour garder la grille dans le cadre. Palette et progression inchangées.
- [x] PC : défilement à deux doigts du pavé tactile pour déplacer, pincement ou Ctrl + molette pour zoomer ; clic droit maintenu et boutons +/− conservés. Instructions adaptées mises à jour.
- [ ] Vérifier le confort sur le pavé tactile physique de Florie ; les événements de défilement sont contrôlés dans le navigateur isolé. Non publié.

## Images des petits légumes — révision 150

- [x] Relier les six images fournies dans `assets/img/boss` : Radis, Navet et Petit Pois, face pour les fiches et profil pour le combat. Remplacer les silhouettes provisoires des catalogues locaux existants sans écraser leurs autres réglages ni les visuels personnalisés.
- [x] Conserver PV, puissance et récompenses des adversaires du début. Tests des règles de combat réussis ; originaux conservés, aucun transfert Cloudinary ni publication lancé.

## Coloriages reconnaissables — révision 149

- [x] Ajouter les portraits des lapins possédés en simple (32 cases de large, 12 couleurs) et modéré (48 cases, 24 couleurs). Grandes scènes en modéré (64 cases, 24 couleurs) et difficile (96 cases, 32 couleurs), pour conserver davantage de détails.
- [x] Séparer Mes lapins, Grandes images et Mes coloriages. Les nouvelles grilles sont enregistrées séparément ; les anciennes restent accessibles et ne sont ni effacées ni reconverties.
- [x] Sélectionner la prochaine couleur inachevée quand la couleur actuelle est terminée, à la fin du geste. Garder la couleur fixe pendant le trait ; ne pas modifier la palette lors d'un pincement.
- [x] Afficher les consignes adaptées au pointeur : gestes tactiles sur téléphone, souris/molette sur PC ; ajouter le déplacement au clic droit maintenu sur PC.
- [x] Vérifier niveaux, couleur suivante, consignes et reprise des anciennes grilles dans les navigateurs isolés PC/téléphone. Tests de sauvegarde et PWA réussis. Validation tactile physique et publication restantes.

## Glissements — révision 148

- [x] Colorier plusieurs cases d'un glissement dans Les Couleurs du terrier, uniquement avec la couleur sélectionnée. Relier les événements espacés pour ne pas sauter de cases ; enregistrer le trait à la fin du geste. Palette fixe et zoom conservés ; l'ajout d'un second doigt annule le trait en cours avant le pincement.
- [x] Glisser dans le Lapinoudoku pour poser des croix sur les cases vides, sans effacer les lapins ni les croix existantes, sans erreur et sans déclencher un lapin à la fin du geste. Conserver le clic simple, le double-clic et les commandes clavier.
- [x] Gestes vérifiés dans les navigateurs isolés téléphone et PC : continuité, couleur autorisée, conservation des lapins et annulation du coloriage au pincement. Aucun fichier de sauvegarde joueur modifié.
- [ ] Validation tactile sur téléphone physique par Florie. Non publié.

## Plantes fournies — révision 145

- [x] Utiliser les deux planches de `magasin/aliments` pour afficher séparément camomille, bleuet, souci, pissenlit, rose, menthe, aneth, coriandre, céleri, fenouil et myrtilles. Découpes d'affichage générées en mémoire, originaux conservés.
- [x] Appliquer ces visuels aux références d'images existantes, y compris dans les catalogues locaux déjà enregistrés, sans changement d'identifiant, de stock, de prix ni d'effet. Chargement vérifié dans les navigateurs isolés PC et téléphone ; cache PWA actualisé. Aucun transfert Cloudinary réel lancé, aucune publication effectuée.

## Les Couleurs du terrier — révision 144

- [x] Présentation 147 : album centré sur PC, grands aperçus entiers sans découpe, cartes avec titres lisibles et progression, trois boutons de difficulté illustrés. Galerie défilante adaptée au téléphone ; palette et mécanique de coloriage conservées. Contrôle visuel PC/petit écran effectué.
- [x] Correctif 146 : ne pas réutiliser une image opaque du cache pour lire les pixels du coloriage ; charger une copie lisible via CORS. Garder la préparation et les erreurs dans une fenêtre lisible avec retour et bouton Réessayer, sans effacer la progression. Vérification Cloudinary en lecture seule : image disponible et CORS autorisé ; test de cache opaque, panne simulée et reprise dans le navigateur isolé.
- [x] Ajouter un mini-jeu distinct dans le placard, en conservant les puzzles existants et leur progression. Réutiliser leurs images et leur disponibilité événementielle, sans modifier les originaux.
- [x] Trois difficultés : 16, 28 ou 40 cases de large, avec 8, 14 ou 22 couleurs maximum. Conversion en couleurs numérotées ; seules les cases correspondant à la couleur choisie sont coloriées.
- [x] Grille zoomable et déplaçable à deux doigts ; boutons +/−, recentrage et molette sur PC. Palette indépendante et fixe, avec indication des couleurs terminées. Les gestes à deux doigts ne colorient aucune case.
- [x] Conserver chaque progression par image et difficulté dans la sauvegarde du lapin, avec la palette et la grille générées pour une reprise identique. Aucun changement des stocks, récompenses ou anciennes progressions ; aucune sauvegarde réelle modifiée par les tests.
- [x] Tests de conversion déterministe, couleurs autorisées et reprise ; vérification navigateur isolé PC/téléphone du chargement des images, du zoom, des gestes et de la palette fixe. Protection des sauvegardes et cache PWA vérifiés.
- [ ] Validation sur téléphone physique par Florie, notamment le confort du pincement et la taille des numéros. Publication non effectuée.

## Capacités des boss — 22 octobre 2026

Correspondance Trello : [Boss à comportements distincts](https://trello.com/c/5AwYo5tK). Fichiers : `assets/js/boss-abilities.js`, `assets/js/script.js`, `assets/css/boss-abilities.css`, `lapinous-content.json`, `tools/test-boss-abilities.mjs` et `tools/test-landscape-game.mjs`. Code local, publication non effectuée ; validation en jeu par Florie à conserver.

- [x] Capacités et protections implémentées ; preuves et limites consignées ci-dessous. [trello:6ac39e1702dcc73d8bd079c2:code:boss-abilities-142-shield-143]

- [ ] Valider visuellement les nouvelles barres de bouclier sur PC et téléphone physique : apparition, coups restants et disparition après impact. Les tests automatisés de consommation sont réussis ; le contrôle visuel spécifique à ces barres reste à faire.
- [ ] Équilibrage à mesurer séparément : taux de victoire et nombre de tours selon les niveaux et les équipes ; les tests des pouvoirs ne prouvent pas cet équilibre. Carte [Équilibrage des boss](https://trello.com/c/mmVo687F).
- [x] Révision 143 : barres de bouclier bleues pour les lapins et les boss, avec pourcentage de dégâts absorbés et coups restants ; actualisation dès l'activation et à chaque impact, disparition après consommation ou K.O. Tests des protections et du cache PWA réussis.
- [x] Révision 142 : onze capacités réellement distinctes et liées à chaque boss : racines, voile de larmes, rempart de chou, explosion de zone, frénésie à double tranchant, marque du traqueur, toxines, autorité royale, visée préparée, lame critique préparée et séisme.
- [x] Décrire les effets et un conseil avant le combat ; annoncer le prochain déclenchement, afficher les durées et protections actives, animer chaque famille de pouvoir et expliquer les dégâts dans le journal. Respecter la réduction des animations.
- [x] Effets limités au combat, sans modification des besoins sauvegardés ; protections prises en compte sur les attaques de zone, pas de résurrection des K.O., expiration des effets vérifiée. Préserver les caractéristiques de base, la charge critique existante, les récompenses et les petits adversaires du début.
- [x] Tester les onze effets et leur intégration sur parties isolées PC/téléphone, ainsi que l'interruption d'une attaque lors du lancement d'un autre combat.

## Collection — 22 octobre 2026

- [x] Révision 141 : retirer « En ce moment » et les coches vertes des cartes de lapins ; garder l'emoji d'événement dans le coin supérieur droit, à distance de l'étoile de favori et du portrait. Le nom de l'événement reste accessible au survol et au lecteur d'écran.

## Lapinoudoku — 22 octobre 2026

- [x] Révision 140 : conserver les deux jeux et leurs deux boîtes distinctes. Lapidoku garde les chiffres et sa progression historique ; Lapinoudoku utilise les régions colorées et une progression séparée, initialisée sans perdre les niveaux déjà débloqués.
- [x] Lapinoudoku : un clic/une touche pose une croix, deux clics/touches rapprochés sur la même case posent un lapin. Reconnaissance indépendante des éléments recréés à l'écran ; clics espacés, clavier et boutons d'accessibilité conservés.

- [x] Révision 139, remplacement de la mécanique numérique de la révision 138 : douze grilles à régions colorées de 5 × 5 à 8 × 8, avec têtes de lapin et croix. Un lapin par ligne, colonne et région ; les lapins ne se touchent pas, même en diagonale.
- [x] Régions connectées et solution unique vérifiées pour chaque grille. Outils Lapin/Croix/Effacer, clic droit pour une croix, commandes clavier L/X/Suppr, aide courte et contrôle des conflits. Les croix sont libres et gratuites ; après la réussite, les cases restantes sont complétées avec des croix.
- [x] Conserver les champs de progression existants, les niveaux débloqués et les récompenses. Empêcher une double récompense après réussite et toute récompense après défaite.

- [x] Révision 138 : harmoniser le nom affiché, présenter les niveaux et les règles plus clairement, ajouter une aide repliable et compter les cases remplies.
- [x] Surligner ligne, colonne, bloc et chiffres identiques ; autoriser la sélection des chiffres fixes comme repères sans permettre leur modification ; navigation avec les flèches du clavier.
- [x] Adapter les couleurs et les commandes au téléphone. Conserver les douze niveaux à solution unique, les trois erreurs, la progression et les récompenses existantes.

## Quiz — 22 octobre 2026

- [x] Révision 137 : passer à 60 questions sur neuf thèmes (alimentation, plantes, sécurité, comportement, soins, habitat, jeux, vie en groupe et confiance). Chaque partie reste à huit questions et couvre huit thèmes distincts ; sources conservées uniquement dans le catalogue, lien alimentation maintenu à la fin. Validation du tirage sur 500 parties, sans doublons ni modification des données.

- [x] Ajouter à la fin du quiz un lien vers le site alimentation : `https://leven-anju-yuki.github.io/nourriture-lapin/`, dans un nouvel onglet pour conserver la partie ouverte.

- [x] Réécrire les 24 questions en situations concrètes, avec des choix moins caricaturaux et des explications autonomes. Le document alimentaire sert d'inspiration interne, sans références au guide affichées aux joueurs après chaque réponse.
- [x] Versionner le catalogue pour que les anciennes questions enregistrées dans le navigateur local ne masquent pas la nouvelle édition ; conserver le mélange des questions, des réponses et les récompenses existantes.

## Recette sous le Chef — 22 octobre 2026

- [x] Afficher sous le cuisinier le nom du plat sélectionné et les ingrédients nécessaires, avec stock disponible/quantité demandée ; actualiser la liste à chaque sélection et distinguer les ingrédients manquants. Affichage adapté au téléphone, sans rétablir le bandeau inférieur.
- [x] Révision 134 : placer sa bulle au-dessus de sa tête sur tous les écrans et caler les trois rangées de plats sur les hauteurs réelles des planches du décor, sans débordement des images.

## Placement et cuisine — révision 132

- [x] Apothicaire : meuble décalé vers la gauche, lapine entièrement dans le cadre, visuels ajustés aux tiroirs ; bulle sous les pieds sur PC et au-dessus de la tête sur téléphone.
- [x] Marché mobile : corriger les hauteurs contradictoires qui réduisaient les produits à quelques pixels, agrandir la vendeuse et conserver le décor.
- [x] Plats préparés : choisir une recette directement sur l'étagère ; un plat à zéro ne déclenche aucune remise. Le bouton de préparation lance la collecte et la cuisine, sans grand bandeau inférieur. Test du débit exact et de la protection contre le double clic réussi dans une partie isolée.
- [x] Sauvegarde admin : contrôler les vingt ingrédients à dix, avec copie du fichier avant modification ; aucune autre sauvegarde modifiée.
- [x] Jardin : taille du GIF proportionnelle à la piste, espace de saut réservé et contrôles compacts sur petit écran.

## Visuels fournis — révision 131

- [x] Jardin : utiliser `Zone_jardin/Lapin_blanc_course.gif`, sans miroir ni mélange qui assombrit le pelage blanc.
- [x] Apothicaire : associer les treize photos aux soins par leur fonction ; actualiser aussi infusion, bain et extracteur. Les catalogues déjà enregistrés récupèrent les nouveaux visuels sans changer les stocks.
- [x] Actualiser le cache de l’application pour diffuser ces remplacements à la prochaine mise à jour.

## Conservation des sauvegardes — 21 octobre 2026

- [x] Migration versionnée et non destructive des formats ancien (besoins partagés), intermédiaire et actuel. Copie profonde avant modification ; champs inconnus, noms, collection, compteurs, inventaire, fragments, mini-jeux, techniques supplémentaires et bonus historiques conservés. Champs nouveaux complétés sans remplacer les valeurs existantes. [trello:6ac39d911abc6a7d2a71273e:code:save-migration-118]
- [x] Copie immuable de chaque source ancienne avant migration, originale et dernière copie de secours avant écrasement ; erreur de quota ou d’écriture signalée. Conflit détecté avec une autre fenêtre : refus d’écrasement. Sauvegarde supplémentaire à la mise en arrière-plan et à la fermeture. [trello:6ac39d911abc6a7d2a71273e:code:save-backups-118]
- [x] Sauvegarde illisible, format futur ou catalogue actif absent : pas de remplacement par une nouvelle partie. Écran de récupération, téléchargement du contenu original et restauration explicite de la copie de secours ; adoption bloquée pour protéger la source. Les listes de sauvegardes illisibles ne sont plus converties silencieusement en listes vides. [trello:6ac39d911abc6a7d2a71273e:code:save-recovery-118]
- [x] Déconnexion : copie nommée de la partie créée avant suppression de la reprise automatique ; si elle échoue, déconnexion annulée. Aucun effacement des archives de migration. [trello:6ac39d911abc6a7d2a71273e:code:logout-copy-118]
- [x] Tests isolés : anciens/intermédiaires/actuels, dix cycles de migration, quota, concurrence de fenêtres, original illisible, version future, catalogue absent et sauvegardes nommées. Navigateur téléphone isolé : ancien fichier chargé et trois rechargements sans perte ; fichier illisible conservé puis copie restaurée et trois nouveaux rechargements sans perte. Tests cadeau, affinités et PWA réussis. [trello:6ac39d911abc6a7d2a71273e:code:save-tests-118]
- [x] Vérification explicite des réserves demandée par Florie : nourriture 9, soins sommeil 11, soins propreté 7, carottes ingrédients 21, pommes 13, salade préparée 3 et ancien objet hors catalogue 6 conservés après migration, restauration et trois redémarrages. Bonus de repas et champs supplémentaires préservés dans les tests de migration. Aucun soin ni aliment consommé par le seul chargement. [trello:6ac39d911abc6a7d2a71273e:code:save-food-care-118]
- [ ] Publication et vérification sur téléphone physique après accord ; export JSON externe recommandé. Limite explicite : les copies locales ne survivent pas à l’effacement des données du navigateur, à certains nettoyages système ou à une panne du support ; aucune garantie absolue hors sauvegarde externe. [trello:6ac39d911abc6a7d2a71273e:manuel:save-release-118]

Fichiers : `assets/js/save-safety.js`, `assets/js/save-validation.js`, `assets/js/script.js`, `assets/css/phone.css`, `index.html`, `sw.js`, `tools/test-save-safety.mjs`, `tools/test-landscape-game.mjs`. Aucune sauvegarde utilisateur réelle utilisée dans les essais.

## Icône des notifications et mises à jour Chrome — 21 octobre 2026

- [x] Messages du jeu et annonces de saison illustrés par la nouvelle icône Warrenfall, décorative et bornée à 32 px ; fermeture et durée du bandeau conservées. Aucun envoi de notification système ajouté. [trello:6ac39dbef4faf8125adc099b:code:notification-icon-117]
- [x] Aide d’installation et README : expliquer la mise à jour sans désinstallation (sauvegarder, ouvrir en ligne, fermer application et tous les onglets Warrenfall puis rouvrir), distinguer contenu du jeu et mise à jour des icônes Android. Ne pas effacer les données du joueur. [trello:6ac39db1a134b35f03b17940:code:update-help-117]
- [x] Syntaxe, cache PWA et tests de fermeture/expiration du bandeau réussis. Fichiers : assets/js/script.js, assets/js/installer.js, assets/css/phone.css, index.html, sw.js. Correctif 117 local ; publication non effectuée dans cette intervention.

## Publication autorisée et bandeau de saison — 21 octobre 2026

- [x] Florie autorise explicitement le commit et le push des correctifs 114/115/116. Message de publication en français, descriptif et naturel ; aucun état privé de batterie ajouté au lot.
- [x] Bandeau Halloween et autres événements compact, bouton de fermeture accessible et disparition automatique après sept secondes ; annonce une seule fois par événement/année dans la session, sans réapparition toutes les cinq minutes ou au rechargement. Affiché après chargement et hors fenêtres bloquantes ; décors et disponibilité événementiels conservés. [trello:6ac39dbef4faf8125adc099b:code:season-banner-116]
- [x] Tests : `tools/test-season-banner.mjs`, rappels J−5, affinités/petits légumes, visibilité installation et cache PWA réussis. Le lot regroupe installation mobile, événements prioritaires, petits adversaires, affinités d’équipe et rappels dans le jeu. Notification push jeu fermé non implémentée.

## Rappels des événements — 21 octobre 2026

- [x] Rappel local à partir de J−5 avant le début de la période configurée (date de fête moins fenêtre du Dashboard), avec nom, date de début et jours restants. Halloween, Noël, Pâques mobile et Nouvel An chinois ; passage d’année et changement d’heure pris en compte. [trello:6ac39dbef4faf8125adc099b:code:event-reminder-115]
- [x] Un rappel par événement/année dans ce navigateur, indépendant du lapin sélectionné ; rattrapage à l’ouverture entre J−4 et J−1 si absent à J−5. Enregistrement seulement après affichage, pas de rappel une fois l’événement commencé. Le mode d’aperçu admin n’envoie pas de rappel. Attente de la fin du chargement, de la fermeture des fenêtres et de la sortie du combat. [trello:6ac39dbef4faf8125adc099b:code:event-reminder-dedup-115]
- [x] Tests sans envoi réel : J−6/J−5/J−3/début, quatre événements, année suivante, heure d’hiver, échec d’affichage, persistance et absence de doublon ; cache PWA vérifié. Fichiers : `assets/js/event-reminders.js`, `assets/js/script.js`, `index.html`, `sw.js`, `tools/test-event-reminders.mjs`. [trello:6ac39dbef4faf8125adc099b:code:event-reminder-tests-115]
- [ ] Publier et valider le rappel sur téléphone. Notification système lorsque le jeu est fermé : périmètre à confirmer, infrastructure push non présente ; ne pas promettre un réveil ou un envoi en arrière-plan par un simple minuteur JavaScript. [trello:6ac39dbef4faf8125adc099b:manuel:event-reminder-phone-115]

## Installation mobile et premières aventures — 21 octobre 2026

- [x] Installation 114 : accès mobile séparé des onglets serrés et accessible sur l’écran de rotation ; bouton Installer conservé quand une ancienne installation est seulement mémorisée. Invitation native utilisée si disponible, aide de navigateur et copie du lien sinon ; échec de prompt traité. Une application réellement ouverte en mode autonome ne propose pas une nouvelle installation. [trello:6ac39db1a134b35f03b17940:code:install-114]
- [x] Version distante contrôlée en lecture seule : `installer.js?phone-install-112` / `script.js?rules-106`, différente des correctifs locaux. Florie signale une installation possible en version ordinateur mais pas en affichage mobile. Aucune publication GitHub automatique effectuée. [trello:6ac39db1a134b35f03b17940:code:published-install-114]
- [x] Les lapins des événements actifs remontent dans l’encyclopédie, le choix de collection et la sélection d’équipe, sans modifier l’ordre enregistré ni augmenter les probabilités des œufs. Badge « En ce moment ». [trello:6ac39dbb2c736f2180aee1ec:code:event-order-114]
- [x] Petits adversaires de début : Radis Fripon (40 PV, puissance 5), Navet Bougon (55 PV, puissance 7), Petit Pois Malicieux (70 PV, puissance 9). Victoire : 3 amitié par participant et respectivement 4/4/5 carottes, sans ingrédient ni compteur de boss. Boss existants conservés. Emplacements visuels dans `lapinous-content.json > opponents`, image neutre provisoire ; Florie fournira les images. [trello:6ac39d8793f1039486b67a20:code:starter-enemies-114]
- [x] Affinités : amitiés et rivalités ajoutées au catalogue, identifiants anciens corrigés. Chaque paire donne +5 % ou −5 % de puissance aux deux lapins, cumul limité à ±10 % ; priorité aux rivalités en cas de données contradictoires, protection noMalus d’Azazel respectée. Effets montrés et appliqués dans la préparation et le combat manuel/automatique, sans modifier niveaux ou amitié sauvegardés. [trello:6ac39dbb2c736f2180aee1ec:code:team-affinities-114]
- [x] Carnet et README expliquent les petits légumes et les liens d’équipe ; bandeau événementiel masqué pendant le combat. Export/import Dashboard préserve les petits adversaires. Cache PWA actualisé. [trello:6ac39daf6e132da85a61925d:code:guide-adventure-114]
- [ ] Publier puis valider sur téléphone physique : installation en affichage mobile, accès portrait, priorité des événements et lisibilité/équilibre des nouvelles équipes. Les tests navigateur et l’invitation simulée ne prouvent pas l’installation Android réelle. [trello:6ac39db1a134b35f03b17940:manuel:phone-install-114]
- [x] Vérifications 114 réussies : règles/affinités et récompenses sans doublon, visibilité de l’installation et cache PWA ; Chrome isolé 568×280, accès Installer portrait 390×844 et PC 1920×1080. Victoire contre le radis : +4 carottes, pas de butin ni compteur boss. Inventaire Cloudinary en dry-run uniquement : 326 sélectionnées, zéro référence manquante, aucun transfert.
- [x] Trello réel relu après mise à jour : quatre descriptions actualisées (Accessibilité, Relations, Préparation du combat, Guide). Relations déplacée vers « À valider en jeu » avec commentaire et preuves de fichiers ; aucune carte créée, 73 cartes conservées, aucun passage en Réalisé.

Fichiers explicites : `assets/js/installer.js`, `assets/js/team-rules.js`, `assets/js/species-data.js`, `assets/js/script.js`, `assets/js/dashboard.js`, `assets/js/game-guide.js`, `assets/css/phone.css`, `lapinous-content.json`, `assets/icons/vegetable-placeholder.svg`, `index.html`, `sw.js`, `tools/test-team-rules.mjs`, `tools/test-install-visibility.mjs`, `tools/test-landscape-game.mjs`, `tools/test-pwa.mjs`.

## Synchronisation Trello manuelle — 21 octobre 2026

- [x] Tableau Warrenfall réel actualisé à la demande de Florie : dix descriptions mises à jour depuis ce suivi (repères/automatisations, performance, guide, accessibilité, placement, boutique/apothicaire, économie, Lapidoku, jeux adaptés et cuisine/Marché).
- [x] Guide de démarrage et nouvelles grilles Lapidoku déplacés vers « À valider en jeu » ; Performance et nouveaux consommables/équilibre des prix vers « En cours ». Commentaire explicatif ajouté sur chacune des quatre cartes déplacées, avec fichiers précis et validations restantes.
- [x] Relecture distante : dix descriptions confirmées ; 73 cartes avant/après, aucune création. Cartes Réalisé, Bloqué et Idées à sélectionner conservées sans changement de description, de liste ou de validation. Aucun passage automatique en Réalisé. Les 30 validations humaines restent respectées.
- [x] Résultats S0/S4 consignés comme échecs de réveil autonome ; problème non résolu. Corbeille : six suppressions confirmées, quatre échéances conservées au 26/10, chef.svg bloqué. Aucun envoi Discord, lancement Cloudinary ou changement Windows pendant cette synchronisation Trello ; point de reprise automatique Git conservé.

## Corbeille Cloudinary — correction du 21 octobre 2026

- [x] Politique humaine confirmée : suppression automatique après sept jours sans nouvelle demande, sous réserve des sauvegardes exactes et des contrôles techniques. Les dates ne sont ni réinitialisées ni prolongées. Le traitement reste exécuté par la chaîne quotidienne/rattrapée : une échéance passée est traitée à sa prochaine exécution, pas nécessairement à la minute exacte si le PC dort.
- [x] Corriger les six HTTP 404 DELETE : utiliser la collection Admin API avec `public_ids[]` et vérifier `deleted[id]`, au lieu de la route de lecture individuelle.
- [x] Six ressources expirées supprimées avec confirmation Cloudinary ; six sauvegardes permanentes revérifiées par SHA-256. Quatre ressources restent jusqu’au 26 octobre avec dates inchangées ; chef.svg reste bloqué faute de sauvegarde exacte.
- [x] Distinguer le succès de synchronisation de l’échec de corbeille dans les prochains rapports. Aucun envoi Discord ni modification Trello pendant cette intervention. Preuves : `.cloudinary-local/corbeille-fix-20261021/verification.json`.
- [x] Test S4 réel du 21 octobre : batterie 56 %, hibernation effective confirmée par Kernel-Power 42 (TargetState/EffectiveState 5) à 10:00:23. Réveil prévu à 10:04:50 non exécuté (aucun horodatage, résultat 0x41303 : tâche jamais exécutée). Reprise à 10:20:51, motif Power Button ; confirmation humaine : appui sur le bouton pour rallumer le PC vers 10 h 21. Retour automatique S4 non testé puisque la tâche n’a pas démarré. Tâche temporaire supprimée, trois tâches de production strictement inchangées. Preuves : `.cloudinary-local/wake-test/s4-20261021/`. Aucun réveil autonome démontré ; l’utilisateur confirme avoir ouvert lui-même le PC lors des essais précédents.

- [x] Correspondances des fichiers renseignees pour les cartes existantes qui ont du code.
- [x] Reperes `[trello:ID]` ajoutes aux taches ci-dessous.
- [ ] Validation humaine des resultats en jeu : une case technique cochee ne prouve pas le rendu visuel.

Les cases principales des cartes restent ouvertes tant que leur validation ou leur travail est incomplet. L’agent peut proposer En cours ou A valider en jeu ; la liste Realise reste sous validation humaine. Pas de nouvelle carte creee ici.


## Validations humaines reprises de l’export Trello

Export fourni par l’utilisateur : `docs/exports/5VmsAFi7 - clikergame.json`, relu le 21 octobre 2026. Les 30 cartes placées par l’utilisateur dans Réalisé sont reconnues comme validations humaines, dont 28 également marquées terminées (dueComplete). Les cases principales correspondantes étaient déjà cochées ; le résumé ancien ne recensait que neuf cartes.

- Validation humaine cochée : Équipes favorites — renvoi à la case principale [Carte](https://trello.com/c/6ac39e147db15f1edab9c326)
- Validation humaine cochée : faire une modal qui souvre avec un bouton image livre pour afficher les regles du jeu — renvoi à la case principale [Carte](https://trello.com/c/6661a8eefa746159ea2700da)
- Validation humaine cochée : faire le clicker pour lui donner a manger le brosser — renvoi à la case principale [Carte](https://trello.com/c/6661a4b7b41cd821c331d689)
- Validation humaine cochée : Barres de besoins et niveau d’amitié — renvoi à la case principale [Carte](https://trello.com/c/6661a5ec1e0c59351bd18a52)
- Validation humaine cochée : trouver un gif de lapin heureux — renvoi à la case principale [Carte](https://trello.com/c/6661a91283b1bf3c205e457c)
- Validation humaine cochée : Retour au Salon et informations du lapin — renvoi à la case principale [Carte](https://trello.com/c/6669758ceb6d2b877ef431fa)
- Validation humaine cochée : trouver les images — renvoi à la case principale [Carte](https://trello.com/c/6661b309ac71b719ebc63fd7)
- Validation humaine cochée : faire une zone soin alimentation sommeil et jeu avec des fond différent — renvoi à la case principale [Carte](https://trello.com/c/6661a6149952d95e5c048f9a)
- Validation humaine cochée : thème sur les lapins — renvoi à la case principale [Carte](https://trello.com/c/6661a423f3b0f23f486d3590)
- Validation humaine cochée : faire un salon avec des bouton de base  pour les diffèrent lieu et une fleche pour revenir en arriere — renvoi à la case principale [Carte](https://trello.com/c/6661b4124754141925b73499)
- Validation humaine cochée : Adoption, traits, collection et encyclopédie — renvoi à la case principale [Carte](https://trello.com/c/6ac39e3c28d335cd92c8cc95)
- Validation humaine cochée : Progression indépendante par lapin — renvoi à la case principale [Carte](https://trello.com/c/6ac39e3f09478ebeda38c92d)
- Validation humaine cochée : Combat tactique — équipe, mode manuel et automatique — renvoi à la case principale [Carte](https://trello.com/c/6ac39e4258234f0f6df5def5)
- Validation humaine cochée : Ultimes et barres de charge — lapins et boss — renvoi à la case principale [Carte](https://trello.com/c/6ac39e452732a48b7581df6e)
- Validation humaine cochée : Listes de 1 à 6 attaques selon la rareté — renvoi à la case principale [Carte](https://trello.com/c/6ac39e5cff0d2d466b27ecbb)
- Validation humaine cochée : Fragments — amélioration de la technique choisie — renvoi à la case principale [Carte](https://trello.com/c/6ac39e5fd921b05e95245ff0)
- Validation humaine cochée : Œufs illustrés — ouverture individuelle et par 10 — renvoi à la case principale [Carte](https://trello.com/c/6ac39e61cbe7415819b24df8)
- Validation humaine cochée : Décors de saisons jour/nuit et événements prioritaires — renvoi à la case principale [Carte](https://trello.com/c/6ac39efb4988b40cec255170)
- Validation humaine cochée : Admin local — tests rapides et Dashboard — renvoi à la case principale [Carte](https://trello.com/c/6ac39efeb8e60614e640ad49)
- Validation humaine cochée : Dashboard — graphiques de rareté harmonisés — renvoi à la case principale [Carte](https://trello.com/c/6ac39f0129a42ce3c535a196)
- Validation humaine cochée : Sauvegardes nommées, datées et remplacement confirmé — renvoi à la case principale [Carte](https://trello.com/c/6ac39f0465d01dcee2c8411d)
- Validation humaine cochée : Mini-jeux — Memory 30 niveaux et puzzles cousus — renvoi à la case principale [Carte](https://trello.com/c/6ac39f1ffd16599635e62ae9)
- Validation humaine cochée : Défis quotidiens, succès et récompenses — renvoi à la case principale [Carte](https://trello.com/c/6ac39f233ae89c6d7a24fb0c)
- Validation humaine cochée : Audio — soins courts, volumes et défaite — renvoi à la case principale [Carte](https://trello.com/c/6ac39f2681968bcd0d9b086d)
- Validation humaine cochée : Audio original livré — ambiance et sommeil — renvoi à la case principale [Carte](https://trello.com/c/6ac39f295fcf0100cf51e1cd)
- Validation humaine cochée : Notifications et combat lisible — corrections livrées — renvoi à la case principale [Carte](https://trello.com/c/6ac39f2b43bb87374c9f2e22)
- Validation humaine cochée : Salon — compagnons ensemble et placement corrigé — renvoi à la case principale [Carte](https://trello.com/c/6ac39f2fa02c69b499e17ea8)
- Validation humaine cochée : README et arborescence — actualisés le 08-10-2026 — renvoi à la case principale [Carte](https://trello.com/c/6ac39d96335bf1dad3b0d2f2)
- Validation humaine cochée : Magasin et inventaire — code livré — renvoi à la case principale [Carte](https://trello.com/c/6ac75d3f821f8ecfbfefd1b3)
- Validation humaine cochée : Accompagnateurs et lapins — médias centralisés — renvoi à la case principale [Carte](https://trello.com/c/6ac75d402925f959a3e9afbc)

Les cartes « Retour au Salon et informations du lapin » et « trouver les images » sont dans Réalisé sans dueComplete : leur placement humain est respecté. La checklist « niveau » conserve ses trois éléments non cochés ; aucune sous-tâche n’est validée par déduction. Les correctifs et régressions signalés séparément restent ouverts. Aucun déplacement distant, aucune création de carte, aucun changement des automatismes ni du point de reprise Git.

Empreinte SHA-256 de l’export : `974CE8F34592602E367737A06750AFD6585C49F90F9B29BF1310320BBAEC606C`. Le tableau porte encore le nom « clikergame » dans ce fichier ; cet export ne permet pas de confirmer son nom actuel en ligne.

## Correctifs téléphone et installation — 15 octobre 2026

Les précédents tests avec images de contrôle vérifiaient les débordements des panneaux ; ils ne validaient pas le placement des personnages ni la lisibilité. Les captures téléphone ont révélé ces régressions.

- [x] Manifeste installable, orientation paysage, icônes locales et bouton Installer dans l'accueil et les sauvegardes. [trello:6ac39db1a134b35f03b17940:code:installation-pwa]
- [x] Écran de rotation en portrait tactile ; demande de plein écran et verrouillage paysage lorsque le navigateur l'autorise. [trello:6ac39d846f4f8d11b7da6ab0:code:orientation-paysage]
- [x] Scènes du magasin dimensionnées dans la hauteur disponible ; caissière recalée sur le décor, meuble et accompagnatrice visibles en petite hauteur. [trello:6ac75d423df6f3af4d7dffa3:code:paysage-scenes]
- [x] Cache hors connexion limité aux fichiers publics du jeu et à 120 images consultées ; caches des autres applications préservés. [trello:6ac39db1a134b35f03b17940:code:cache-pwa]
- [x] Contrôles automatisés : 72 parcours sans erreur JavaScript ni débordement horizontal des panneaux ; captures avec les vrais médias sur trois formats paysage (844×390, 844×280, 740×320), rotation portrait et rechargement hors connexion vérifiés dans Chrome. Ces contrôles ne remplacent pas le test sur appareil réel. [trello:6ac39d846f4f8d11b7da6ab0:code:tests-paysage]
- [ ] Vérifier sur téléphone Android réel : rotation, lancement depuis l'icône installée, navigation, achats tactiles, animations, fermeture et réouverture. [trello:6ac75d423df6f3af4d7dffa3:manuel:telephone-paysage]
- [ ] Vérifier Safari/iOS : installation via Partager, rotation manuelle et sauvegardes conservées après relancement. [trello:6ac39db1a134b35f03b17940:manuel:installation-ios]
- [ ] Revalider tous les mini-jeux et le combat en paysage sur téléphone ; les captures des scènes ne suffisent pas. [trello:6ac75fbda79c4c777508987e:manuel:jeux-paysage]

L'installation sera disponible sur le site après publication de ces fichiers en HTTPS. Aucun APK n'est produit. Le bilan suit la synchronisation de 20 h sans horaire indépendant ; la chaîne corrigée a passé le test réel autorisé du 15 octobre.


## Reprise mobile après captures du 15 octobre

Les précédents contrôles de débordement et les captures avec un panier vide ne suffisaient pas. Les nouveaux contrôles portent sur les vrais médias, les cartes Memory retournées, le panier rempli, les transitions de la caissière et le combat.

- [x] Œufs déplacés dans une fenêtre dédiée sur téléphone, accessible par le bouton Œufs de la navigation ; mêmes fonctions d’achat et d’ouverture, sans duplication. Lapin principal dégagé et favoris répartis au sol. [trello:6ac39d846f4f8d11b7da6ab0:code:salon-modal-oeufs]
- [x] Bouton Installer accessible pendant la partie ; aide d’installation conservée lorsque le navigateur ne propose pas l’installation native. [trello:6ac39db1a134b35f03b17940:code:installation-accessible]
- [x] Lapin de cuisine séparé des actions ; Chef au-dessus d’un panneau de recettes distinct du décor ; bulles au-dessus des accompagnateurs. [trello:6ac75d423df6f3af4d7dffa3:code:sols-bulles-mobile]
- [x] Panier rempli : objets sur le comptoir, panneaux d’options fermés au départ et ouverture d’un seul à la fois. [trello:6ac75d423df6f3af4d7dffa3:code:panier-options-mobile]
- [x] Plateau puzzle de taille positive en petite hauteur, agrandissement déplaçable pour les nombreuses pièces, coupelle latérale défilante et cartes Memory à proportions fixes avec portraits visibles. [trello:6ac75fbda79c4c777508987e:code:puzzle-memory-mobile]
- [x] Combat : grille d’adversaires lisible, préparation compacte et détails du terrain dépliables ; zones de jeu dégagées des boutons flottants de la maison. [trello:6ac39d8793f1039486b67a20:code:combat-mobile]
- [ ] Refaire les essais sur le Z Flip et un petit téléphone : achats/ouverture des œufs, trois favoris, recettes, déplacements animés, puzzle terminé, Memory complet et combat jusqu’à son résultat. [trello:6ac75fbda79c4c777508987e:manuel:telephone-81]
- [ ] Vérifier le site publié après actualisation : ces changements sont locaux tant qu’ils ne sont pas publiés. [trello:6ac39d846f4f8d11b7da6ab0:manuel:publication-mobile-81]

Fichiers : `assets/css/phone.css`, `assets/js/mobile-ui.js`, `assets/js/shop.js`, `assets/js/installer.js`, `index.html`, `tools/test-landscape-game.mjs`. Correspondances Trello mises à jour localement ; aucune carte déplacée et aucun message envoyé par ce travail.

Contrôles locaux réussis avec médias réels : 844×390, 740×320 et 568×280 ; panier à trois articles, Memory retourné, préparation et début du combat, portrait et rechargement hors connexion. Dernier contrôle 568×280 : trois favoris et puzzle agrandi. La partie complète sur appareil réel reste à vérifier.

## Activation Trello automatique — simulation du 15 octobre

- [x] Vérifier 71 correspondances sur le tableau réel en GET seulement ; simulation : aucun déplacement proposé, aucune erreur Trello. Les cartes déjà dans la liste attendue et les listes protégées restent inchangées. [trello:6ac39f30bfe4848ec3eca940:code:simulation-trello-auto]
- [x] Journal durable des transitions et commentaire identifié : reprise après échec réseau, contrôle de la liste juste avant déplacement, aucun doublon de commentaire au prochain bilan. [trello:6ac39f30bfe4848ec3eca940:code:reprise-trello-auto]
- [x] Rapport Discord prévu : déplacements et raisons, cartes ignorées détaillées dans la pièce jointe, erreurs ; point de reprise Git seulement après traitement réussi. Tests isolés : 30 réussis, sans notification réelle. [trello:6ac39f30bfe4848ec3eca940:code:tests-trello-auto]
- [x] Activation validée par l’utilisateur après simulation le 15 octobre : `tools/agent_lapinous/trello_automatisation.json` contient `actif: true`. Les prochains bilans réels de la chaîne de 20 h peuvent appliquer les transitions Trello autorisées. Aucun lancement immédiat, aucun changement Windows ni Cloudinary. [trello:6ac39f30bfe4848ec3eca940:manuel:activation-trello-auto]

La simulation manuelle complète retourne 1 uniquement car le rapport Cloudinary de ce soir à 20 h n’existe pas encore ; aucun appel de synchronisation n’est lancé. Aucune création de carte autorisée ; Réalisé, Bloqué et Idées à sélectionner protégés. À valider en jeu n’est pas rétrogradé automatiquement. Une case technique seule ne clôture pas une carte.

## Échelle des lapins sur grand écran

- [x] Retirer les plafonds fixes trop petits du lapin actif et des favoris sur PC : leur taille suit maintenant le décor via la hauteur disponible. Les favoris ont une taille proche du lapin actif, avec un léger décalage de profondeur. [trello:6ac39d846f4f8d11b7da6ab0:code:echelle-terrier-pc]
- [x] Séparer les commandes de cuisine du lapin et stabiliser ses pieds au repos ; mêmes proportions pour les pièces de soin. Règles limitées aux grands écrans avec pointeur précis, sans remplacer les règles téléphone. [trello:6ac39d846f4f8d11b7da6ab0:code:sol-terrier-pc]
- [ ] Vérifier à l’œil les proportions avec les meubles sur son écran et avec ses favoris, y compris les lapins événementiels et les GIF de soin. [trello:6ac39d846f4f8d11b7da6ab0:manuel:echelle-terrier-pc]

Contrôles réussis dans Chrome avec les vrais médias : salon avec trois favoris, cuisine, chambre et bain en 1920×1080, 2560×1440 et 3440×1440 ; aucune erreur JavaScript ni débordement détecté. Capture Full HD contrôlée visuellement ; vérifications PWA réussies.

Fichiers : `assets/css/desktop-scene.css`, `index.html`, `tools/test-landscape-game.mjs` (option `--desktop --family`). Correspondance Trello explicite conservée ; aucune carte déplacée par ce correctif. Les fichiers restent locaux jusqu’à publication.

## Succès téléphone et accès à l’installation

- [x] Succès en lignes compactes sur téléphone : titre, objectif, progression et bouton de récompense côte à côte ; en-tête et onglets réduits, liste défilante. [trello:6ac39f233ae89c6d7a24fb0c:code:succes-mobile-83]
- [x] Défis quotidiens et paliers propres au Memory, aux puzzles cousus et au quiz ; premier lapin adopté récompensé. Anciens identifiants et gains conservés, pas de double récompense. Les compteurs Memory et quiz déjà connus alimentent les paliers permanents ; ils ne valident pas les défis du jour rétroactivement. Les anciens puzzles ne sont pas déduits du compteur historique mélangé aux autres jeux. [trello:6ac39f233ae89c6d7a24fb0c:code:objectifs-actuels-83]
- [x] Bouton Installer dans la navigation téléphone ; invitation native si disponible, aide Chrome/Safari sinon ; indication Installé si l’application est déjà installée. Versions des ressources renouvelées. [trello:6ac39db1a134b35f03b17940:code:installer-navigation-83]
- [ ] Vérifier sur téléphone réel après publication : plusieurs succès visibles, défilement, récompenses, bouton Installer et installation depuis Chrome/Safari. [trello:6ac39f233ae89c6d7a24fb0c:manuel:succes-installation-83]

Tests de logique des succès et du cache PWA réussis. Dernier parcours visuel 568×280 réussi : onglets des succès, bouton Installer et déclenchement simulé de l’invitation ; capture 844×390 vérifiée avec plusieurs lignes visibles. Un parcours élargi de rechargement hors connexion a bloqué après le premier format : il n’est pas déclaré entièrement validé par ce correctif. Les tests d’installation utilisent une invite simulée et n’installent pas réellement l’application. Fichiers : `assets/js/achievements.js`, `assets/js/script.js`, `assets/js/installer.js`, `assets/css/phone.css`, `index.html`, `tools/test-achievements.mjs`, `tools/test-landscape-game.mjs`. Correspondances Trello locales mises à jour ; aucune carte déplacée. Modifications locales à publier.

## Lapidoku, couture et installation — 16 octobre 2026

- [x] Refaire le Lapidoku en vraie grille carrée avec blocs encadrés et chiffres fixes ; pavé numérique tactile, saisie clavier, effacement et répétitions signalées. [trello:6ac39e11e324891dfc4c501a:code:grille-sudoku-84]
- [x] Ajouter 12 niveaux à solution unique : découverte 4×4, intermédiaire 6×6, classique et défis 9×9. Déverrouillage sauvegardé par lapin, ancien nombre de victoires conservé, récompense une seule fois par grille en cours. [trello:6ac39e11e324891dfc4c501a:code:niveaux-sudoku-84]
- [x] Sur téléphone, garder la couturière visible dans son panneau pendant la couture au lieu de masquer son image pour un déplacement hors du plateau ; agrandir son panneau et laisser le GIF de couture jouer trois secondes. Trajet PC conservé. [trello:6ac39db7ff0d2d466b26fe7b:code:couture-mobile-84]
- [x] Garder l’accès Installer dans la navigation même quand le navigateur annonce un pointeur différent de celui d’un téléphone ; label Installé si l’application est déjà installée, aide si l’invite native manque. Ressources versionnées pour publication. [trello:6ac39db1a134b35f03b17940:code:installation-visible-84]
- [ ] Vérifier sur téléphone réel après publication : bouton Installer, GIF de couture avec plusieurs pièces voisines, lisibilité et saisie des trois tailles de Sudoku, reprise des niveaux après fermeture. [trello:6ac39e11e324891dfc4c501a:manuel:telephone-sudoku-84]

Tests de logique : les 12 grilles ont une solution unique, chiffres fixes et conflits vérifiés ; anciens succès préservés. Dernier parcours Chrome isolé 568×280 réussi : niveaux, victoire sans double comptage, déverrouillage jusqu’au 9×9 et couture ; capture du GIF « Je couds ces pièces ! » vérifiée. Captures PC contrôlées jusqu’au format 3440×1440. Cache PWA vérifié avec les nouveaux fichiers. Fichiers principaux : `assets/js/lapidoku.js`, `assets/css/lapidoku.css`, `assets/js/script.js`, `assets/js/installer.js`, `index.html`, `tools/test-lapidoku.mjs`. Aucune publication ni modification distante Trello effectuée.

## Comptoirs, installation et lit — 16 octobre 2026

- [x] Cadre identique pour les rayons du magasin, l’apothicaire et le garde-manger : dimensions selon la fenêtre, contenu interne adapté sans réduire la modale. [trello:6ac75d423df6f3af4d7dffa3:code:cadre-magasin-85]
- [x] Caissière agrandie sur PC ; table des achats avec plateau en bois, tranche et pieds, séparée de la caissière et objets posés sur le dessus. Boucle ResizeObserver des bulles corrigée. [trello:6ac75d423df6f3af4d7dffa3:code:table-caissiere-85]
- [x] Bouton de nourriture agrandi et lapin de chambre placé sur le matelas, avec règles séparées PC et téléphone. [trello:6ac39d846f4f8d11b7da6ab0:code:pomme-lit-85]
- [x] Un seul accès Installer pendant la partie ; suppression du bouton du haut. Après confirmation appinstalled ou lancement en application installée, tous les accès sont masqués et l’état est mémorisé localement. [trello:6ac39db1a134b35f03b17940:code:installation-unique-85]
- [ ] Contrôler le lit avec les différents lapins et GIF, la table avec plusieurs articles, les trajets de caissière, les rayons et le panier sur PC et téléphone réel. [trello:6ac75d423df6f3af4d7dffa3:manuel:comptoir-lit-85]
- [ ] Vérifier l’installation réelle Chrome/Safari, puis la disparition des propositions après lancement de l’application installée. Les essais automatisés utilisent un événement simulé, sans installer réellement l’application. [trello:6ac39db1a134b35f03b17940:manuel:installation-unique-85]

Contrôles réussis dans Chrome isolé en 1920×1080 et 568×280 : dimensions communes des cinq scènes, table avec un article, suppression du doublon Installer, confirmation simulée d’installation puis rechargement sans nouvelle proposition. Syntaxe JavaScript et cache PWA vérifiés. Captures du lit et de la table contrôlées visuellement.

Fichiers : `assets/css/shop-polish.css`, `assets/js/shop.js`, `assets/js/installer.js`, `index.html`, `tools/test-landscape-game.mjs`. Correspondances Trello locales actualisées ; aucune carte déplacée ni publication effectuée.

## Progression et victoire Sudoku — 16 octobre 2026

- [x] Niveaux 9×9 : pourcentage cible de chiffres préremplis abaissé à environ 65 %, 60 %, 55 %, 50 %, 45 % puis 40 % ; pourcentage réel affiché en partie. Tests : nombre d’indices strictement décroissant et solution unique pour chaque niveau. [trello:6ac39e11e324891dfc4c501a:code:indices-sudoku-86]
- [x] Victoire détectée dès la dernière bonne saisie, sans cliquer Vérifier : bandeau de réussite visible, récompense, sauvegarde et niveau suivant. Le verrou de fin empêche de compter la même grille deux fois ; le bouton Vérifier reste disponible pour une grille incomplète ou incorrecte. [trello:6ac39e11e324891dfc4c501a:code:victoire-sudoku-86]
- [ ] Vérifier en jeu après publication : dernière saisie au tactile et au clavier, bandeau de victoire et passage au niveau suivant, puis reprise de la progression. [trello:6ac39e11e324891dfc4c501a:manuel:victoire-sudoku-86]

Fichiers : `assets/js/lapidoku.js`, `assets/js/script.js`, `assets/css/lapidoku.css`, `index.html`, `tools/test-lapidoku.mjs`, `tools/test-landscape-game.mjs`. Liaisons Trello existantes conservées ; aucun déplacement distant et aucune publication.

## Limite d’erreurs Sudoku — 16 octobre 2026

- [x] Limite commune de 3 erreurs, réglable via `LapinousSudoku.mistakeLimit` dans `assets/js/lapidoku.js`. Compteur affiché ; chiffre différent de la solution compté et signalé en rouge. Effacement gratuit et même valeur répétée sans modification non recomptée. [trello:6ac39e11e324891dfc4c501a:code:limite-erreurs-87]
- [x] À la troisième erreur : grille perdue et bloquée, bandeau de défaite, bouton Recommencer ce niveau. Aucune récompense ni déverrouillage après défaite ; recommencer remet les chiffres et le compteur à zéro. Anciennes victoires conservées. [trello:6ac39e11e324891dfc4c501a:code:defaite-sudoku-87]
- [ ] Vérifier en jeu après publication : erreurs au tactile et au clavier, perte à 3 erreurs, compteur à zéro après redémarrage et victoire ensuite. [trello:6ac39e11e324891dfc4c501a:manuel:erreurs-sudoku-87]

Tests de logique : solution unique, seuil d’erreurs, verrouillage, bonnes saisies, effacement et redémarrage. Fichiers : `assets/js/lapidoku.js`, `assets/js/script.js`, `assets/css/lapidoku.css`, `index.html`, `tools/test-lapidoku.mjs`, `tools/test-landscape-game.mjs`. Correspondances Trello existantes conservées. La mission de renommage jointe n’est pas exécutée dans cette correction Sudoku. Aucune modification distante ni publication.

## Identité Warrenfall — 16 octobre 2026

- [x] Nom officiel « Warrenfall : Les Chroniques de Garenne » à l’accueil, dans le titre et le manifest PWA ; nom court Warrenfall pour l’interface, le Dashboard, les messages et documents courants. [trello:6ac39f30bfe4848ec3eca940:code:identite-warrenfall-88]
- [x] Futurs rapports, alertes batterie et messages du bot libellés Warrenfall ; logique Python inchangée. Anciens rapports, PDF et journaux conservés. [trello:6ac39f30bfe4848ec3eca940:code:rapports-warrenfall-88]
- [x] GitHub contrôlé : dépôt déjà renommé en `Leven-Anju-Yuki/warrenfall`, avant cette intervention. Remote origin corrigé vers l’URL officielle et branche main accessible. GitHub Pages indique `https://leven-anju-yuki.github.io/warrenfall/` ; métadonnées actualisées. Aucun push effectué. [trello:6ac39f30bfe4848ec3eca940:code:github-warrenfall-88]
- [x] Conserver les clés lapinous, catalogues JSON, API JavaScript, chemins Cloudinary, sauvegardes, dossiers physiques et noms des tâches Windows. Seuls les noms visibles changent ; aucun appel réel Cloudinary, Trello ou Discord pour tester. [trello:6ac39f30bfe4848ec3eca940:code:compatibilite-warrenfall-88]
- [x] Tests de compatibilité et identité : 30 tests Python, chaîne et installateur simulés, PWA, exports, images, Sudoku, succès, ancienne sauvegarde et parcours quiz sur téléphone. Ancien test quiz archivé expiré ; parcours équivalent actuel réussi. [trello:6ac39f30bfe4848ec3eca940:code:tests-warrenfall-88]
- [ ] Publier les changements puis contrôler le nom de l’application installée, les aperçus sociaux et les futures alertes automatisées. Les caches d’aperçu et les noms des installations existantes peuvent nécessiter une actualisation par leur plateforme. [trello:6ac39f30bfe4848ec3eca940:manuel:publication-warrenfall-88]

Inventaire et compte rendu détaillé : `docs/RENOMMAGE_WARRENFALL.md`. Les noms de fichiers historiques restent volontairement compatibles ; les documents HTML/Markdown actuels portent le nouveau nom. Les PDF historiques ne sont pas réécrits.

## Travaux recents : code livre et points a verifier

- [x] Cloudinary : chemins locaux resolus par le manifeste, transfert des images utilisees et sauvegarde permanente des originaux.
- [x] Synchronisation : absence de nouvelles images sans transfert ; conservation des dossiers et remplacement des originaux homonymes dans la sauvegarde.
- [x] Exports Dashboard : quatre catalogues dans le projet, autorisations, dossier memorise, copie avant remplacement et retention des copies de 7 jours au prochain export.
- [x] Sauvegardes des parties : noms dates uniques, import controle, dossier memorise et actions Charger / Ecraser / Supprimer avec confirmations.
- [x] Cuisine : frigo cliquable, ingredients et plats separes, consommation interdite a barre pleine, recettes centralisees dans lapinous-shop.json.
- [x] Chef : recuperation des ingredients, decoupe pour les salades, wok pour les autres plats et depot sur l’etagere des plats prepares.
- [x] Magasin : fonds par rayon, quatre evolutions sur l’etabli, paliers d’amitie de 5 et ameliorations payantes croissantes.
- [x] Fragments : paiement direct, remboursement de la seule competence choisie, GIFs de marche et assemblage raccordes.
- [x] Dashboard : cartes retournables, recherche, accompagnateurs en accordeons, choix d’images et securite en dernier.
- [x] Salon : compagnon actif et favoris independants selectionnes par etoiles dans l’encyclopedie.
- [x] Mini-jeux : placard illustre et quiz des lapins issu du document alimentation, questions supplementaires et editeur Dashboard.
- [x] Visibilite : magasin, Marche, evolutions, fragments, apothicaire et cuisine publics ; Carottes reserve a l’admin local.
- [ ] Verifier les trajets complets, tailles, sens de marche et poses finales de la caissiere, du forgeron, du specialiste des fragments et de l’apothicaire.
- [ ] Verifier les etageres, objets sur les tables et meubles au parquet sur ordinateur, mobile, petite hauteur et zoom.
- [ ] Tester les exports avec permission refusee, reconnexion, ancien dossier, nouvelle sauvegarde, chargement, ecrasement et suppression.
- [ ] Verifier stocks, achats, recettes, favoris, fragments et noms des lapins apres export/import d’une ancienne et d’une nouvelle partie.
- [ ] Equilibrer les prix actuels, la nourriture de base, les ingredients et les plats ; revoir attaques, defenses et soins avant les bonus speciaux.
- [ ] Verifier le resultat Cloudinary de 20 h et le bilan immédiat après synchronisation, sans doublon de tache Windows ni purge des images sauvegardees.
- [ ] Verifier les mises a jour de cartes Trello en simulation avant application ; ne pas valider automatiquement Realise.
- [ ] Valider le quiz sur mobile, les sources des reponses et la lisibilite des boites des mini-jeux.

## Priorites et travaux ouverts

- [ ] Améliorations de soin — ancienne piste à réévaluer [trello:6661a537b3df7e377ba31643] - [Carte](https://trello.com/c/6661a537b3df7e377ba31643)
  Fichiers : `assets/js/shop.js`, `assets/css/shop.css`, `lapinous-shop.json`
- [ ] P3 — Techniques uniques [trello:6ac39dc1946e5c8a5488c49b] - [Carte](https://trello.com/c/6ac39dc1946e5c8a5488c49b)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] P3 — Nouveaux consommables et équilibre des prix [trello:6ac39dc482f20ad66d405a8b] - [Carte](https://trello.com/c/6ac39dc482f20ad66d405a8b)
  Fichiers : `assets/js/shop.js`, `assets/css/shop.css`, `lapinous-shop.json`
- [ ] P3 — Décorations plaçables [trello:6ac39e052e962c5a09b17704] - [Carte](https://trello.com/c/6ac39e052e962c5a09b17704)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] P3 — Branches d’amélioration [trello:6ac39e08cece9041c78cab09] - [Carte](https://trello.com/c/6ac39e08cece9041c78cab09)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] P3 — Records supplémentaires [trello:6ac39e0b9caa6864a646e480] - [Carte](https://trello.com/c/6ac39e0b9caa6864a646e480)
  Fichiers : `assets/js/achievements.js`
- [ ] P3 — Mode pixel art [trello:6ac39e0ec39e56083669ea25] - [Carte](https://trello.com/c/6ac39e0ec39e56083669ea25)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] P3 — Nouvelles grilles de Lapidoku [trello:6ac39e11e324891dfc4c501a] - [Carte](https://trello.com/c/6ac39e11e324891dfc4c501a)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] Publication — juridique, droits et paiement [trello:6ac75d44734881469f896152] - [Carte](https://trello.com/c/6ac75d44734881469f896152)
  Fichiers : `Lapinous_documents_juridiques/`, `docs/INSTALLATION_ET_SECURITE.md`, `INSTALLATION_ET_SECURITE.md`
- [ ] P1 — Progression et déblocage des équipements [trello:6661a5d73e3f5fce205eae72] - [Carte](https://trello.com/c/6661a5d73e3f5fce205eae72)
  Fichiers : `assets/js/shop.js`, `assets/css/shop.css`, `lapinous-shop.json`, `assets/js/pantry.js`, `assets/js/script.js`
- [ ] P1 — Placement des lapins et commandes [trello:6ac39d846f4f8d11b7da6ab0] - [Carte](https://trello.com/c/6ac39d846f4f8d11b7da6ab0)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`
- [ ] P1 — Préparation du combat [trello:6ac39d8793f1039486b67a20] - [Carte](https://trello.com/c/6ac39d8793f1039486b67a20)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`
- [ ] P1 — Sauvegardes [trello:6ac39d911abc6a7d2a71273e] - [Carte](https://trello.com/c/6ac39d911abc6a7d2a71273e)
  Fichiers : `assets/js/script.js`, `assets/js/save-validation.js`, `assets/js/local-files.js`, `index.html`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`
- [ ] P1 — Sons [trello:6ac39d93be4e45379ca8247f] - [Carte](https://trello.com/c/6ac39d93be4e45379ca8247f)
  Fichiers : `assets/js/script.js`, `assets/audio/`
- [ ] P2 — Notifications [trello:6ac39dbef4faf8125adc099b] - [Carte](https://trello.com/c/6ac39dbef4faf8125adc099b)
  Fichiers : `assets/js/script.js`
- [x] Équipes favorites [trello:6ac39e147db15f1edab9c326] - [Carte](https://trello.com/c/6ac39e147db15f1edab9c326)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] P1 — Équilibrage des boss [trello:6ac39d8a40c2a66ada563abc] - [Carte](https://trello.com/c/6ac39d8a40c2a66ada563abc)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [ ] P1 — Indicateur de difficulté plus fiable [trello:6ac39d8ef2a33d8d5e748be8] - [Carte](https://trello.com/c/6ac39d8ef2a33d8d5e748be8)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [ ] P2 — SEO [trello:6ac39d99f4eb044b2a42d449] - [Carte](https://trello.com/c/6ac39d99f4eb044b2a42d449)
  Fichiers : `index.html`, `docs/AUDIT_SEO.md`
- [ ] P2 — Guide de démarrage [trello:6ac39daf6e132da85a61925d] - [Carte](https://trello.com/c/6ac39daf6e132da85a61925d)
  Fichiers : `index.html`
- [ ] P2 — Accessibilité [trello:6ac39db1a134b35f03b17940] - [Carte](https://trello.com/c/6ac39db1a134b35f03b17940)
  Fichiers : `assets/css/style.css`, `index.html`, `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/css/mobile.css`
- [ ] P2 — Performance [trello:6ac39db49bd7456ac00b5038] - [Carte](https://trello.com/c/6ac39db49bd7456ac00b5038)
  Fichiers : `assets/css/style.css`, `index.html`, `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/scene-preload.js`, `assets/js/script.js`
- [ ] P2 — Relations des personnages [trello:6ac39dbb2c736f2180aee1ec] - [Carte](https://trello.com/c/6ac39dbb2c736f2180aee1ec)
  Fichiers : `assets/js/species-data.js`, `lapinous-content.json`, `assets/js/script.js`

## Fonctionnalites existantes : validations

- [x] faire une modal qui souvre avec un bouton image livre pour afficher les regles du jeu [trello:6661a8eefa746159ea2700da] - [Carte](https://trello.com/c/6661a8eefa746159ea2700da)
  Fichiers : `index.html`
- [x] faire le clicker pour lui donner a manger le brosser [trello:6661a4b7b41cd821c331d689] - [Carte](https://trello.com/c/6661a4b7b41cd821c331d689)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [x] Barres de besoins et niveau d’amitié [trello:6661a5ec1e0c59351bd18a52] - [Carte](https://trello.com/c/6661a5ec1e0c59351bd18a52)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [x] trouver un gif de lapin heureux [trello:6661a91283b1bf3c205e457c] - [Carte](https://trello.com/c/6661a91283b1bf3c205e457c)
  Fichiers : `assets/js/image-manifest.js`, `assets/js/image-assets.js`, `tools/update-images.mjs`, `tools/cloudinary-sync.mjs`, `tools/backup-transferred-images.mjs`
- [x] Retour au Salon et informations du lapin [trello:6669758ceb6d2b877ef431fa] - [Carte](https://trello.com/c/6669758ceb6d2b877ef431fa)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [x] trouver les images [trello:6661b309ac71b719ebc63fd7] - [Carte](https://trello.com/c/6661b309ac71b719ebc63fd7)
  Fichiers : `assets/js/image-manifest.js`, `assets/js/image-assets.js`, `tools/update-images.mjs`, `tools/cloudinary-sync.mjs`, `tools/backup-transferred-images.mjs`
- [x] faire une zone soin alimentation sommeil et jeu avec des fond différent [trello:6661a6149952d95e5c048f9a] - [Carte](https://trello.com/c/6661a6149952d95e5c048f9a)
  Fichiers : `assets/js/species-data.js`, `lapinous-content.json`, `assets/css/style.css`, `index.html`, `assets/js/script.js`
- [x] thème sur les lapins [trello:6661a423f3b0f23f486d3590] - [Carte](https://trello.com/c/6661a423f3b0f23f486d3590)
  Fichiers : `assets/js/species-data.js`, `lapinous-content.json`, `assets/css/style.css`, `index.html`
- [x] faire un salon avec des bouton de base  pour les diffèrent lieu et une fleche pour revenir en arriere [trello:6661b4124754141925b73499] - [Carte](https://trello.com/c/6661b4124754141925b73499)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`, `assets/css/mobile.css`
- [x] Adoption, traits, collection et encyclopédie [trello:6ac39e3c28d335cd92c8cc95] - [Carte](https://trello.com/c/6ac39e3c28d335cd92c8cc95)
  Fichiers : `assets/js/species-data.js`, `lapinous-content.json`, `assets/js/script.js`
- [x] Progression indépendante par lapin [trello:6ac39e3f09478ebeda38c92d] - [Carte](https://trello.com/c/6ac39e3f09478ebeda38c92d)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [x] Combat tactique — équipe, mode manuel et automatique [trello:6ac39e4258234f0f6df5def5] - [Carte](https://trello.com/c/6ac39e4258234f0f6df5def5)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`, `assets/css/mobile.css`
- [x] Ultimes et barres de charge — lapins et boss [trello:6ac39e452732a48b7581df6e] - [Carte](https://trello.com/c/6ac39e452732a48b7581df6e)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [x] Listes de 1 à 6 attaques selon la rareté [trello:6ac39e5cff0d2d466b27ecbb] - [Carte](https://trello.com/c/6ac39e5cff0d2d466b27ecbb)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`, `lapinous-content.json`
- [x] Fragments — amélioration de la technique choisie [trello:6ac39e5fd921b05e95245ff0] - [Carte](https://trello.com/c/6ac39e5fd921b05e95245ff0)
  Fichiers : `assets/js/shop.js`, `assets/css/shop.css`, `lapinous-shop.json`, `assets/js/script.js`
- [x] Œufs illustrés — ouverture individuelle et par 10 [trello:6ac39e61cbe7415819b24df8] - [Carte](https://trello.com/c/6ac39e61cbe7415819b24df8)
  Fichiers : `assets/js/script.js`, `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`
- [x] Décors de saisons jour/nuit et événements prioritaires [trello:6ac39efb4988b40cec255170] - [Carte](https://trello.com/c/6ac39efb4988b40cec255170)
  Fichiers : `assets/js/species-data.js`, `lapinous-content.json`, `assets/css/style.css`, `index.html`, `assets/js/script.js`
- [x] Admin local — tests rapides et Dashboard [trello:6ac39efeb8e60614e640ad49] - [Carte](https://trello.com/c/6ac39efeb8e60614e640ad49)
  Fichiers : `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/species-data.js`, `lapinous-content.json`
- [x] Dashboard — graphiques de rareté harmonisés [trello:6ac39f0129a42ce3c535a196] - [Carte](https://trello.com/c/6ac39f0129a42ce3c535a196)
  Fichiers : `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/species-data.js`, `lapinous-content.json`
- [x] Sauvegardes nommées, datées et remplacement confirmé [trello:6ac39f0465d01dcee2c8411d] - [Carte](https://trello.com/c/6ac39f0465d01dcee2c8411d)
  Fichiers : `assets/js/script.js`, `assets/js/save-validation.js`, `assets/js/local-files.js`, `index.html`
- [x] Mini-jeux — Memory 30 niveaux et puzzles cousus [trello:6ac39f1ffd16599635e62ae9] - [Carte](https://trello.com/c/6ac39f1ffd16599635e62ae9)
  Fichiers : `assets/js/puzzle-data.js`, `lapinous-puzzles.json`, `assets/js/script.js`, `assets/js/quiz.js`, `assets/js/quiz-dashboard.js`, `lapinous-quiz.json`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`
- [x] Défis quotidiens, succès et récompenses [trello:6ac39f233ae89c6d7a24fb0c] - [Carte](https://trello.com/c/6ac39f233ae89c6d7a24fb0c)
  Fichiers : `assets/js/achievements.js`
- [x] Audio — soins courts, volumes et défaite [trello:6ac39f2681968bcd0d9b086d] - [Carte](https://trello.com/c/6ac39f2681968bcd0d9b086d)
  Fichiers : `assets/js/script.js`, `assets/audio/`
- [x] Audio original livré — ambiance et sommeil [trello:6ac39f295fcf0100cf51e1cd] - [Carte](https://trello.com/c/6ac39f295fcf0100cf51e1cd)
  Fichiers : `assets/js/script.js`, `assets/audio/`
- [x] Notifications et combat lisible — corrections livrées [trello:6ac39f2b43bb87374c9f2e22] - [Carte](https://trello.com/c/6ac39f2b43bb87374c9f2e22)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [x] Salon — compagnons ensemble et placement corrigé [trello:6ac39f2fa02c69b499e17ea8] - [Carte](https://trello.com/c/6ac39f2fa02c69b499e17ea8)
  Fichiers : `assets/js/script.js`, `assets/css/style.css`, `index.html`
- [ ] Repères — feuille de route du 08-10-2026 [trello:6ac39f30bfe4848ec3eca940] - [Carte](https://trello.com/c/6ac39f30bfe4848ec3eca940)
  Fichiers : `readme.md`, `A_FAIRE.md`, `tools/agent_lapinous/agent.py`, `tools/agent_lapinous/suivi_trello.py`, `tools/agent_lapinous/installer_taches.ps1`, `tools/run-image-schedule.ps1`, `tools/agent_lapinous/chaine_20h.ps1`, `tools/agent_lapinous/installer_chaine_20h.ps1`

## Tests manuels a effectuer

- [x] À valider — Puzzle à coupelle et couturière [trello:6ac39db7ff0d2d466b26fe7b] - [Carte](https://trello.com/c/6ac39db7ff0d2d466b26fe7b)
  Fichiers : `assets/js/puzzle-data.js`, `lapinous-puzzles.json`, `assets/js/script.js`, `assets/css/mobile.css`
- [ ] À valider — Boutique et apothicaire [trello:6ac75d423df6f3af4d7dffa3] - [Carte](https://trello.com/c/6ac75d423df6f3af4d7dffa3)
  Fichiers : `assets/js/shop.js`, `assets/css/shop.css`, `lapinous-shop.json`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`
- [x] À valider — Memory 30 niveaux [trello:6ac75d4306880ab48923dd1c] - [Carte](https://trello.com/c/6ac75d4306880ab48923dd1c)
  Fichiers : `assets/js/puzzle-data.js`, `lapinous-puzzles.json`, `assets/js/script.js`, `assets/css/mobile.css`
- [ ] À valider — Besoins admin et jeux adaptés à l’écran [trello:6ac75fbda79c4c777508987e] - [Carte](https://trello.com/c/6ac75fbda79c4c777508987e)
  Fichiers : `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/species-data.js`, `lapinous-content.json`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`
- [x] Valider accueil apothicaire, bouclier et visibilité du Dashboard [trello:6ac761f58b664d27cb2e9cd5] - [Carte](https://trello.com/c/6ac761f58b664d27cb2e9cd5)
  Fichiers : `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/species-data.js`, `lapinous-content.json`, `assets/js/shop.js`, `assets/js/script.js`
- [x] Valider puzzles verrouillés et Memory compact [trello:6ac763f9346a0a7e6149d7fb] - [Carte](https://trello.com/c/6ac763f9346a0a7e6149d7fb)
  Fichiers : `assets/js/puzzle-data.js`, `lapinous-puzzles.json`, `assets/js/script.js`, `assets/css/mobile.css`
- [x] Valider accès Admin aux derniers niveaux et noms après rechargement [trello:6ac7652bc8ce084387e31ecc] - [Carte](https://trello.com/c/6ac7652bc8ce084387e31ecc)
  Fichiers : `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/species-data.js`, `lapinous-content.json`, `assets/js/script.js`
- [x] Valider cartes puzzles Dashboard et taux des œufs [trello:6ac76646894f17c16d8646d1] - [Carte](https://trello.com/c/6ac76646894f17c16d8646d1)
  Fichiers : `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/species-data.js`, `lapinous-content.json`
- [x] Valider Dashboard en accordéons et catalogue magasin [trello:6ac76741ba45b4cc22e9893c] - [Carte](https://trello.com/c/6ac76741ba45b4cc22e9893c)
  Fichiers : `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/species-data.js`, `lapinous-content.json`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`, `assets/js/local-files.js`
- [x] Valider Dashboard visuel, taux des œufs et poids README [trello:6ac76ac51940e93ee2c2d397] - [Carte](https://trello.com/c/6ac76ac51940e93ee2c2d397)
  Fichiers : `assets/js/dashboard.js`, `assets/js/dashboard-ui.js`, `dashboard.html`, `assets/js/species-data.js`, `lapinous-content.json`, `readme.md`
- [ ] Valider cuisine, Marché et évolutions progressives [trello:6ac775a5d9cc9195c78cfc47] - [Carte](https://trello.com/c/6ac775a5d9cc9195c78cfc47)
  Fichiers : `assets/js/shop.js`, `assets/css/shop.css`, `lapinous-shop.json`, `assets/js/pantry.js`, `assets/js/script.js`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`
- [x] Valider frigo cliquable et nouveaux aliments du Marché [trello:6ac7808c657c947629f42e6e] - [Carte](https://trello.com/c/6ac7808c657c947629f42e6e)
  Fichiers : `assets/js/pantry.js`, `assets/js/shop.js`, `assets/css/shop.css`, `lapinous-shop.json`, `assets/css/mobile.css`, `tools/test-mobile-game.mjs`, `assets/js/script.js`

## Idees conservees

- [ ] Boss à comportements distincts [trello:6ac39e1702dcc73d8bd079c2] - [Carte](https://trello.com/c/6ac39e1702dcc73d8bd079c2)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] Défis de combat [trello:6ac39e1aaf413db2ee993e59] - [Carte](https://trello.com/c/6ac39e1aaf413db2ee993e59)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] Journal de collection [trello:6ac39e2f7f2924d04ff78274] - [Carte](https://trello.com/c/6ac39e2f7f2924d04ff78274)
  Fichiers : `assets/js/species-data.js`, `lapinous-content.json`, `assets/js/script.js`
- [ ] Expéditions courtes [trello:6ac39e33093ac1a6041de63f] - [Carte](https://trello.com/c/6ac39e33093ac1a6041de63f)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] Albums saisonniers [trello:6ac39e3688258482918621e0] - [Carte](https://trello.com/c/6ac39e3688258482918621e0)
  Fichiers : idee ou travail futur sans correspondance de code ; aucun deplacement automatique.
- [ ] Sauvegarde de secours [trello:6ac39e3935def311b21d9772] - [Carte](https://trello.com/c/6ac39e3935def311b21d9772)
  Fichiers : `assets/js/script.js`, `assets/js/save-validation.js`, `assets/js/local-files.js`, `index.html`

## Suivi historique et code livre

- [x] README et arborescence — actualisés le 08-10-2026 [trello:6ac39d96335bf1dad3b0d2f2] - [Carte](https://trello.com/c/6ac39d96335bf1dad3b0d2f2)
  Fichiers : `readme.md`, `A_FAIRE.md`, `tools/agent_lapinous/agent.py`, `tools/agent_lapinous/installer_taches.ps1`, `tools/agent_lapinous/liaisons_trello.json`, `tools/agent_lapinous/suivi_trello.py`
- [x] Magasin et inventaire — code livré [trello:6ac75d3f821f8ecfbfefd1b3] - [Carte](https://trello.com/c/6ac75d3f821f8ecfbfefd1b3)
  Fichiers : `assets/js/shop.js`, `assets/css/shop.css`, `lapinous-shop.json`
- [x] Accompagnateurs et lapins — médias centralisés [trello:6ac75d402925f959a3e9afbc] - [Carte](https://trello.com/c/6ac75d402925f959a3e9afbc)
  Fichiers : `assets/js/image-manifest.js`, `assets/js/image-assets.js`, `tools/update-images.mjs`, `tools/cloudinary-sync.mjs`, `tools/backup-transferred-images.mjs`, `tools/cloudinary-corbeille.mjs`, `tools/run-image-schedule.ps1`

## Criteres de validation conserves

- [x] Combats : equipes de 1/2/3, niveaux 1/20/40/60/80/100, puissance lisible, ultimes, soins, protections et difficulte reelle.
- [x] Progression : plafond 100, oeufs 20/40/60/80/100 et fragments d’Azazel sans recompense repetee au chargement.
- [x] Memory : 30 niveaux, 36 paires, records et anciennes sauvegardes ; puzzles : verrouillage, evenements, clavier/toucher et couturiere.
- [x] Audio : game over double, bouclier, soins courts, volumes et sons saisonniers sans superposition incorrecte.
- [x] Evenements : dates du Nouvel An chinois apres 2028, vue de face de Yuehua, calendrier et filtres Dashboard.
- [ ] Publication : droits des images et musiques, documents juridiques, confidentialite et paiement avant ouverture des packs Carottes.
- [ ] Randonneur : nouvelles images a integrer si confirmees dans une fonctionnalite ; ne pas supprimer les creations futures.


## Adaptation telephone - 14 octobre 2026

- [x] Feuille responsive commune `assets/css/mobile.css` chargee par le jeu et le Dashboard ; champs a 16 px, boutons principaux tactiles, marges et deplacements compatibles avec les petits ecrans.
- [x] Fenetres et sauvegardes : hauteur bornee au viewport, contenu defilant, commandes qui se replient ; carte [Sauvegardes](https://trello.com/c/6ac39d911abc6a7d2a71273e).
- [x] Cuisine : trois provisions par etagere sur telephone, six sur ordinateur ; etageres et plats separables et recettes defilantes ; carte [Cuisine / Marche / evolutions](https://trello.com/c/6ac775a5d9cc9195c78cfc47).
- [x] Fragments et magasin : commandes tactiles plus grandes, liste des lapins sur deux colonnes, dialogues defilants en paysage ; carte [Boutique et apothicaire](https://trello.com/c/6ac75d423df6f3af4d7dffa3).
- [x] Combat : preparation et commandes empilees en portrait, liste equipe defilante et terrain compact ; carte [Preparation du combat](https://trello.com/c/6ac39d8793f1039486b67a20).
- [x] Mini-jeux : panneaux contenus dans le viewport et defilement conserve en petite hauteur ; carte [Memory et puzzles](https://trello.com/c/6ac39f1ffd16599635e62ae9).
- [x] Test de la page reelle avec profils Chrome isoles et emulation tactile : `tools/test-mobile-game.mjs`. Les images sont remplacees par une image de controle : ce test mesure les panneaux et les erreurs JavaScript, pas la qualite des illustrations.
- [x] Emulation Chrome : 24 etats ouverts dans chacun des formats 390 x 844, 360 x 640 et 844 x 390 ; aucun debordement horizontal des panneaux controles ni erreur JavaScript. Ne valide pas une partie complete ni le rendu avec les vraies illustrations.
- [ ] Sur un vrai Android Chrome et un iPhone Safari, valider le toucher, le clavier virtuel, les textes longs, les encoches et la rotation pendant une partie ; carte [Placement et commandes](https://trello.com/c/6ac39d846f4f8d11b7da6ab0).
- [ ] Tester tous les niveaux des puzzles et du Memory, y compris 36 paires, puis Lapidoku, quiz et agilite sur appareil reel ; carte [Jeux adaptes a l ecran](https://trello.com/c/6ac75fbda79c4c777508987e).
- [x] Jouer un combat complet en manuel et automatique avec 1/2/3 lapins et verifier attaques, logs, fin de combat et recompenses ; carte [Preparation du combat](https://trello.com/c/6ac39d8793f1039486b67a20).
- [ ] Verifier la consommation et la preparation de chaque recette, les animations des accompagnateurs et les informations au toucher ; carte [Frigo et Marche](https://trello.com/c/6ac7808c657c947629f42e6e).
- [ ] Valider le telechargement/import JSON de secours sur les navigateurs mobiles sans acces aux dossiers ; carte [Sauvegardes](https://trello.com/c/6ac39d911abc6a7d2a71273e).
- [ ] Tester les accordeons, les cartes retournees et tous les champs du Dashboard sur telephone ; carte [Dashboard et catalogue](https://trello.com/c/6ac76741ba45b4cc22e9893c).

## Bilan quotidien

- [x] Horaires de reference : Cloudinary à 20 h Europe/Paris, puis bilan global et Discord immédiatement après, même en cas d’échec.
- [ ] Au bilan : Git, README et poids, A_FAIRE, correspondances Trello, Discord et resultat Cloudinary ; aucun push automatique.

<!-- LAPINOUS_AGENT_DEBUT -->
### Suivi automatique du projet

Dernier bilan : 21/10/2026 09:33

# Bilan Warrenfall - 21/10/2026 09:33
Mode : APPLICATION
Fichiers nouveaux depuis le point de reprise : 128
Cartes analysees : 71
Deplacements proposes : 0
Transitions traitees avec succes (reprises comprises) : 0

## Deplacements
Aucun deplacement justifie.

## Suivi detaille
- Améliorations de soin — ancienne piste à réévaluer [6661a537b3df7e377ba31643] : Suivi manuel : aucune regle automatique explicite. Sous-taches : 0/0. Parent coche : False.
- P3 — Techniques uniques [6ac39dc1946e5c8a5488c49b] : Suivi manuel : aucune regle automatique explicite. Sous-taches : 0/0. Parent coche : False.
- P3 — Nouveaux consommables et équilibre des prix [6ac39dc482f20ad66d405a8b] : Aucune preuve precise dans les nouvelles modifications : aucun deplacement. Sous-taches : 1/1. Parent coche : False.
- P3 — Décorations plaçables [6ac39e052e962c5a09b17704] : Suivi manuel : aucune regle automatique explicite. Sous-taches : 0/0. Parent coche : False.
- P3 — Branches d’amélioration [6ac39e08cece9041c78cab09] : Suivi manuel : aucune regle automatique explicite. Sous-taches : 0/0. Parent coche : False.
- P3 — Records supplémentaires [6ac39e0b9caa6864a646e480] : Aucune preuve precise dans les nouvelles modifications : aucun deplacement. Sous-taches : 0/0. Parent coche : False.
- P3 — Mode pixel art [6ac39e0ec39e56083669ea25] : Suivi manuel : aucune regle automatique explicite. Sous-taches : 0/0. Parent coche : False.
- P3 — Nouvelles grilles de Lapidoku [6ac39e11e324891dfc4c501a] : Suivi manuel : aucune regle automatique explicite. Sous-taches : 6/9. Parent coche : False.
- Publication — juridique, droits et paiement [6ac75d44734881469f896152] : Aucune preuve precise dans les nouvelles modifications : aucun deplacement. Sous-taches : 0/0. Parent coche : False.
- P1 — Progression et déblocage des équipements [6661a5d73e3f5fce205eae72] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- P1 — Placement des lapins et commandes [6ac39d846f4f8d11b7da6ab0] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 11/16. Parent coche : False.
- P1 — Préparation du combat [6ac39d8793f1039486b67a20] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 1/1. Parent coche : False.
- P1 — Sauvegardes [6ac39d911abc6a7d2a71273e] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- P1 — Sons [6ac39d93be4e45379ca8247f] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- P2 — Notifications [6ac39dbef4faf8125adc099b] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- Équipes favorites [6ac39e147db15f1edab9c326] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- faire une modal qui souvre avec un bouton image livre pour afficher les regles du jeu [6661a8eefa746159ea2700da] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- faire le clicker pour lui donner a manger le brosser [6661a4b7b41cd821c331d689] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Barres de besoins et niveau d’amitié [6661a5ec1e0c59351bd18a52] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- trouver un gif de lapin heureux [6661a91283b1bf3c205e457c] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Retour au Salon et informations du lapin [6669758ceb6d2b877ef431fa] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- trouver les images [6661b309ac71b719ebc63fd7] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- faire une zone soin alimentation sommeil et jeu avec des fond différent [6661a6149952d95e5c048f9a] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- thème sur les lapins [6661a423f3b0f23f486d3590] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- faire un salon avec des bouton de base  pour les diffèrent lieu et une fleche pour revenir en arriere [6661b4124754141925b73499] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Adoption, traits, collection et encyclopédie [6ac39e3c28d335cd92c8cc95] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Progression indépendante par lapin [6ac39e3f09478ebeda38c92d] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Combat tactique — équipe, mode manuel et automatique [6ac39e4258234f0f6df5def5] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Ultimes et barres de charge — lapins et boss [6ac39e452732a48b7581df6e] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Listes de 1 à 6 attaques selon la rareté [6ac39e5cff0d2d466b27ecbb] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Fragments — amélioration de la technique choisie [6ac39e5fd921b05e95245ff0] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Œufs illustrés — ouverture individuelle et par 10 [6ac39e61cbe7415819b24df8] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Décors de saisons jour/nuit et événements prioritaires [6ac39efb4988b40cec255170] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Admin local — tests rapides et Dashboard [6ac39efeb8e60614e640ad49] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Dashboard — graphiques de rareté harmonisés [6ac39f0129a42ce3c535a196] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Sauvegardes nommées, datées et remplacement confirmé [6ac39f0465d01dcee2c8411d] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Mini-jeux — Memory 30 niveaux et puzzles cousus [6ac39f1ffd16599635e62ae9] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Défis quotidiens, succès et récompenses [6ac39f233ae89c6d7a24fb0c] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 2/3. Parent coche : True.
- Audio — soins courts, volumes et défaite [6ac39f2681968bcd0d9b086d] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Audio original livré — ambiance et sommeil [6ac39f295fcf0100cf51e1cd] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Notifications et combat lisible — corrections livrées [6ac39f2b43bb87374c9f2e22] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Salon — compagnons ensemble et placement corrigé [6ac39f2fa02c69b499e17ea8] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Repères — feuille de route du 08-10-2026 [6ac39f30bfe4848ec3eca940] : Suivi manuel : aucune regle automatique explicite. Sous-taches : 30/39. Parent coche : False.
- P1 — Équilibrage des boss [6ac39d8a40c2a66ada563abc] : Aucune preuve precise dans les nouvelles modifications : aucun deplacement. Sous-taches : 0/0. Parent coche : False.
- P1 — Indicateur de difficulté plus fiable [6ac39d8ef2a33d8d5e748be8] : Aucune preuve precise dans les nouvelles modifications : aucun deplacement. Sous-taches : 0/0. Parent coche : False.
- P2 — SEO [6ac39d99f4eb044b2a42d449] : Deja dans la liste correspondante. Lignes modifiees pertinentes : index.html Sous-taches : 0/0. Parent coche : False.
- P2 — Guide de démarrage [6ac39daf6e132da85a61925d] : Deja dans la liste correspondante. Lignes modifiees pertinentes : index.html Sous-taches : 5/5. Parent coche : False.
- P2 — Accessibilité [6ac39db1a134b35f03b17940] : Deja dans la liste correspondante. Lignes modifiees pertinentes : index.html, assets/js/installer.js Sous-taches : 10/12. Parent coche : False.
- P2 — Performance [6ac39db49bd7456ac00b5038] : Aucune preuve precise dans les nouvelles modifications : aucun deplacement. Sous-taches : 7/8. Parent coche : False.
- P2 — Relations des personnages [6ac39dbb2c736f2180aee1ec] : Aucune preuve precise dans les nouvelles modifications : aucun deplacement. Sous-taches : 0/0. Parent coche : False.
- À valider — Puzzle à coupelle et couturière [6ac39db7ff0d2d466b26fe7b] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 1/1. Parent coche : True.
- À valider — Boutique et apothicaire [6ac75d423df6f3af4d7dffa3] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 7/9. Parent coche : False.
- À valider — Memory 30 niveaux [6ac75d4306880ab48923dd1c] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- À valider — Besoins admin et jeux adaptés à l’écran [6ac75fbda79c4c777508987e] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 1/3. Parent coche : False.
- Valider accueil apothicaire, bouclier et visibilité du Dashboard [6ac761f58b664d27cb2e9cd5] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Valider puzzles verrouillés et Memory compact [6ac763f9346a0a7e6149d7fb] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Valider accès Admin aux derniers niveaux et noms après rechargement [6ac7652bc8ce084387e31ecc] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Valider cartes puzzles Dashboard et taux des œufs [6ac76646894f17c16d8646d1] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Valider Dashboard en accordéons et catalogue magasin [6ac76741ba45b4cc22e9893c] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Valider Dashboard visuel, taux des œufs et poids README [6ac76ac51940e93ee2c2d397] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Valider cuisine, Marché et évolutions progressives [6ac775a5d9cc9195c78cfc47] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- Valider frigo cliquable et nouveaux aliments du Marché [6ac7808c657c947629f42e6e] : Liste protegee (À valider en jeu) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Boss à comportements distincts [6ac39e1702dcc73d8bd079c2] : Liste protegee (Idées à sélectionner) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- Défis de combat [6ac39e1aaf413db2ee993e59] : Liste protegee (Idées à sélectionner) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- Journal de collection [6ac39e2f7f2924d04ff78274] : Liste protegee (Idées à sélectionner) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- Expéditions courtes [6ac39e33093ac1a6041de63f] : Liste protegee (Idées à sélectionner) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- Albums saisonniers [6ac39e3688258482918621e0] : Liste protegee (Idées à sélectionner) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- Sauvegarde de secours [6ac39e3935def311b21d9772] : Liste protegee (Idées à sélectionner) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : False.
- README et arborescence — actualisés le 08-10-2026 [6ac39d96335bf1dad3b0d2f2] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Magasin et inventaire — code livré [6ac75d3f821f8ecfbfefd1b3] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.
- Accompagnateurs et lapins — médias centralisés [6ac75d402925f959a3e9afbc] : Liste protegee (Réalisé — code et historique) : aucun deplacement automatique. Sous-taches : 0/0. Parent coche : True.

## Git
- .gitignore
- 403.html
- 404.html
- AGENTS.md
- A_FAIRE.md
- docs/DIAGNOSTIC_REVEIL_S0.md
- docs/FIABILISATION_AUTOMATISATIONS.md
- Lapinous_documents_juridiques/00_LIRE_AVANT_PUBLICATION.md
- Lapinous_documents_juridiques/01_CGU.html
- Lapinous_documents_juridiques/02_CGV_carottes.html
- Lapinous_documents_juridiques/03_confidentialite.html
- Lapinous_documents_juridiques/04_mentions_legales.html
- Lapinous_documents_juridiques/05_credits_IA_licences.html
- Lapinous_documents_juridiques/06_retractation_remboursement.html
- Lapinous_documents_juridiques/07_suppression_donnees.html
- assets/css/game-guide.css
- assets/css/lapidoku.css
- assets/css/shop-polish.css
- assets/css/startup.css
- assets/fonts/CinzelDecorative-Bold.ttf
- assets/fonts/CinzelDecorative-OFL.txt
- assets/fonts/EBGaramond-OFL.txt
- assets/fonts/EBGaramond.ttf
- assets/icons/error-403.png
- assets/icons/error-404.png
- assets/icons/error-offline.png
- assets/icons/lapinous-192.png
- assets/icons/lapinous-512.png
- assets/icons/warrenfall-192.png
- assets/icons/warrenfall-48.png
- assets/icons/warrenfall-512.png
- assets/img/Ouverture_du_jeu/animations/Warrenfall_ouverture_8_secondes.gif
- assets/img/Ouverture_du_jeu/erreur/Azazel devant la porte interdite-2.png
- assets/img/Ouverture_du_jeu/erreur/Azazel et le signal interrompu-3.png
- assets/img/Ouverture_du_jeu/erreur/Le chemin perdu d’Azazel-1.png
- assets/img/Ouverture_du_jeu/fonds_4K/01_apparition_3840x2160.jpg
- assets/img/Ouverture_du_jeu/fonds_4K/02_illumination_3840x2160.jpg
- assets/img/Ouverture_du_jeu/fonds_4K/03_ouverture_terrier_3840x2160.jpg
- assets/img/Ouverture_du_jeu/fonds_4K/04_transition_3840x2160.jpg
- assets/img/Ouverture_du_jeu/logo/icone_192.png
- assets/img/Ouverture_du_jeu/logo/icone_48.png
- assets/img/Ouverture_du_jeu/logo/icone_512.png
- assets/img/Ouverture_du_jeu/poses/azazel_course/02.png
- assets/img/Ouverture_du_jeu/poses/azazel_course/03.png
- assets/img/Ouverture_du_jeu/poses/azazel_course/04.png
- assets/img/Ouverture_du_jeu/poses/azazel_course/05.png
- assets/img/Ouverture_du_jeu/poses/azazel_course/06.png
- assets/img/Ouverture_du_jeu/poses/azazel_course/07.png
- assets/img/Ouverture_du_jeu/poses/azazel_course/08.png
- assets/img/Ouverture_du_jeu/poses/carotte_course/02.png
- assets/img/Ouverture_du_jeu/poses/carotte_course/03.png
- assets/img/Ouverture_du_jeu/poses/carotte_course/04.png
- assets/img/Ouverture_du_jeu/poses/carotte_course/05.png
- assets/img/Ouverture_du_jeu/poses/carotte_course/06.png
- assets/img/Ouverture_du_jeu/poses/carotte_course/07.png
- assets/img/Ouverture_du_jeu/poses/carotte_course/08.png
- assets/img/Ouverture_du_jeu/sources_animation/azazel_course_planche.png
- assets/img/Ouverture_du_jeu/sources_animation/carotte_course_planche.png
- assets/img/Zone_jardin/entrainement.png
- assets/img/lapin_soin.gif
- assets/js/connection-notice.js
- assets/js/game-economy.js
- assets/js/game-guide.js
- assets/js/image-manifest.js
- assets/js/installer.js
- assets/js/lapidoku.js
- assets/js/local-files.js
- assets/js/mobile-ui.js
- assets/js/pantry.js
- assets/js/script.js
- assets/js/shop.js
- assets/js/startup.js
- assets/js/welcome-gift.js
- dashboard.html
- docs/AUDIT_SEO.md
- docs/AUDIT_VISUELS_GOOGLE_PLAY.md
- docs/MAGASIN.md
- docs/PUZZLES.md
- docs/RENOMMAGE_WARRENFALL.md
- index.html
- lapinous-quiz.json
- lapinous-shop.json
- liste de futur création/futur_lapin.md
- manifest.json
- offline.html
- readme.md
- sw.js
- tools/agent_lapinous/INSTALLATION.md
- tools/agent_lapinous/README_INSTALLATION.md
- tools/agent_lapinous/agent.py
- tools/agent_lapinous/bot_discord.py
- tools/agent_lapinous/chaine_commune.ps1
- tools/agent_lapinous/cloudinary_rapport.py
- tools/agent_lapinous/etat_batterie.json
- tools/agent_lapinous/installer_batterie.ps1
- tools/agent_lapinous/installer_taches.ps1
- tools/agent_lapinous/liaisons_trello.json
- tools/agent_lapinous/reseau.py
- tools/agent_lapinous/surveillance_batterie.py
- tools/agent_lapinous/test_chaine_agent.py
- tools/agent_lapinous/test_fiabilisation.py
- tools/agent_lapinous/test_installateur.ps1
- tools/cloudinary-corbeille.mjs
- tools/cloudinary-deletion-policy.json
- tools/cloudinary-deletion-policy.mjs
- tools/cloudinary-sync.mjs
- tools/diagnostic-reveil-admin.ps1
- tools/prepare-lossless-opening.py
- tools/remote-network.mjs
- tools/serve-game.py
- tools/test-audio-events.mjs
- tools/test-cloudinary-deletion-policy.mjs
- tools/test-cloudinary-partial.mjs
- tools/test-game-economy.mjs
- tools/test-image-chain-safety.mjs
- tools/test-install-visibility.mjs
- tools/test-landscape-game.mjs
- tools/test-lapidoku.mjs
- tools/test-pwa.mjs
- tools/test-remote-network.mjs
- tools/test-reveil-horodatage.ps1
- tools/test-reveil-s0.ps1
- tools/test-save-picker.mjs
- tools/test-startup.mjs
- tools/test-welcome-gift.mjs
- tools/test_serve_game.py
- tools/update-images.mjs
- tools/update-readme-sizes.mjs

## Points de vigilance
Les commits depuis le dernier point de reprise sont inclus par comparaison des contenus.

## Chaine de cette execution
{"startedAt": "2026-10-21T09:30:42.9903093+02:00", "syncExit": 1, "bilanExit": 1, "errors": ["Synchronisation echouee (code 1)."], "trelloReadOnly": false, "cloudinaryDeleteDisabled": false, "syncFinishedAt": "2026-10-21T09:31:29.2412728+02:00"}

## Cloudinary — rapport complet
# Cloudinary — ÉCHEC
Début : 2026-10-21T09:30:59.230000+02:00
Fin : 2026-10-21T07:31:24.258Z
État déclaré : failed
Erreur : Étape interrompue : tools/cloudinary-corbeille.mjs (code 1) — {"quarantine":0,"restored":0,"deleted":0,"pending":4,"blocked":1,"errors":6}

## Étapes exécutées
- tools/cloudinary-sync.mjs dry-run : code 0 à 2026-10-21T07:31:03.566Z
- tools/backup-transferred-images.mjs  : code 0 à 2026-10-21T07:31:08.849Z
- tools/cloudinary-sync.mjs dry-run : code 0 à 2026-10-21T07:31:13.643Z
- tools/cloudinary-activate.mjs  : code 0 à 2026-10-21T07:31:14.388Z
- tools/cloudinary-corbeille.mjs appliquer : code 1 à 2026-10-21T07:31:24.214Z

## Nouvelles images envoyées : 0

## Images modifiées envoyées : 0

## Images inchangées : 326

## Images non vérifiées : 0

## Inventaire complet
Sélectionnées : 326
Exclues : 170
Introuvables : 0

### Images utilisées
- assets/img/Ouverture_du_jeu/animations/azazel_course.gif | présente : False | motif : ['Référence : index.html', 'Référence : assets/js/script.js', 'Référence : assets/js/startup.js']
- assets/img/Ouverture_du_jeu/animations/carotte_course.gif | présente : False | motif : ['Référence : index.html', 'Référence : assets/js/startup.js']
- assets/img/Ouverture_du_jeu/animations/Warrenfall_ouverture_web.gif | présente : False | motif : ['Référence : assets/js/startup.js']
- assets/img/Ouverture_du_jeu/fonds_4K/05_chargement_3840x2160.jpg | présente : False | motif : ['Référence : index.html', 'Référence : assets/js/startup.js']
- assets/img/Ouverture_du_jeu/logo/Warrenfall_logo_transparent.png | présente : False | motif : ['Référence : index.html', 'Référence : assets/js/game-guide.js', 'Référence : assets/js/startup.js']
- assets/img/Ouverture_du_jeu/poses/azazel_course/01.png | présente : False | motif : ['Référence : index.html']
- assets/img/Ouverture_du_jeu/poses/carotte_course/01.png | présente : False | motif : ['Référence : index.html']
- assets/img/Zone_Chambre/sommeil.gif | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_Chambre/sommeil.png | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_cuisine/faim.gif | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_cuisine/faim.png | présente : False | motif : ['Référence : assets/js/game-guide.js', 'Référence : assets/js/script.js']
- assets/img/Zone_jardin/entrainement.gif | présente : False | motif : ['Référence : assets/js/game-guide.js', 'Référence : assets/js/script.js']
- assets/img/Zone_SdB/toilette_oreilles.gif | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_SdB/toilette_oreilles.png | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/accompagnateurs/Fragments/marche_droite.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Fragments/assemblage_cristaux.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/caissier/01_accroupie.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/caissier/02_attraper_haut.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/caissier/03_attraper_hauteur.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/caissier/04_bonjour.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/caissier/05_attente_droite.png | présente : False | motif : ['Référence : lapinous-shop.json', 'Référence : assets/js/game-guide.js']
- assets/img/accompagnateurs/caissier/06_remise_produit.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/caissier/07_marche_lapine_artisane.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Artisan/Cycle de marche en six poses-7.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Artisan/Lapin forgeron brun, pose confiante-4.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Artisan/Lapin forgeron en salut respectueux-1.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Artisan/Le lapin forgeron présente son engrenage-3.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Artisan/Sprite sheet d’un lapin forgeron-9.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Fragments/Artisan lapin mystique en révérence-2.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Fragments/Lapin mystique blanc, bras croisés-5.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Fragments/Lapin mystique offrant un cristal d’améthyste-6.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/fond/Magasin/Comptoir.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/fond/Magasin/Atelier de forge mystique au terrier-2.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/fond/Magasin/Petite forge chaleureuse dans un terrier-1.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/fond/Magasin/Boutique chaleureuse aux trois niches vides-1.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/fond/Magasin/Marche.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/Boite_Mini_Jeu/Lapidoku.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/Boite_Mini_Jeu/Memory.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/Boite_Mini_Jeu/puzzles.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/Boite_Mini_Jeu/Quiz-1.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/fond/Magasin/herboristerie.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/fond/Magasin/Garde-manger.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/surprise_apple.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Tartelette.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Chef/01_accroupie.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Chef/02_attraper_haut.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Chef/03_attraper_hauteur.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Chef/04_bonjour.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Chef/05_attente_droite.png | présente : False | motif : ['Référence : lapinous-shop.json', 'Référence : assets/js/pantry.js']
- assets/img/accompagnateurs/Chef/06_remise_produit.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Chef/07_marche.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Chef/08_decoupe_legumes.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Chef/09_wok.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/aneth.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/bleuet.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/camomille.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/celeri.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/Concombre.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/coriandre.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/courgette.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/fenouil.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/foin.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/fraise.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/herbes.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/laitue.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/menthe.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/myrtilles.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/pissenlit.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/poire.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/rose.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/aliments/soucis.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Boules_de_foin_fleuries.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/bouquet_gourmand.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Brochettes_fruitees_du_verger.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Concombre_farci.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Cœurs_de_foin_fleuris.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/delice_fruit_des_bois.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Galettes_vegetales_aux_herbes.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Melange_gourmand_aux_fruit.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Mosaique_du_potager_fleuri.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Nid_foin_aux_fleurs.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Nid_foin_aux_legumes.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/salade_concombre.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Salade_croquante_du_lapin.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/Salade_fleurie_du_jardin.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/salade_fruite_du_verger.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/salade_verte_printemps.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Apothicaire/01_accroupie.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Apothicaire/02_attraper_haut.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Apothicaire/03_attraper_hauteur.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Apothicaire/04_bonjour.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Apothicaire/05_attente_droite.png | présente : False | motif : ['Référence : lapinous-shop.json', 'Référence : assets/js/game-guide.js']
- assets/img/accompagnateurs/Apothicaire/06_remise_produit.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/Apothicaire/07_marche.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/couturiere/couturiere.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/couturiere/couturiere_felicitation.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/couturiere/cout_les_pieces.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/couturiere/deplace_tabouret.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/accompagnateurs/couturiere/marche_vers.gif | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/az/az_assis_de_face.png | présente : False | motif : ['Référence : index.html']
- assets/img/boss/ail_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/ail_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/aubergine_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/aubergine_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/banane.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/carotte_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/carotte_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/choux_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/choux_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/courgette_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/courgette_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/mais_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/mais_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/mystery_boss.svg | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/boss/oignon_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/oignon_face.png | présente : False | motif : ['Référence : lapinous-content.json', 'Référence : assets/js/game-guide.js']
- assets/img/boss/patate_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/patate_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/piment_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/piment_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/tomate_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/boss/tomate_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/fond/chambre.png | présente : False | motif : ['Référence : assets/css/style.css', 'Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/combat.png | présente : False | motif : ['Référence : assets/css/style.css', 'Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/cuisine.png | présente : False | motif : ['Référence : assets/css/style.css', 'Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Halloween/Chambre_halloween.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Halloween/Combat_halloween.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Halloween/Cuisine_halloween.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Halloween/Jardin_halloween.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Halloween/salle_de_bain_halloween.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Halloween/Salon_halloween.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/jardin.png | présente : False | motif : ['Référence : assets/css/style.css', 'Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Noel/Chambre_noel.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Noel/Combat_noel.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Noel/Cuisine_noel.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Noel/Jardin_noel.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Noel/salle_de_bain_noel.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Noel/Salon_noel.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/jour/Chambre_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/jour/Combat_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/jour/Cuisine_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/jour/Jardin_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/jour/salle_de_bain_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/jour/Salon_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/nuit/Chambre_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/nuit/Combat_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/nuit/Cuisine_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/nuit/Jardin_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/nuit/salle_de_bain_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Nouvel_An_Chinois/nuit/Salon_Nouvel_An_Chinois.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Paques/Chambre_paques.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Paques/Conbat_paques.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Paques/Cuisine_paques.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Paques/Jardin_paques.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Paques/salle_de_bain_paques.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Paques/Salon_paques.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/chambre_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/chambre_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/chambre_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/chambre_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/combat_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/combat_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/combat_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/combat_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/cuisine_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/cuisine_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/cuisine_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/cuisine_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/jardin_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/jardin_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/jardin_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/jardin_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/salle_de_bain_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/salle_de_bain_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/salle_de_bain_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/salle_de_bain_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/salon_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/salon_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/salon_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/jour/salon_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/chambre_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/chambre_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/chambre_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/chambre_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/combat_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/combat_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/combat_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/combat_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/cuisine_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/cuisine_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/cuisine_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/cuisine_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/jardin_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/jardin_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/jardin_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/jardin_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/salle_de_bain_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/salle_de_bain_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/salle_de_bain_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/salle_de_bain_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/salon_automne.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/salon_ete.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/salon_hiver.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/Saison/nuit/salon_printemps.png | présente : False | motif : ['Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/salle_de_bain.png | présente : False | motif : ['Référence : assets/css/style.css', 'Décor dynamique : événements/saisons/jour/nuit']
- assets/img/fond/salon.png | présente : False | motif : ['Référence : assets/js/shop.js', 'Référence : assets/css/style.css', 'Décor dynamique : événements/saisons/jour/nuit']
- assets/img/lapins_jouables/lapin_evenement/Halloween/bete_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/bete_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/fantome_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/fantome_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/frank_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/frank_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/krampus_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/krampus_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/peatch_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/peatch_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/squelette_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/squelette_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/vampi_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Halloween/vampi_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Multi_saisons/fee_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Multi_saisons/fee_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Multi_saisons/frost_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Multi_saisons/frost_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Multi_saisons/reve_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Multi_saisons/reve_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/cerf_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/cerf_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/Klaus_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/Klaus_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/lutin_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/lutin_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/Mnoel_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/Mnoel_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/Pnoel_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Noel/Pnoel_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/chance_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/chance_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/dragon_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/dragon_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/empereur_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/empereur_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/imperatrice_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/imperatrice_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/lanterne_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/lanterne_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/Lapin tigre en costume festif-2.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/Lapin tigre festif au tambour-1.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Paques/oeuf_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Paques/oeuf_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Paques/paques_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/lapin_evenement/Paques/paques_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/abeille_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/abeille_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/archy_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/archy_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/azazel_cote.png | présente : False | motif : ['Référence : assets/js/species-data.js']
- assets/img/lapins_jouables/sans_evenements/azazel_face.png | présente : False | motif : ['Référence : assets/js/species-data.js']
- assets/img/lapins_jouables/sans_evenements/blanc_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/blanc_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/cactus_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/cactus_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/caramel_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/caramel_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/champi_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/champi_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/chocolat_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/chocolat_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/eclair_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/eclair_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/etoile_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/etoile_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/fleur_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/fleur_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/lune_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/lune_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/mystery.svg | présente : False | motif : ['Référence : assets/js/dashboard.js', 'Référence : assets/js/script.js', 'Référence : assets/js/shop.js']
- assets/img/lapins_jouables/sans_evenements/panda_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/panda_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/pirate_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/pirate_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/renard_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/renard_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/soleil_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/soleil_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/tigre_cote.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/lapins_jouables/sans_evenements/tigre_face.png | présente : False | motif : ['Référence : lapinous-content.json']
- assets/img/magasin/produits/bain_petales.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/extracteur_fragments.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/infusion_douce.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/magasin/produits/panier_gourmand.png | présente : False | motif : ['Référence : lapinous-shop.json']
- assets/img/oeuf/commun.png | présente : False | motif : ['Chemin dynamique EGG_IMAGES']
- assets/img/oeuf/divin.png | présente : False | motif : ['Chemin dynamique EGG_IMAGES']
- assets/img/oeuf/epique.png | présente : False | motif : ['Chemin dynamique EGG_IMAGES']
- assets/img/oeuf/legendaire.png | présente : False | motif : ['Chemin dynamique EGG_IMAGES']
- assets/img/oeuf/mythique.png | présente : False | motif : ['Chemin dynamique EGG_IMAGES']
- assets/img/oeuf/rare.png | présente : False | motif : ['Référence : assets/js/game-guide.js', 'Chemin dynamique EGG_IMAGES']
- assets/img/page.jpg | présente : False | motif : ['Référence : assets/js/game-guide.js', 'Référence : assets/js/startup.js', 'Référence : assets/css/game-guide.css', 'Référence : assets/css/shop-polish.css', 'Référence : assets/css/style.css']
- assets/img/puzzle/de_base/les_aventuriers.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/de_base/les_communs.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/de_base/les_scientifiques.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/de_base/Nature.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/de_base/voie_lactee.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Halloween/fantome.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Halloween/frankenshtein.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Halloween/lapin_bete.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Halloween/Squelette.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Halloween/VampireVSNonne.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Multi_saisons/reve.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Noel/Noel.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Nouvel_An_Chinois/Gardienne lapine au lac des lanternes-3.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Nouvel_An_Chinois/La grande célébration des lapins-6.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Nouvel_An_Chinois/Lapin porte-bonheur sous les lanternes-4.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Nouvel_An_Chinois/Le couple impérial au palais fleuri-1.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Nouvel_An_Chinois/Le lapin-dragon sur le pont céleste-2.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Nouvel_An_Chinois/Wushi, le lapin tigre en fête-5.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/puzzle/Paques/pacques.png | présente : False | motif : ['Référence : lapinous-puzzles.json']
- assets/img/regle.png | présente : False | motif : ['Référence : index.html']
- assets/img/Zone_Chambre/lit.png | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_Chambre/panier.png | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_cuisine/carotte.png | présente : False | motif : ['Référence : lapinous-shop.json', 'Référence : assets/js/game-guide.js', 'Référence : assets/js/script.js']
- assets/img/Zone_cuisine/pomme.png | présente : False | motif : ['Référence : lapinous-shop.json', 'Référence : assets/js/script.js']
- assets/img/Zone_jardin/agilite.png | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_jardin/cliker.png | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_SdB/brosse.png | présente : False | motif : ['Référence : assets/js/script.js']
- assets/img/Zone_SdB/pommeau.png | présente : False | motif : ['Référence : assets/js/script.js']

### Images exclues
- assets/img/accompagnateurs/caissier/exec-030757bc-ec79-452d-83d8-00b99494ec7f.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/accompagnateurs/Randonneur/07_marche_lapin_randonneur.gif | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/accompagnateurs/Randonneur/Lapin randonneur aux jumelles-4.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/accompagnateurs/Randonneur/Lapin randonneur debout avec sac à dos-3.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/accompagnateurs/Randonneur/Lapin randonneur saluant joyeusement-5.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/accompagnateurs/Randonneur/Lapin randonneur, carte et boussole-1.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/az/Azazel.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/az/az_assis_de_cote.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/az/az_cote.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/az/az_face.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Boite_Mini_Jeu/LapinouDoku.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/boss/carotte_choux_oignon.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/boss/Gemini_Generated_Image_joczczjoczczjocz.jpg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/boss/poivron_courgette_banane.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/boss/tomate_ail_mais_aubergine_patate.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/breeds/glouton.svg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/breeds/grand_sportif.svg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/breeds/gros_dormeur.svg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/breeds/maladroit.svg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/breeds/normal.svg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/breeds/petit_dormeur.svg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/breeds/petit_mangeur.svg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Discord/Alertes_erreur.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Discord/Badges de lapins enchantés au clair de lune.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Discord/Bilan_quotidien.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Discord/cloudinary_images.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Discord/Serveur.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Discord/Trello_taches.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/fond/Nuit/Image ChatGPT 30 sept. 2026, 00_29_30-4.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/fond/Nuit/Image ChatGPT 30 sept. 2026, 00_29_33-8.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/fond/Nuit/Image ChatGPT 30 sept. 2026, 00_29_36-11.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/fond/Nuit/Image ChatGPT 30 sept. 2026, 00_29_41-16.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/fond/Nuit/Image ChatGPT 30 sept. 2026, 00_29_44-20.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/fond/Nuit/Image ChatGPT 30 sept. 2026, 00_29_48-24.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/images des futur création/boss/ananas.jpg | présente : ? | motif : Création future
- assets/img/images des futur création/boss/betterave.png | présente : ? | motif : Création future
- assets/img/images des futur création/boss/celeri.png | présente : ? | motif : Création future
- assets/img/images des futur création/boss/cornichon.png | présente : ? | motif : Création future
- assets/img/images des futur création/boss/fraise.png | présente : ? | motif : Création future
- assets/img/images des futur création/boss/pissenlit.png | présente : ? | motif : Création future
- assets/img/images des futur création/boss/poire.png | présente : ? | motif : Création future
- assets/img/images des futur création/boss/pomme.png | présente : ? | motif : Création future
- assets/img/images des futur création/boss/raisin.png | présente : ? | motif : Création future
- assets/img/images des futur création/boss/taupinenbour.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/banshee_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/banshee_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/cafe_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/cafe_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/cendre_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/cendre_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/champi.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/champi_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/champi_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/fraise_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/fraise_cote1.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/fraise_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/fraise_face1.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/hibou_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/hibou_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/noisette_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/noisette_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/Premium fantasy rabbit collectible sheet._Display 4 rabbit characters._Each rabbit appears EXACTLY T (1).png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/Premium fantasy rabbit collectible sheet._Display 4 rabbit characters._Each rabbit appears EXACTLY T.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/tournesol_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/tournesol_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/trefle_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/commun/trefle_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/deesse_des_ames_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/deesse_des_ames_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/eclipse_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/eclipse_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/elements.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/gaia_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/gaia_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/ignis_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/ignis_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/storm_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/elements/storm_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/areignée_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/areignée_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/chauve_souris_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/chauve_souris_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/citrouille_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/citrouille_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/faucheur_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/faucheur_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/haloween_2027.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/harley_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/harley_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/joker_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/joker_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/lanterne_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/lanterne_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/marionett_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/marionett_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/necromencien_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/necromencien_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/sans_visage_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/haloween_2027/sans_visage_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/noce_funebre_abimé_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/noce_funebre_abimé_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/noce_funebre_bien_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/noce_funebre_bien_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/automne_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/automne_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/ete_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/ete_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/hiver_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/hiver_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/pringtemps_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/pringtemps_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/saison/saison.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/sirene_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/sirene_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/ssmmdt.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/succube_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/succube_face.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/triton_cote.png | présente : ? | motif : Création future
- assets/img/images des futur création/lapin/triton_face.png | présente : ? | motif : Création future
- assets/img/lapins_jouables/lapin_evenement/Halloween/bete.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Halloween/fantome.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Halloween/frank.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Halloween/haloween.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Halloween/krampus.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Multi_saisons/5_legendes.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Noel/noel.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/Feuille de lapins fantastiques et dragon doré.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Nouvel_An_Chinois/Wushi, lapin guerrier mythique.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Paques/paques_cote1.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/lapin_evenement/Paques/paques_face1.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/sans_evenements/bceprt.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/sans_evenements/Designer (1).png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/sans_evenements/Designer.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/lapins_jouables/sans_evenements/fleur.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/magasin/aliments/Cinq bouquets floraux fantastiques colorés.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/magasin/aliments/Planche botanique d’herbes et fleurs remarquables (1).png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/magasin/aliments/Planche d’icônes culinaires fleuries et colorées.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/magasin/aliments/Planche d’icônes gourmandes et fleuries.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/animations/Warrenfall_ouverture_8_secondes.gif | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/erreur/Azazel devant la porte interdite-2.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/erreur/Azazel et le signal interrompu-3.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/erreur/Le chemin perdu d’Azazel-1.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/fonds_4K/01_apparition_3840x2160.jpg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/fonds_4K/02_illumination_3840x2160.jpg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/fonds_4K/03_ouverture_terrier_3840x2160.jpg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/fonds_4K/04_transition_3840x2160.jpg | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/logo/icone_192.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/logo/icone_48.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/logo/icone_512.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/azazel_course/02.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/azazel_course/03.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/azazel_course/04.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/azazel_course/05.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/azazel_course/06.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/azazel_course/07.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/azazel_course/08.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/carotte_course/02.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/carotte_course/03.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/carotte_course/04.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/carotte_course/05.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/carotte_course/06.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/carotte_course/07.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/poses/carotte_course/08.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/sources_animation/azazel_course_planche.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Ouverture_du_jeu/sources_animation/carotte_course_planche.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Zone_Chambre/dodo.gif | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Zone_cuisine/lapin_cuisine.gif | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Zone_jardin/entrainement.png | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Zone_jardin/entrenement.gif | présente : ? | motif : Aucune référence active ou dynamique identifiée
- assets/img/Zone_SdB/lapin_SdB.gif | présente : ? | motif : Aucune référence active ou dynamique identifiée

### Références manquantes

### Entrées en corbeille : 0

### En attente : 4
- assets/img/Zone_Chambre/dodo.png | ID : lapinous/Zone_Chambre/dodo__png_8654ebe5cc174563 | date : 2026-10-19T20:32:59.011Z | jours restants : 6 | motif :
- assets/img/Zone_cuisine/lapin_cuisine.png | ID : lapinous/Zone_cuisine/lapin_cuisine__png_dcd1e94ee86f7e8b | date : 2026-10-19T20:32:59.011Z | jours restants : 6 | motif :
- assets/img/Zone_jardin/entrenement.png | ID : lapinous/Zone_jardin/entrenement__png_e07b626b7e71e4d3 | date : 2026-10-19T20:32:59.011Z | jours restants : 6 | motif :
- assets/img/Zone_SdB/lapin_SdB.png | ID : lapinous/Zone_SdB/lapin_SdB__png_13a37177c86e6f7c | date : 2026-10-19T20:32:59.011Z | jours restants : 6 | motif :

### Réactivées : 0

### Supprimées définitivement : 0

### Suppressions bloquées : 1
- assets/img/accompagnateurs/Chef/chef.svg | ID : lapinous/accompagnateurs/Chef/chef__svg_999aae9fe436d669 | date : ? | jours restants : ? | motif : Version exacte absente de la sauvegarde permanente

### Erreurs corbeille : 6
- ? | ID : lapinous/accompagnateurs/caissier/caissier_merci__png_3a50d99790389868 | date : ? | jours restants : ? | motif : Cloudinary HTTP 404 (DELETE)
- ? | ID : lapinous/accompagnateurs/caissier/caissier_presentation__png_16a7d977d327ee7e | date : ? | jours restants : ? | motif : Cloudinary HTTP 404 (DELETE)
- ? | ID : lapinous/magasin/produits/Pomme_surprise_au_foin__png_34f8c52883e83a77 | date : ? | jours restants : ? | motif : Cloudinary HTTP 404 (DELETE)
- ? | ID : lapinous/fond/Magasin/Comptoir vide dans un terrier chaleureux-4__png_e43304e1c5dfb3f0 | date : ? | jours restants : ? | motif : Cloudinary HTTP 404 (DELETE)
- ? | ID : lapinous/accompagnateurs/Fragments/Cycle de marche à droite-8__png_d94c0b915f3d201c | date : ? | jours restants : ? | motif : Cloudinary HTTP 404 (DELETE)
- ? | ID : lapinous/accompagnateurs/Fragments/Lapin assemblant des cristaux violets-10__png_b67bd11a69b2f15f | date : ? | jours restants : ? | motif : Cloudinary HTTP 404 (DELETE)


## Quarantaine
📦 **Corbeille Cloudinary — suivi quotidien J-X**
Images en attente : **10**
Quarantaine logique : URL et public_id inchangés.
• **caissier_merci.png** — **J-0 (échéance atteinte)** — échéance : 20/10/2026 15:17
• **caissier_presentation.png** — **J-0 (échéance atteinte)** — échéance : 20/10/2026 15:17
• **Pomme_surprise_au_foin.png** — **J-0 (échéance atteinte)** — échéance : 20/10/2026 15:17
• **Comptoir vide dans un terrier chaleureux-4.png** — **J-0 (échéance atteinte)** — échéance : 20/10/2026 15:17
• **Cycle de marche à droite-8.png** — **J-0 (échéance atteinte)** — échéance : 20/10/2026 15:17
• **Lapin assemblant des cristaux violets-10.png** — **J-0 (échéance atteinte)** — échéance : 20/10/2026 15:17
• **dodo.png** — **J-6** — échéance : 26/10/2026 21:32
• **lapin_cuisine.png** — **J-6** — échéance : 26/10/2026 21:32
• **entrenement.png** — **J-6** — échéance : 26/10/2026 21:32
• **lapin_SdB.png** — **J-6** — échéance : 26/10/2026 21:32
Images bloquées : **1** ; erreurs : **6**.
🔒 chef.svg : Version exacte absente de la sauvegarde permanente
⚠️ caissier_merci__png_3a50d99790389868 : erreur (voir rapport)
⚠️ caissier_presentation__png_16a7d977d327ee7e : erreur (voir rapport)
⚠️ Pomme_surprise_au_foin__png_34f8c52883e83a77 : erreur (voir rapport)
⚠️ Comptoir vide dans un terrier chaleureux-4__png_e43304e1c5dfb3f0 : erreur (voir rapport)
⚠️ Cycle de marche à droite-8__png_d94c0b915f3d201c : erreur (voir rapport)
⚠️ Lapin assemblant des cristaux violets-10__png_b67bd11a69b2f15f : erreur (voir rapport)
J-0 ne signifie pas supprimée : la suppression doit être autorisée et confirmée.

## Notifications prevues
- bilan : configure
- trello : configure
- images : configure
- erreurs : configure

## Erreurs
Cloudinary/chaîne : RuntimeError : Synchronisation echouee (code 1).
Cloudinary : la synchronisation de cette execution a echoue : code 1
<!-- LAPINOUS_AGENT_FIN -->

## Audit Trello et agent - 15 octobre 2026

Le bilan indépendant est abandonné. La chaîne unique de 20 h a passé le test réel autorisé du 15 octobre ; Trello est activé pour les prochains bilans réels après validation du 15 octobre ; les suppressions définitives restent bloquées. Aucun deplacement Trello ni message Discord reel pendant les tests.

- [x] Simulation sans ecriture de fichiers, rapports ou point de reprise, et sans notification. [trello:6ac39f30bfe4848ec3eca940:code:simulation-agent]
- [x] Preuves ciblees dans les lignes modifiees ; un fichier partage ne suffit plus. [trello:6ac39f30bfe4848ec3eca940:code:preuves-agent]
- [x] Git au format NUL, accents et renommages, commits depuis un point de reprise et contenus deja traites non rejoues. [trello:6ac39f30bfe4848ec3eca940:code:git-agent]
- [x] Sous-taches code et manuel comptees separement ; parent jamais coche automatiquement. [trello:6ac39f30bfe4848ec3eca940:code:sous-taches-agent]
- [x] Installateur en simulation par defaut, reutilisation des noms existants et maintien du bilan desactive. [trello:6ac39f30bfe4848ec3eca940:code:planification-agent]
- [x] Notifications independantes : une erreur ne bloque pas les autres canaux. [trello:6ac39f30bfe4848ec3eca940:code:discord-agent]
- [ ] Examiner humainement le rapport de simulation avant toute application Trello. [trello:6ac39f30bfe4848ec3eca940:manuel:accord-agent]
- [ ] Choisir une reference Git explicite si des commits anterieurs au premier point de reprise doivent etre attribues. [trello:6ac39f30bfe4848ec3eca940:manuel:baseline-agent]
- [ ] Valider la simulation avant remise en service de la seule chaîne de 20 h ; aucun bilan indépendant. [trello:6ac39f30bfe4848ec3eca940:manuel:reprise-agent]

### Tests de l audit agent

- [x] Tests Python de surete, Git, sous-taches et transitions avec faux services ; tests PowerShell sans commande reelle du Planificateur.
- [x] Simulation complete en lecture seule : 71 cartes analysees, aucun deplacement propose, aucune notification et aucun point de reprise cree.
- [x] Ancienne tâche de bilan conservée désactivée ; seule la tâche Cloudinary de 20 h sert de point d’entrée.

- [x] Ancien enchaînement optionnel remplacé : le mode réel de la chaîne appelle systématiquement le bilan après la synchronisation ; simulation par défaut avant validation.

## Chaîne unique de 20 h — diagnostic du 15 octobre 2026

- [x] Tâche existante inspectée en lecture seule : dernier essai le 14/10 à 20:37:02, résultat 0x800710E0 (requête refusée par l’opérateur ou l’administrateur). Dernier journal Cloudinary : 13/10. Journal opérationnel Windows désactivé : aucun événement détaillé disponible pour prouver la raison exacte du refus. [trello:6ac39f30bfe4848ec3eca940:code:diagnostic-chaine]
- [x] Orchestrateur unique : sync puis bilan dans finally ; pas de seconde exécution de la corbeille déjà incluse dans update-images.mjs. Journaux UTF-8, code d’échec remonté et verrou anti-chevauchement en mode réel. [trello:6ac39f30bfe4848ec3eca940:code:chaine-20h]
- [x] Rapport complet Cloudinary, Git, Trello, documentation, quarantaine et erreurs joint au bilan Discord ; les notifications suivantes restent tentées en cas d’échec d’un canal. [trello:6ac39f30bfe4848ec3eca940:code:rapport-chaine]
- [x] Résultats des simulations acceptés et actualisation de l’action existante avec -AppliquerChaine autorisée pour le test réel du 15 octobre. Aucune réactivation d’un bilan indépendant. [trello:6ac39f30bfe4848ec3eca940:manuel:remise-service-chaine]

- [x] Tests du 15/10 : 24 tests Python, 7 scénarios de chaîne et 5 scénarios d’installateur isolés réussis. Simulation réelle du lanceur : 71 cartes, 0 déplacement, aucun envoi ; code 1 attendu car dernier rapport Cloudinary périmé. [trello:6ac39f30bfe4848ec3eca940:code:tests-chaine-20h]

## Test réel Windows et Discord — 15 octobre 2026

- [x] Une seule exécution manuelle de la tâche existante, de 11:09:22 à 11:09:50 ; retour Windows 0, synchronisation 0 et bilan 0. Déclencheur quotidien inchangé, prochain passage à 20 h Europe/Paris. [trello:6ac39f30bfe4848ec3eca940:code:test-reel-windows]
- [x] Utilisateur flori/session interactive/droits standards, chemins valides, batterie autorisée et arrêt sur batterie désactivé. Action corrigée et rattrapage des démarrages manqués activé ; ancien bilan indépendant désactivé. [trello:6ac39f30bfe4848ec3eca940:code:parametres-windows]
- [x] Discord a confirmé quatre messages HTTP 200 : résumé, bilan complet joint, rapport Cloudinary joint et quarantaine. [trello:6ac39f30bfe4848ec3eca940:code:discord-reel]
- [x] 71 cartes Trello identiques avant/après ; aucun point de reprise consommé. Aucune suppression Cloudinary, six quarantaines à J-6 (arrondi supérieur), échéance commune 20/10/2026 15:17 Paris. [trello:6ac39f30bfe4848ec3eca940:code:securite-test-reel]
- [ ] Historique opérationnel Windows : activation tentée, refusée avec « Accès refusé ». À activer ultérieurement depuis une session administrateur autorisée ; aucun contournement effectué. [trello:6ac39f30bfe4848ec3eca940:manuel:historique-windows]
- [ ] Confirmer dans Discord la lisibilité des deux pièces jointes reçues. [trello:6ac39f30bfe4848ec3eca940:manuel:lecture-discord]

Après validation du 15 octobre, Trello peut appliquer les transitions autorisées lors des prochains bilans réels. La simulation reste en lecture seule et Cloudinary reste sans suppression définitive. L’ancien refus 0x800710E0 n’a pas été reproduit ; sa cause historique précise reste inconnue faute de journal opérationnel activé. `chef.svg` demeure bloqué faute de copie exacte dans la sauvegarde permanente ; aucune protection n’a été assouplie.


### Ouverture du jeu — 16 octobre 2026

- [x] Écran initial avec les cinq images, progression des ressources et lapin poursuivant une carotte, avant adoption ou reprise. [trello:6ac39db49bd7456ac00b5038:code:startup-89]
- [ ] Valider sur téléphone réel la séquence et la reprise hors connexion. [trello:6ac39db49bd7456ac00b5038:manuel:startup-phone-89]

Suivi du 16 octobre : tableau [Warrenfall](https://trello.com/b/5VmsAFi7/warrenfall) vérifié ; description de la carte [P2 — Performance](https://trello.com/c/vEMkqMbD) actualisée avec les fichiers, les tests réussis et les validations restantes. Carte non marquée terminée.

- [x] Visuels fournis intégrés : logo transparent, fonds 4K et GIF de course Azazel/carotte ; poses fixes si animations réduites. GIF complet de 14 Mo conservé sans chargement automatique. [trello:6ac39db49bd7456ac00b5038:code:startup-art-90]

- [x] Chargement immédiat sur le fond dédié avec logo et course lapin/carotte ; suppression du passage obligatoire par les quatre images d’introduction, préchargement prioritaire du fond. Visuels originaux conservés. [trello:6ac39db49bd7456ac00b5038:code:startup-direct-91]

- [x] Demande corrigée : introduction via le GIF fourni (une lecture de 3 secondes), puis fond spécial 05_chargement fixe avec progression et course ; aucun défilement des images 4K. Introduction ignorée si animations réduites ou GIF indisponible. Remplace le choix précédent de ne pas charger le GIF. [trello:6ac39db49bd7456ac00b5038:code:startup-gif-92]

- [x] Import au lancement : ouverture directe du sélecteur JSON dans le dossier mémorisé, sinon Téléchargements ; aucune demande préalable de dossier ni création de dossier pendant un import. Le navigateur conserve également le dernier emplacement du sélecteur. [trello:6ac39db1a134b35f03b17940:code:save-picker-93]

- [x] Nouveau logo fourni : favicon 48 px, icônes PWA 192/512 px, icône Apple et aperçu de partage ; icônes incluses dans le cache hors connexion. Anciennes images conservées. [trello:6ac39db1a134b35f03b17940:code:brand-icons-94]

- [x] Introduction corrigée : nouveau fichier Warrenfall_ouverture_8_secondes.gif, lecture complète de 8 secondes au lieu du lien obsolète vers le GIF de 3 secondes absent. Fond de chargement fixe conservé après la lecture. [trello:6ac39db49bd7456ac00b5038:code:startup-duration-95]

### Zones et erreurs — 17 octobre 2026

- [x] Nouveaux visuels faim, sommeil, toilette des oreilles et entraînement ; GIF pendant 4 secondes au clic puis retour à l’image fixe. Changement de pièce annule le retour différé. [trello:6ac39d846f4f8d11b7da6ab0:code:zone-actions-97]
- [x] Lapin placé dans la douche ; écrans 403/404/sans Internet plein écran, boutons accessibles et ressources d’erreur mises en cache. [trello:6ac39db1a134b35f03b17940:code:fullscreen-errors-97]
- [ ] Valider en jeu les pieds dans la douche et les animations sur téléphone réel ; le premier accès hors connexion nécessite une visite préalable en ligne. [trello:6ac39d846f4f8d11b7da6ab0:manuel:zone-actions-97]

- [x] Serveur local dédié : vraie réponse HTTP 404 illustrée même à la première visite sur /iindex.html ou un chemin imbriqué ; 403 pour fichiers cachés. README corrigé pour remplacer le serveur Python standard. [trello:6ac39db1a134b35f03b17940:code:local-errors-98]

- [x] Bouton Nettoyer rétabli : panneau des actions de bain positionné explicitement dans la scène, largeur bornée et défilement interne sur petit écran. [trello:6ac39d846f4f8d11b7da6ab0:code:wash-button-99]

## Fiabilisation des automatisations — 17 octobre 2026

- [x] Diagnostic documenté dans docs/FIABILISATION_AUTOMATISATIONS.md : timeout VM inventaire, SSL Trello distinct et conditions Windows batterie contradictoires. [trello:6ac39f30bfe4848ec3eca940:code:automation-diagnostic-100]
- [x] Reprises réseau limitées, certificats vérifiés, diagnostic enfant conservé et compteurs d’erreurs séparés. Tests isolés sans service réel. [trello:6ac39f30bfe4848ec3eca940:code:automation-network-100]
- [x] Contrôle batterie à chaque appel, secteur exclu, seuils confirmés après HTTP accepté, journal local ; installateur limité à la tâche existante. [trello:6ac39f30bfe4848ec3eca940:code:battery-reliability-100]
- [ ] Valider les simulations puis appliquer uniquement les conditions Windows batterie ; historique opérationnel et test de veille contrôlé à effectuer. Aucun horaire ni réglage d’alimentation modifié. [trello:6ac39f30bfe4848ec3eca940:manuel:automation-windows-100]

## Réveil S0 — diagnostic et essai réel à poursuivre

- [x] Capacités S0, capot, minuteurs AC/DC et tâches vérifiés en lecture seule ; protocole et tâche temporaire préparés sans opération distante. Voir docs/DIAGNOSTIC_REVEIL_S0.md. [trello:6ac39f30bfe4848ec3eca940:code:wake-s0-diagnostic-101]
- [ ] Armer puis effectuer réellement le test sur secteur, capot fermé ; corréler horodatage et événements S0 avant de conclure. Aucun succès présumé. [trello:6ac39f30bfe4848ec3eca940:manuel:wake-s0-real-101]

- [x] 19/10 : seule activation RTCWAKE sur batterie autorisée et appliquée ; tâches existantes inchangées. Test ponctuel armé à 09:32:22, résultat en attente de vérification après essai capot fermé. [trello:6ac39f30bfe4848ec3eca940:code:wake-s0-armed-102]

- [x] Essai S0 réel du 19/10 vérifié : capot fermé à 09:27:50, échéance 09:32:22, aucun horodatage ; dernier lancement déclaré 11:57:01 après ouverture, code 0x41306. Action de contrôle éveillé OK à 11:59:30. Test temporaire désactivé, production inchangée. [trello:6ac39f30bfe4848ec3eca940:code:wake-s0-result-103]
- [ ] Réveil autonome sur batterie non validé : diagnostic SleepStudy administrateur nécessaire, puis essai corrigé ou architecture sur machine toujours disponible. [trello:6ac39f30bfe4848ec3eca940:manuel:wake-s0-followup-103]

## Accueil et premiers pas — 19 octobre 2026

- [x] Lapins abaissés dans le Salon, la Cuisine, la douche et sur téléphone ; bouton Installer sorti des onglets serrés et rétabli quand le navigateur propose une nouvelle installation. [trello:6ac39d846f4f8d11b7da6ab0:code:floor-install-104]
- [x] Guide illustré en cinq étapes, phrases courtes, boutons précédent/suivant ; règles Lapidoku et sauvegardes actualisées. [trello:6ac39daf6e132da85a61925d:code:guide-104]
- [x] Œuf de bienvenue unique à la première adoption sur ce navigateur ; mêmes probabilités que les œufs habituels, aucune rareté élevée garantie. Protection dans le navigateur et la sauvegarde ; absence de serveur : effacer toutes les données du navigateur supprime cette protection locale. [trello:6ac39daf6e132da85a61925d:code:welcome-egg-104]
- [ ] Valider sur téléphone réel les appuis au sol, l’installation et la lisibilité du guide. [trello:6ac39d846f4f8d11b7da6ab0:manuel:onboarding-phone-104]

- [x] Carnet illustré enrichi : trois sources réelles de carottes, portraits et rôles des six accompagnateurs (marchande, Chef, apothicaire, artisan, spécialiste des fragments, couturière), lieux et étapes pratiques ; ouverture automatique au premier chargement après cette mise à jour, relecture par le livre. [trello:6ac39daf6e132da85a61925d:code:guide-companions-105]

- [x] Guide 105 vérifié en navigateur : ouverture automatique après chargement, navigation et portraits sur 568×280 et 1920×1080 ; bouton Lire le texte pour les pages défilantes. PWA testée avec le nouveau style. [trello:6ac39daf6e132da85a61925d:code:guide-105-tests]

## Règles et cohérence du terrier — 19 octobre 2026

- [x] Introduction une fois par session d’onglet, pas au rechargement ; attente des ressources requises et des animations d’accompagnateurs, nouvelle tentative au lieu d’entrée incomplète. [trello:6ac39db49bd7456ac00b5038:code:startup-strict-106]
- [x] Mini-jeux : 2/3 carottes par niveau récompensé, à chaque nouvelle partie réussie, même sur un niveau déjà terminé ; amitié principale conservée. Combats revalorisés, 35 % de butin ingrédient partagé de Cuisine. [trello:6ac39dc482f20ad66d405a8b:code:economy-106]
- [x] Évolutions et bonus communs à la sauvegarde ; fusion du meilleur palier des anciennes progressions. Besoins et techniques individuels conservés. [trello:6ac75d423df6f3af4d7dffa3:code:shared-evolutions-106]
- [x] Carnet en parchemin, mage des fragments, explications corrigées pour les stocks, évolutions et gains ; police de titres serif et texte de lecture. [trello:6ac39daf6e132da85a61925d:code:guide-rules-106]
- [x] Ambiance suspendue pendant le son d’événement ; GIF de course dans l’agilité, obstacles et fond cohérents ; nom de pièce retiré, œufs repositionnés, favicon Dashboard et icônes remplacés. [trello:6ac39d846f4f8d11b7da6ab0:code:world-polish-106]
- [x] Apothicairerie : fond complet, armoire ancrée au sol, bulle au-dessus du personnage. [trello:6ac75d423df6f3af4d7dffa3:code:apothecary-floor-106]
- [ ] Valider en jeu réel le chargement sur réseau lent, l’audio d’événement, la course et le placement de l’apothicairerie sur téléphone. [trello:6ac39d846f4f8d11b7da6ab0:manuel:world-106]

- [x] Œufs regroupés dans leur fenêtre dédiée sur PC et téléphone, ouverte depuis la navigation ; le panneau ne flotte plus au-dessus du décor et ne cache plus le lapin principal. [trello:6ac39d846f4f8d11b7da6ab0:code:eggs-dialog-106]

- [x] Ouverture corrigée : GIF avant le fond et la barre de chargement, aucun écran de chargement visible avant l’introduction ; petites récompenses des mini-jeux renouvelées à chaque partie réussie. [trello:6ac39db49bd7456ac00b5038:code:opening-order-107]


## Suivi et pistes futures — 19 octobre 2026

- [x] README : technologies réellement utilisées, rôle et justification de chaque choix.
- [x] Rattrapage réactivé sur la seule tâche « Lapinous - Images Cloudinary 20h » : StartWhenAvailable=True ; définition identique hors ce réglage, tâche active, IgnoreNew conservé, prochaine échéance vérifiée le 19 octobre à 20 h. Aucun lancement réel. Verrou de chaîne et bilan après synchronisation conservés.
- [ ] Idée à sélectionner : **Carnet de recettes et provenance des ingrédients**. Illustrer les ingrédients découverts, leur provenance Marché/butin et les stocks communs ; distinguer remèdes et Cuisine. Recettes visibles seulement après réactivation de leur système. [Trello](https://trello.com/c/5ylq7dy5) [trello:6ad614b6c2174ac0a58bd80f:manuel:idea-recipe-book]
- [ ] Idée à sélectionner : **Bilan illustré après chaque mini-jeu**. Afficher amitié, carottes, record et progression avec Rejouer/Niveau suivant ; ne jamais réattribuer une récompense en rouvrant le bilan. [Trello](https://trello.com/c/qIuP9Rh6) [trello:6ad614b7842b0f94ee39e8d5:manuel:idea-minigame-summary]

Ces deux idées sont enregistrées dans « Idées à sélectionner » après lecture des cartes existantes ; elles ne sont pas développées ni validées. Aucun déplacement des cartes existantes.

- [x] Carnet 108 : panneaux colorés et texture jaune retirés, pages crème et reliure ; Cinzel Decorative pour les titres, EB Garamond pour le texte, polices locales sous licence OFL et en cache PWA. Police approchante du logo, source exacte du lettrage non fournie. À valider visuellement sur téléphone.

- [x] Carnet 109 : fond restauré avec l’image de page fournie ; texte et illustrations directement sur le papier, sans panneaux colorés superposés.

- [x] Carnet 110 : 14 étapes illustrées, amitié via mini-jeux et victoires, besoins distincts de l’amitié, progression individuelle/évolutions communes, présentation PV/puissance/pouvoir des boss et premier combat. Couverture animée à l’ouverture, désactivée si mouvement réduit ; recettes décrites comme suspendues. Validation humaine du confort de lecture restante.

- [x] Carnet 111 « Les petits secrets du terrier » : 8 pages au lieu de 14, phrases naturelles, conseils sans répétition, contraste renforcé. Références des nouvelles icônes actualisées pour les caches d’installation. Rapport Cloudinary : listes des images ajoutées/modifiées, quarantaine et jours restants conservés.

- [x] Cloudinary réel 19 octobre : 12 nouveaux fichiers envoyés sur les passes successives ; 326 URL vérifiées. GIF original 42,2 Mo conservé, version web de 7,8 Mo / 8 s / 15 images/s raccordée. Quatre anciens visuels de pièces placés en quarantaine J-7 ; six entrées précédentes à J-1. Aucune suppression définitive. Ancien chef.svg bloqué : version exacte absente de la sauvegarde permanente, intervention manuelle nécessaire. Rapport détaillé ajouté/modifié/quarantaine testé.

- [x] Diagnostic 19/10 à 20 h 11 : GIF valide de 42 157 845 octets refusé par limite Cloudinary de 10 485 760 ; contrôle local ajouté, reprises et notifications testées sans réseau. Voir docs/DIAGNOSTIC_CLOUDINARY_2026-10-19.md.
- [x] Suppression définitive suspendue explicitement via tools/cloudinary-deletion-policy.json ; six sauvegardes exactes vérifiées, échéance du 20/10 à 15 h 17 conservée ; aucune autorisation de suppression et aucune image supprimée.

- [ ] Livraison pleine qualité de l’ouverture : essai WebP sans perte conforme aux 96 images/8 s/pixels mais 54,5 Mo, supérieur aux 10 Mo Cloudinary. Copie non intégrée, original inchangé ; choisir un hébergement adapté ou qualifier un format vidéo sans perte avant tout transfert.

- [x] Nouvelle consigne du 19/10 : gel levé, suppression Cloudinary automatique après sept jours réactivée dans la chaîne réelle. Sauvegarde exacte, absence de référence, identité distante et succès de synchronisation obligatoires ; simulation sans suppression. Aucune suppression exécutée pendant ce changement.

- [x] Téléphone 112 : une ancienne confirmation d’installation ne masque plus définitivement l’accès dans le navigateur ; bouton Application si installation mémorisée, Installer sinon, masqué dans l’application autonome. Aide avec aperçu de la nouvelle icône Warrenfall et précaution de sauvegarde.

- [ ] Veille S0 / capot fermé : diagnostic Windows actualisé le 20/10 dans docs/DIAGNOSTIC_REVEIL_S0.md. Réveil, rattrapage et batterie déjà autorisés ; aucune fiabilité capot fermé démontrée. Nouveau test local de vingt minutes en attente de disponibilité de Florie ; aucun paramètre système ni tâche de production modifié.

- [x] Interface 113 : table décalée dans le renfoncement derrière la marchande ; apothicairerie sans bandes latérales, tiroirs réduits, consultation avant double touche d’utilisation ; cuisine avec plats prêts séparés et choix par fiches ; cadeau de bienvenue confirmé dans la sauvegarde et coché dans le carnet ; badge ! sur succès à récupérer ; accès Application maintenu dans la PWA.
- [x] Chargement 113 : concurrence limitée à quatre, délai réseau adapté, tentative automatique et reprise explicite. Audit CDN en lecture seule : 90 images accessibles sur 91 références du catalogue ; tartelette.png non répertoriée, exclue du préchargement anticipé. Aucun transfert ni suppression effectué.
- [ ] Valider ces dispositions et gestes sur téléphone réel après publication ; vérifier récupération unique du cadeau et disparition du badge après réclamation des succès.

- [x] Vérifications 113 : navigateur 568×280 et 1920×1080 ; premier clic descriptif sans consommation, double touche consommant un seul soin, cadeau confirmé après rechargement, badge de succès visible. Tests cadeau/chargement/installation/PWA/succès réussis. Contrôle visuel des trois comptoirs effectué ; aucun transfert ni suppression Cloudinary pendant ces corrections.

- [x] Test réel S0 sur batterie du 20/10 vérifié : capot fermé 14:56:40–15:22:40, échéance 15:04:18, aucun horodatage ; tentative Windows 15:11:45 refusée (0x800710E0). Alerte batterie 30 % reçue seulement à 15:23:26 après réouverture. Tâche temporaire désactivée ; trois tâches de production inchangées.
- [ ] Surveillance fiable capot fermé sur batterie non résolue : deux tests échoués. Rapports administrateur SleepStudy à recueillir ; choix d’une solution active écran éteint ou d’un hôte toujours disponible à valider, sans désactivation automatique des protections.

- [x] Second test S4 du 21 octobre : hibernation à 10:43:50, réveil programmé à 10:48:21, aucune exécution ni horodatage. Reprise à 11:28:00 avec motif Power Button. Aucun réveil autonome démontré. Tâche temporaire supprimée ; trois tâches de production vérifiées inchangées. Preuves : `.cloudinary-local/wake-test/s4-retest-20261021-103826/`.

- [x] Interface 119 : boutons transparents align?s sur les boutons dessin?s des pages 403, 404 et hors connexion, avec actions correspondantes et focus clavier visible. Croix pour continuer hors connexion dans le jeu. Cache PWA actualis? ; validation sur t?l?phone r?el apr?s publication restante.

- [x] Interface 120 : bouton d?installation mobile redessin? avec la nouvelle ic?ne Warrenfall, finition cr?me et dor?e, texte lisible et cible tactile de 44 px. Fonctionnement et masquage apr?s installation conserv?s ; ? valider sur t?l?phone apr?s publication.

- [x] Interface 121 : succ?s accomplis en t?te (r?compenses disponibles en premier), d?fis quotidiens non r?cup?r?s expir?s ? minuit sans retirer les gains d?j? re?us ; historique conserv?. Bloc nom/renommage/d?connexion ancr? en bas ? gauche au-dessus de la navigation, largeur stable. ? valider sur t?l?phone r?el.

- [x] Installation 122 : aucun bouton d?installation ni aide Android/iOS propos? dans l?application autonome ; aide du navigateur remani?e en deux parcours courts avec la nouvelle ic?ne et une pr?sentation assortie au terrier.
# Migration hybride Windows / GitHub Actions — préparation du 21 octobre 2026

- [x] Examiner la chaîne locale, les états privés, les règles Trello et les dépendances aux chemins Windows.
- [x] Préparer le workflow quotidien 20 h Europe/Paris et lancement manuel, désactivé pour les opérations réelles.
- [x] Préparer état privé persistant, verrou partagé, attestations de sauvegarde, quarantaine sans remise à zéro, journal de reprise et bilan distant utilisant l'agent existant.
- [x] Simuler sans services distants : 17 tests hybrides et 38 tests Python existants réussis ; scénarios Node de corbeille/transfert/politique réussis. Syntaxe YAML et PowerShell vérifiée.
- [x] Audit en lecture seule : 330 versions sauvegardées exactement ; chef.svg bloqué ; quatre échéances conservées au 26 octobre, aucune suppression proposée aujourd'hui.
- [ ] Exécuter les tests PowerShell complets dans une session autorisée (politique actuelle bloquante, non modifiée).
- [ ] Après validation humaine : publier le code, configurer le dépôt privé d'état et les secrets, comparer les simulations GitHub / Windows, puis valider le relais et une passe réelle supervisée. Ne désactiver aucune tâche Windows sans accord.

Procédure et limites : [MIGRATION_GITHUB_ACTIONS.md](docs/MIGRATION_GITHUB_ACTIONS.md). Aucun appel réel Cloudinary, Trello ou Discord pendant cette préparation.

- [x] Interface 123 : apothicairerie ? quatre rang?es (16 tiroirs), d?cor complet sans d?formation et meubles align?s sur le cadre de l?image ; fiches d?achat positionn?es au-dessus du produit consult?. V?rification du rendu PC et t?l?phone en cours de validation humaine apr?s publication.

- [x] Interface 124 : marchande ancr?e au parquet dans le march? et le panier ; table remplac?e par un meuble en bois aux pieds sculpt?s, pr?sentation des achats sans grosse barre blanche. Sauvegarde admin format?e et tous les ingr?dients du catalogue/r?serves des recettes ? 10, copie originale priv?e conserv?e.
- [x] Apothicaire 126 : nouvelle liste des 13 soins, numéros visuels conservés, fond du marché et quatre rayons classés par effet ; bonus sauvegardés pour sommeil, entraînement au Jardin (20 m minimum), brossage, interaction, propreté dix minutes et élixir rare à 1 500 carottes donnant un niveau (maximum 100). Pas de cumul des réductions d'énergie ; soins en attente non écrasés. Stocks admin à 10, sauvegardes ordinaires sans cadeau automatique.
- [x] Deux décors fournis et intégrés : quatre présentoirs pour les soins, trois présentoirs et grande étagère pour le marché.
- [ ] Remplacer les pictogrammes provisoires des soins par les treize visuels définitifs numérotés.
- [x] Perspective 127 : marchande réduite et rapprochée du plan des étals, atelier avec objets réduits sans déplacer leur base, fenêtre des œufs centrée et simplifiée avec libellés contrastés. Planche intégrée au prochain visuel de niche à prévoir pour conserver la perspective du décor.
- [x] Décors 128 : fond à quatre présentoirs raccordé aux soins, fond à trois présentoirs/grande étagère raccordé au marché. Retrait des étals et de la table ajoutés en interface ; produits et marchande positionnés dans le cadre des nouveaux décors. Aucune modification des originaux ni transfert Cloudinary pendant l’intégration.
- [x] Interface 129 : seize soins visibles dans la réserve, grisés et consultables sans consommation quand le stock est vide ; apothicairerie sans bandes latérales, grand meuble recentré sur PC ; forgeron et mage replacés, extracteur posé sur la table, commandes et collection dans un panneau sans zone vide imposée ; recettes sans défilement horizontal coupé.
- [x] Jardin 129 : véritable GIF `Zone_jardin/entrenement.gif`, miroir retiré, cadrage et taille du lapin revus, obstacles agrandis et collisions liées aux rectangles affichés ; fond du Jardin explicite pour éviter une reprise du Salon ; bandeau d’événement masqué pendant le parcours. Tests navigateur PC/téléphone et sauvegardes réalisés sur parties fictives ; validation humaine du rendu restante.
- [x] Correction 130 : le grisé concerne les plats préparés du Chef, tous visibles sur leur étagère avec stock zéro ; cliquer un plat absent sélectionne sa recette sans consommation. Les soins non possédés ne sont plus affichés dans les tiroirs de l’apothicaire. Cadrage et autres corrections 129 conservés.
# Combat — révision 157

- PV, charges, petites barres de l’équipe et boucliers actualisés à chaque impact, sans attendre la fin du tour ni interrompre les animations.
- Orientation corrigée pour Peatch Black et les légumes débutants ; déplacements d’attaque conservés vers l’adversaire même lorsque le sprite est retourné.
- Texte des dégâts corrigé pour tenir compte des réductions réellement appliquées.
- Tests : contrôle navigateur des deux impacts séparés, cohérence des petites barres et orientation des légumes ; test des orientations explicites et régressions des capacités/boucliers.

# Atelier de coloriage — révision 158

- Aperçu du pixel art terminé réservé à l’admin, réversible et sans écriture dans la progression.
- Retour à l’album et retour direct au placard de jeux depuis le coloriage.
- Atelier présenté comme une toile encadrée ; palette fixe sur deux colonnes de petits pots de peinture ronds et brillants, avec défilement conservé.
- Tests : conversion des images, reprise, cache PWA et contrôle navigateur de l’aperçu sans sauvegarde ni accès joueur.

# Fonds d’exploration — révision 159

- Les quatre nouveaux décors du dossier `assets/img/fond/randonnée` sont associés à la prairie, la forêt, les dunes et la grotte.
- Le fond suit la destination sélectionnée ; les panneaux restent lisibles sur les images.
- Durées, probabilités, inventaires et sauvegardes inchangés. Aucun transfert Cloudinary lancé.

# Randonneur vivant — révision 160

- Les cinq visuels sont utilisés : salut, carte, marche animée, jumelles et sac à dos.
- Le randonneur traverse le décor du biome sélectionné dans les deux sens, en regardant dans sa direction de marche.
- Salut au départ et à la récupération des trouvailles ; jumelles au changement de destination.
- Animation arrêtée à la fermeture ; marche remplacée par une pose fixe si les animations réduites sont demandées.
- Aucun changement des durées, récompenses ou sauvegardes.

# Lisibilité des escapades — révision 161

- Décor et randonneur à gauche, commandes regroupées à droite ; trouvailles repliables et voyages masqués quand il n’y en a aucun.
- Motif de blocage affiché près du départ : niveau exact, énergie disponible ou voyage en cours.
- Destination accessible proposée si le niveau est insuffisant ; les affinités ne contournent pas les niveaux requis.
- Règles de départ et sauvegardes conservées.

# Orientation individuelle — révision 162

- Vérification visuelle des 39 images de côté ; orientation d’origine déclarée par lapin dans le catalogue, au lieu d’une liste partielle dans le combat.
- Lord Noctis, Easter King et Sandman sont désormais retournés vers leur adversaire ; les images déjà tournées à droite sont préservées.
- Limite du visuel `oeuf_cote.png` : le personnage est entièrement de dos, un miroir ne peut pas créer un profil.
- Tests des 39 orientations, des légumes et des règles d’équipe.

# Fin de combat — révision 163

- Carte de résultat avec portraits de l’équipe, adversaire et rappel des carottes/amitié gagnées.
- Bouton « Rejouer ce combat » et retour au choix des adversaires, adaptés aux petits écrans.
- Présentation de défaite harmonisée. Attribution des gains et protection contre les doubles gains conservées.

# Coloriage sur téléphone — révision 165

- Atelier sur toute la surface disponible, sans réserver la hauteur de la navigation du jeu.
- En-tête et commandes compacts ; aide repliée derrière « ? » ; palette fixe de deux colonnes plus étroite.
- Zone de coloriage agrandie, zoom et déplacement conservés, sauvegardes inchangées.
- Rendu vérifié à 568 × 280 ; contrôle navigateur ajouté pour une toile occupant au moins 60 % de la hauteur sur téléphone.

# Rapports quotidiens — vérification du 23 octobre 2026

- Diagnostic GitHub réel : workflow sans exécution, configuration désactivée, secrets et variables absents ; les alertes historiques viennent de la tâche Windows.
- Rapports complets séparés et pièces jointes dédiées pour bilan, Cloudinary/quarantaine et Trello ; erreurs isolées, reçus et secours d’envoi.
- Test Discord non destructif réussi sur les trois salons avec pièces jointes confirmées ; 71 cartes analysées sans erreur Trello.
- Activation distante encore à valider : publication ciblée, secrets, export d’état privé et passage de responsabilité. Aucune tâche Windows ni politique de quarantaine modifiée.
- Détails : `docs/DIAGNOSTIC_RAPPORTS_2026-10-23.md`.

# Relais GitHub — validation distante du 23 octobre 2026

- Secrets chiffrés et dépôt privé configurés ; 12 quarantaines, dates et reprises migrées sans réinitialisation, 355 sauvegardes exactes attestées, quatre versions conservées bloquées.
- Deux exécutions GitHub Actions réussies : `39951783972`, `39952015467`. Trois pièces jointes complètes par run, relues sur Discord ; 71 cartes analysées sans erreur.
- Persistance vérifiée entre les runners et empreinte métier inchangée. Aucun traitement réel Cloudinary/Trello appliqué et aucune tâche Windows modifiée.
- Activation quotidienne et transfert de responsabilité encore en attente de validation après présentation des résultats.
- Preuves : `docs/VALIDATION_ACTIONS_2026-10-23.md`.

# Activation avec sauvegarde permanente — 23 octobre 2026

- Relais Windows conservé pour transferts confirmés et sauvegarde des originaux dans `clikergame_avec_image`, avec arborescence et archives des versions.
- Chemin Python/Node unifié, ancienne version vérifiée avant remplacement, attente du verrou partagé ajoutée.
- Tests de sauvegarde réussis en local et sur Actions (`39956985759`) ; contrôle réel : 481 images, aucune absente ni modifiée.
- Passage coordonné à `ownership=hybrid` autorisé, 12 quarantaines et reprise Trello conservées ; suppression après sept jours exclusivement sur Cloudinary avec preuve de sauvegarde exacte.
- Tâches Windows inchangées ; production GitHub activée pour le créneau quotidien de 20 h Europe/Paris.

# Nettoyage et documentation — 23 octobre 2026

- Copies ponctuelles du code distant, scripts d’installation de migration devenus inutiles, cache Python et ancienne copie de l’agent retirés ; états, journaux utiles et preuves conservés.
- Ancien export `arborescence.txt` retiré : le README contient désormais l’arborescence régénérée et les poids actuels.
- README et générateur alignés sur le relais actif et la sauvegarde permanente `.versions` ; raccourci manuel raccordé au lanceur Windows partagé.
- Images, futures créations, sauvegardes des joueurs et sauvegarde permanente intactes. Aucun push automatique.

# Coloriage des lapins — révision 166

- Fond transparent ou fond uni relié aux bords exclu des portraits à colorier ; les grandes scènes conservent leurs décors.
- Pas de numéros ni de cases à peindre dans le fond ; progression et sélection automatique des couleurs limitées au lapin.
- Anciennes grilles conservées avec leurs couleurs et cases déjà peintes ; le masque du fond est ajouté sans réinitialisation.
- Images originales et sauvegardes JSON locales inchangées.

# Autosauvegardes sur disque et rangement — révision 167

- [x] Copie des trois Petits nids dans le dossier de sauvegardes autorisé par le joueur ; trois emplacements réservés, date et heure conservées, fichiers manuels préservés. Repli navigateur explicite lorsque l’accès disque n’est pas disponible.
- [x] Diagnostics et références rangés dans `docs/`, export Trello dans `docs/exports/`, notebook dans `tools/notebooks/` ; arborescence README régénérée. Images, futures créations et sauvegardes existantes conservées.
- [ ] Anti-triche fiable : nécessite un serveur de validation et une politique de reprise des anciennes sauvegardes. Le jeu statique ne peut pas empêcher un joueur de modifier ses données locales. Voir `docs/SAUVEGARDES_JOUEURS.md`.

# Sauvegardes datées — révision 168

Les noms des trois Petits nids sur disque portent désormais leur date et heure de capture. Les exports manuels téléchargés sont également horodatés. La rotation confirme les nouvelles copies par relecture avant de retirer les anciens instantanés reconnus ; les fichiers manuels restent conservés. Tests de rotation, migration des anciens noms, échec d’écriture, permissions et compatibilité des anciennes parties réussis.

# Bilans détaillés indépendants — 24 octobre 2026

Corrections publiées : conservation immédiate du bilan de chaque étape, isolation des exceptions Cloudinary/Trello et secours détaillé en lecture seule. Validation GitHub `40130390562` réussie, trois pièces jointes complètes relues sur Discord et empreinte métier inchangée. Le run automatique `40130615438` a également envoyé ses trois vrais bilans à 22:40 le 24 octobre. Les sauvegardes et états ne sont pas réinitialisés. La ponctualité autour de 20 h reste non démontrée : l’événement attendu à 20:07 a été créé à 22:37. Le GIF d’ouverture sans URL reste en erreur, sans bloquer Trello ni les rapports. Voir `docs/DIAGNOSTIC_PLANNING_ACTIONS_2026-10-24.md`.

# Présentation des bilans Discord — 24 octobre 2026

Résumés lisibles directement dans les salons Bilan, Cloudinary et Trello, avec date/heure Paris, statut propre à chaque traitement, compteurs, erreurs expliquées et actions nécessaires. Les transferts Windows historiques sont séparés des opérations distantes ; les quarantaines sont regroupées par échéance J-x. Les cartes Trello inchangées et les inventaires restent dans les pièces jointes intégrales. Découpage sans perte des informations essentielles en cas de dépassement de la limite Discord ; pièces jointes envoyées une seule fois et confirmations conservées. Aperçu testé sur l’exécution automatique `40130615438`, sans rejouer de traitement ni envoyer de message. Voir `docs/APERCU_RAPPORTS_DISCORD.md`. Modifications locales de présentation uniquement, non publiées.

# Listes nominatives Cloudinary — 25 octobre 2026

Le message Cloudinary liste toutes les images en quarantaine (nom, J-7 à J-0, échéance originale), les suppressions réellement confirmées pour l’exécution et les blocages avec leur raison précise. Les nouveaux envois et remplacements sont séparés et appuyés par des reçus conservés dans le manifeste privé, y compris après une passe partiellement échouée. Les confirmations Discord mémorisent les versions annoncées ; une annonce incertaine n’est pas répétée comme un nouvel envoi. Les anciens bilans confirmés servent de frontière historique ; les anciennes données sans reçu ne sont pas transformées en nouveaux transferts. Listes réparties sans perte sur plusieurs messages, une seule pièce jointe technique complète. Métadonnées de rapport seulement : aucun changement aux règles de suppression ni à la sauvegarde permanente. Tests simulés et aperçu réel dans `docs/APERCU_RAPPORTS_DISCORD.md`. Modification locale, non publiée.

