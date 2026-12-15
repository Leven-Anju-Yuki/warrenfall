# Diagnostic des automatisations Warrenfall

## Reprise autorisée du 14 décembre 2026

- L'exécution du 10 décembre `48502097491` attend encore 600 secondes le même verrou Windows historique. L'état relu le 14 décembre confirme ce propriétaire, sans date de bail permettant une reprise automatique sûre.
- Après autorisation humaine, contrôle des processus et tâches Windows : tâche images prête, ancien bilan indépendant désactivé ; aucune tâche modifiée. Les neuf tests de récupération passent.
- Reprise avec `state_admin.py recover-windows`, propriétaire et révision exacts, verrou noyau local et écriture CAS. Copie datée privée : `.cloudinary-local/recovery/20261214T143732Z-before.json`. Révision avant : `20f75d02f535e144c116940add7edc46950c1434` ; après : `c752bf99d5e56d38206389d344decd3f3c0b73e3`.
- Comparaison intégrale après lecture distante : seules la libération du verrou et l'entrée d'audit changent. Quarantaines, attestations, opérations, notifications et points de reprise inchangés.
- Workflow public actif, indicateurs `WARRENFALL_HYBRID_ENABLED` et `WARRENFALL_HYBRID_APPLY_VALIDATED` à `true`. Rattrapage `workflow_dispatch`, mode `appliquer` : https://github.com/Leven-Anju-Yuki/warrenfall/actions/runs/49311459703 . Tests et job daily terminés avec succès, cycle confirmé avec zéro erreur, verrou final nul. Le secours n'a pas réexpédié les rapports.
- Vérification directe des messages Discord par lecture des webhooks, pas seulement des reçus internes : bilan à 15:43:59 Paris (`1582045498221789184`, `bilan.md`, 1 101 265 octets), Cloudinary à 15:44:10 (`1582045542337478677`, `images.md`, 553 888 octets), Trello à 15:44:19 (`1582045580425695284`, `trello.md`, 573 848 octets). Résumés lisibles présents, pièces jointes confirmées, aucun renvoi de test.
- État durable après traitement : révision `9c3ac173de11cbb19386b4f54008e2070f5d450c`, cycle `catchup:49311459703`, les trois canaux `sent`, résumés complets. Cloudinary : 360 ressources contrôlées. Preuves privées : `.cloudinary-local/recovery/catchup-proof.json` et `catchup-daily.log`.
- La réussite manuelle valide la chaîne réelle, pas la ponctualité du cron : le prochain cycle automatique et le prochain relais Windows doivent encore confirmer leur fonctionnement. Le dernier transfert Windows enregistré reste le 1er décembre ; aucun transfert local fictif n'est annoncé par ce rattrapage distant.
- Le jeton d'état a accès au contenu privé mais reçoit HTTP 403 pour l'historique Actions privé. Les contrôles et le lancement publics utilisent la connexion Git existante sans exporter ses identifiants.

## Incident vérifié le 8 décembre 2026

Les journaux complets des runs `46915965189` et `48001972640` montrent le même arrêt :
`Relais encore verrouillé après attente ; aucun traitement concurrent lancé.`
Il s'agit de l'attente de 600 secondes dans `wait_for_state`, pas du timeout du job
Actions (40 minutes), ni d'un appel Cloudinary ou Trello qui dure dix minutes.
Le run `46915965189` porte dans l'API la date du 2 décembre à 15:33 UTC,
malgré sa désignation comme incident du 3 décembre dans la demande.

Même panne dans les runs intermédiaires `47192558899`, `47462902291`,
`47590058966` et `47726801897`. Les succès des autres créneaux cron
correspondent au passage du schedule-gate ; ils ne prouvent pas un traitement métier.
Les simulations impriment également des confirmations Discord fictives : seule
l'étape métier/envoi du job daily constitue une preuve d'envoi réel.

Le verrou distant appartient à
`windows:d3d2d6a1-7484-40e4-be19-262a2a823234`.
L'historique privé montre son acquisition le 1er décembre à 19:00:28 UTC, puis
un enregistrement des résultats à 19:00:46 UTC, sans libération ultérieure.
Le journal Windows du même jour confirme une synchronisation réussie,
puis un échec générique du relais avant le signal du bilan. Le dernier signal
`report-request.json` date du 30 novembre. Le point d'échec est donc la fin de
publication/libération du relais, après persistance des résultats.
L'ancien journal masque l'exception : son HTTP initial éventuel ne peut pas être
reconstitué honnêtement. Les diagnostics nouveaux conservent le type, fichier,
ligne et les messages normalisés du stockage, jamais les clés ou webhooks.

Le 8 décembre, contrôles réels en lecture seule : Cloudinary HTTP 200
(499/500 appels disponibles à ce moment), Trello HTTP 200, les trois webhooks
Discord HTTP 200. Une panne d'authentification actuelle ou une saturation de quota
n'explique donc pas ces échecs avant acquisition du verrou.

## Vérification métier non destructive

Les originaux permanents ont été lus sans modification : 375 attestations
SHA-256 exactes, une version bloquée, aucun conflit entre les versions locales
et distantes. Ce nombre concerne l'historique des versions, pas seulement les
images actuellement utilisées par le jeu.

Un second contrôle a exécuté les collecteurs sur les API réelles en interdisant
TOUTES les mutations réseau : 762 ressources Cloudinary lues en deux pages,
83 cartes Trello analysées, génération des trois rapports complets. L'état
distant et son SHA sont strictement identiques avant/après. Aucune suppression,
aucun transfert, aucun déplacement Trello et aucun envoi Discord dans ce contrôle.
L'erreur de politique suspendue dans ce rapport est volontaire : la suppression
était neutralisée pour cette vérification seulement.

Les preuves privées sont dans `.cloudinary-local/incident-december/` : journaux
par run, index, instantané d'état, contrôle des services, export SHA-256 et rapports
`real-readonly/`. Ne pas publier ces fichiers ni leur contenu technique brut.

## Règles de reprise

* L'état privé GitHub reste la source de vérité ; aucun reset ni cache Actions.
* Les écritures restent conditionnées au SHA lu (CAS). Une révision concurrente
  interdit l'écrasement et toute mutation métier suivante.
* Un échec de libération conserve le propriétaire en mémoire pour permettre une
  nouvelle tentative et une réconciliation après réponse ambiguë.
* Un verrou Actions nouveau contient le dépôt et l'identifiant du run. Reprise
  automatique seulement si l'API authentifiée confirme `status=completed` pour
  ce run exact. API indisponible, droits insuffisants ou run actif : refus.
* Le relais Windows conserve un reçu privé et tient un verrou noyau local.
  Au redémarrage, il peut reprendre SON ancien propriétaire après interruption
  pendant l'acquisition ou la publication. Un autre PC n'est jamais repris.
  Le reçu du code de sortie de Node permet alors de reprendre uniquement l'export
  et sa publication, sans rejouer la synchronisation déjà terminée.
* Une interruption pendant Node reste bloquée : la mort de Python ne prouve pas
  l'arrêt du fils. Vérifier les processus et les journaux avant reprise humaine.
  Il n'existe pas d'expiration arbitraire au bout de dix minutes ou sept jours.
* Les anciennes générations de verrous sans reçu nécessitent une reprise unique
  explicitement vérifiée. `state_admin.py recover-windows` exige propriétaire,
  SHA exact, validation humaine et confirmation d'arrêt Windows. Il conserve
  un instantané préalable et un historique de reprise, sans toucher aux données
  métier. Refaire le contrôle des processus juste avant cette commande.

Exemple (ne pas remplacer le SHA par une valeur ancienne ou forcer un conflit) :

```powershell
python -B tools/automation/state_admin.py recover-windows `
  --expected-owner windows:IDENTIFIANT_VERIFIE --expected-sha SHA_LU_JUSTE_AVANT `
  --windows-owner-stopped --simulations-approved
```

## Chaîne et protections à conserver

Une seule tâche Windows active pour les images, à 20 h Europe/Paris :
`Lapinous - Images Cloudinary 20h`, via `tools/run-image-schedule.ps1`.
Elle synchronise, sauvegarde les originaux et leurs sous-dossiers dans
`C:\Users\flori\Desktop\clikergame_avec_image`, puis signale Actions.
Aucune suppression automatique dans ce dossier. Le cloud ne peut pas effectuer
de transfert depuis un PC éteint ; il utilise uniquement les attestations déjà
persistées. La tâche d'ancien bilan séparé était déjà désactivée lors du contrôle ;
aucune tâche n'a été créée, supprimée ni modifiée pendant ce diagnostic.

Les crons publiés `7 18 * * *` et `7 19 * * *` sont filtrés pour 20:07
Europe/Paris selon été/hiver. Le relais déclenche immédiatement après la synchro,
le cron sert de rattrapage. L'historique confirme des événements `schedule`, mais
aussi des démarrages très retardés. GitHub ne garantit pas une minute d'exécution :
un succès manuel ne prouve jamais un départ automatique à 20 h.

Quarantaine Cloudinary : sept jours inchangés, sauvegarde exacte attestée,
identité distante et SHA-256 contrôlés avant DELETE. Les intentions de DELETE
sont persistées avant l'appel ; une absence après interruption est réconciliée,
sans second DELETE à l'aveugle. Même règle pour les intentions Trello.

Les trois bilans sont indépendants pour les erreurs métier ordinaires.
Une persistance non confirmée arrête les mutations pour la sécurité ; le secours
peut lire, expliquer la cause et envoyer les autres bilans. Chaque rapport de
secours inclut maintenant le propriétaire du verrou et la cause normalisée.
Une panne Discord sur un canal n'empêche pas de tenter les deux autres.
Les reçus `sent` et les envois ambigus restent dédupliqués ; les bilans préparés
du même cycle sont repris sans rejouer les traitements métier.

## Tests et critères avant de déclarer la production réparée

```powershell
python -B -m unittest discover -s tools/automation -p 'test_*.py' -v
node tools/test-permanent-backup.mjs
```

`test_lock_recovery.py` reproduit le verrou réel, un état de 8 Mo, les 600 s
en temps virtuel, une libération échouée, un conflit CAS, un ancien runner actif,
un refus API et un sous-processus dont l'arrêt n'est pas prouvé.
La suite compl?te a pass? 127 tests ; les neuf tests cibl?s de reprise ont
?galement pass? apr?s le dernier renforcement du re?u par ordinateur.
Les tests existants couvrent les erreurs indépendantes, les pièces jointes,
la déduplication, les dates de quarantaine et les suppressions après crash.

Le code de reprise est publié sur main dans `b2ba736` (pointe distante vérifiée
le 8 décembre). Le présent diagnostic accompagne la publication suivante des icônes.
Aucune libération du verrou de production ni exécution métier de rattrapage n'a été
effectuée pendant ces contrôles. La publication du code ne prouve pas une reprise.
La validation finale doit encore reprendre le verrou après nouvelle vérification
d'arrêt, puis exécuter le workflow distant contrôlé.
Vérifier les opérations déjà journalisées, les trois reçus Discord
avec pièces jointes, le SHA d'état après exécution et un second passage sans doublon.
Contrôler ensuite le prochain événement automatique : ne pas annoncer un horaire
garanti ou une production opérationnelle sur la base de seuls tests locaux.
