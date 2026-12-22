# OneSignal — Warrenfall

## État de la configuration

Application créée dans l'organisation FleurCode, formule gratuite choisie par
la propriétaire. La plateforme Web a été enregistrée depuis le tableau de bord
avec l'intégration **Custom code**, le nom Warrenfall et l'origine HTTPS
`https://leven-anju-yuki.github.io`.

Les identifiants publics sont conservés dans `notifications-config.json`.
Ce fichier ne contient aucune clé API privée. `enabled: true` permet le
connecteur sur l'origine de production après publication. Le connecteur reste
inactif sur les autres origines et ne charge le SDK qu'après consentement,
ou au retour d'un utilisateur déjà abonné et autorisé. Aucun envoi réel n'a
été validé sur téléphone à ce stade.

## Protéger la PWA et les sauvegardes

Le fichier `push/onesignal/OneSignalSDKWorker.js` est réservé aux notifications.
Le SDK est initialisé par `assets/js/phone-push.js` avec le chemin et la portée du fichier de
configuration. Le chemin est relatif à la racine du domaine, et inclut donc
`warrenfall/`. La portée ne contient aucune page du jeu.

Ne pas remplacer `sw.js`, ne pas désinscrire le worker PWA, ne pas effacer
IndexedDB, localStorage ou les sauvegardes pour installer les notifications.
Ne pas recopier le snippet par défaut du tableau de bord tel quel : son worker
à la racine ne correspond pas à cette installation GitHub Pages.

Référence : https://documentation.onesignal.com/docs/en/onesignal-service-worker

## Étapes restant à valider

1. Raccordement local effectué au bouton volontaire de notifications du jeu.
   Aucune demande de permission au chargement. La confirmation attend un
   identifiant d'abonnement OneSignal et l'état optedIn. Le SDK ne reçoit pas
   les carottes, objets, identités de partie, exports ou données d'exploration.
2. Worker et connecteur d'abonnement publiés au commit a3c6dc3. Déploiement
   GitHub Pages réussi et HTTP 200 vérifiés pour les six ressources concernées.
   La recette publique avec une partie synthétique conserve monnaie et inventaire.
3. La propriétaire active les notifications sur son téléphone de test. Vérifier
   une réception réelle jeu fermé avant de déclarer le service fonctionnel.
4. Relier la planification des retours d'exploration à un service distant durable.
   GitHub Pages héberge les fichiers statiques ; il ne remplace pas ce service.
   Un calendrier local au navigateur n'est pas une garantie jeu fermé.
   Le service durable et le client existent maintenant en local ; voir
   `docs/SERVICE_NOTIFICATIONS.md`. `schedulerUrl` reste vide en attendant
   l'hébergement HTTPS et la clé privée. Le transport déclare donc encore
   `scheduleReady: false` : aucun programme de retours n'est envoyé en production.
5. Valider consentement, désactivation, catégories, absence de doublons et absence
   d'envoi pour les autosauvegardes. Ne transmettre aucune sauvegarde complète.

Les confirmations de paiement par courriel demandent une configuration d'envoi
distincte et une confirmation serveur du paiement. Le canal courriel n'est pas
configuré à ce stade. Ne jamais placer la clé API OneSignal dans le dépôt public.

## Vérification reproductible

Depuis la racine du dépôt :

```text
node tools/test-phone-push.mjs
node tools/test-important-notifications.mjs
node tools/validate-phone-push.cjs
node tools/test-load-save-commit.mjs
```

Le test navigateur utilise Playwright installé dans
`.cloudinary-local/mobile-check/node_modules`. Il utilise des profils jetables,
des données synthétiques et un fournisseur simulé. Il n'envoie aucune notification
réelle et ne prouve pas une réception sur un téléphone physique. Deux tailles
de fenêtre sont vérifiées : 915 × 412 et 1280 × 800.

Les tests reproduisent le refus, la permission ignorée, le réseau en échec,
l'abonnement sans réponse ou sans identifiant confirmé, la désactivation,
le double chargement, la modification de programme pendant une requête,
l'erreur de planification suivie d'une nouvelle tentative, et l'isolation des
sauvegardes. Ils vérifient la portée distincte du worker, sans le désinscrire.

Le prochain test réel exige la publication autorisée des fichiers puis un
abonnement volontaire sur le téléphone. Envoyer ensuite un unique message
au seul appareil de test dans OneSignal, avec l'URL complète du jeu. Vérifier
la réception jeu fermé et la désactivation avant tout envoi aux joueurs.

## Données et futurs achats Google Play

OneSignal conserve les abonnements aux notifications par appareil. Le bouton
« Désactiver » du jeu appelle optOut puis enregistre la préférence séparément
de la partie. Il ne supprime ni les achats ni la progression. Ce désabonnement
aux notifications n'est pas la résiliation d'un éventuel abonnement payant.

Google Play Billing peut traiter les achats numériques de l'application Android
et Google envoie le reçu par courriel. Cela ne couvre pas automatiquement les
achats du site web, ni le crédit de carottes dans Warrenfall. Notre serveur
devra vérifier chaque achat auprès de Google avant tout crédit et traiter les
notifications de paiement, annulation et remboursement sans doublons.

La future base privée devra distinguer : identité stable de joueur, préférences
et consentements, liens aux abonnements OneSignal, achats vérifiés et journal
des crédits/remboursements. Un jeton d'achat ne doit permettre qu'un seul crédit.
Ne jamais conserver les numéros de carte. L'association d'une partie existante
à un compte et toute migration devront être explicites et réversibles ; cette
publication n'introduit aucune base, migration ou modification de sauvegarde.

Sources :
- https://developer.android.com/google/play/billing/backend
- https://support.google.com/googleplay/answer/2850369?hl=fr
- https://documentation.onesignal.com/docs/en/subscriptions
