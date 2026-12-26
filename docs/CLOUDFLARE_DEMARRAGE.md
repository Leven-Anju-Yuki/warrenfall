# Démarrage Cloudflare pour Warrenfall

## Compte à créer

Ouvrir [l'inscription Cloudflare](https://dash.cloudflare.com/sign-up). Le titulaire choisit son mode de connexion, son mot de passe si nécessaire, valide les conditions et confirme son adresse. Ces étapes restent manuelles. Aucun abonnement payant n'est activé par le code du projet.

Après connexion, utiliser la partie destinée aux développeurs, **Workers & Pages**, puis **D1** pour la base. Il n'est pas nécessaire de transférer un nom de domaine ni de modifier les DNS du jeu pour commencer. Garder la formule **Workers Free** pendant les essais.

## Périmètre prévu

- Le jeu reste sur son adresse GitHub Pages actuelle : les sauvegardes locales dépendent de cette origine. Un changement de domaine ne doit pas être présenté comme une migration automatique des parties.
- Le service distant conserve les abonnements consentis, les échéances et les reçus de notifications. Il ne reçoit pas les sauvegardes complètes ni le contenu des butins.
- Les notifications de début de période et de retour d'exploration restent optionnelles. Pas de notification d'autosauvegarde. La désactivation doit annuler les échéances à venir.
- Les achats réels restent fermés jusqu'au raccordement d'une identité récupérable, du portefeuille serveur et de Google Play.

Le service Python présent dans `services/notification_server.py` est une préparation locale. Il ne se déploie pas tel quel dans Workers : l'adaptateur HTTP, la persistance D1 et la planification doivent être portés et testés avant d'indiquer une URL dans `notifications-config.json`.

## Données et déploiement

Conserver la base locale et ses copies. Commencer par une base D1 de test vide et des migrations additives ; ne pas exporter automatiquement les données privées existantes. Vérifier les transactions, les conflits de révision, la reprise après interruption, les appels OneSignal idempotents, les quotas, les délais réseau et le désabonnement avant la production.

Les clés OneSignal et les identifiants de service restent des secrets serveur. Aucun secret dans Git, le JavaScript public, le fichier de configuration du jeu ou les sauvegardes. Une URL publique ne doit être configurée dans le jeu qu'après une recette réussie, notamment sur téléphone avec le jeu fermé.

## Limites du gratuit

Les offres gratuites ont des plafonds. Au contrôle du 26 décembre 2026, Workers Free comprend 100 000 requêtes par jour et D1 Free 5 Go de stockage total, avec des plafonds quotidiens de lectures et d'écritures. Un dépassement de D1 Free peut bloquer les requêtes. Prévoir des messages d'erreur et une reprise sans doublon ; ne jamais basculer automatiquement vers une offre payante.

Sources : [tarification Workers](https://developers.cloudflare.com/workers/platform/pricing/), [tarification et comportement des limites D1](https://developers.cloudflare.com/d1/platform/pricing/). Vérifier ces pages avant un changement d'offre.
