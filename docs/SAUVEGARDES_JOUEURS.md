# Sauvegardes des joueurs

La partie courante et les trois « Sauvegardes du terrier » restent dans le navigateur. Pour obtenir aussi trois fichiers JSON sur disque, ouvrir Sauvegardes, choisir ou reconnecter le dossier « Lapinous sauvegarde » et autoriser l’écriture. Les copies existantes sont recopiées à la connexion du dossier ; les suivantes à chaque nouvel instantané, toutes les cinq minutes pendant le jeu. Les trois fichiers portent le numéro du nid et sa date de capture, par exemple `warrenfall-petit-nid-auto-1-24-10-2026_18h30-15-123.json`. Le numéro 1 est le plus récent. Le JSON conserve aussi la date précise et son équivalent ISO. Les exports manuels téléchargés portent également la date et l’heure dans leur nom ; le menu du dossier affiche la date de modification des fichiers.

Les anciennes copies automatiques sont retirées uniquement après écriture et relecture confirmée des nouvelles. Les anciens noms fixes sont reconnus pour la migration. Le nettoyage se limite aux noms réservés contenant les métadonnées d’une sauvegarde du terrier ; les fichiers manuels et les fichiers illisibles restent conservés. En cas d’écriture interrompue, les copies précédentes sont préservées.

Un navigateur sans accès aux dossiers conserve les copies dans son stockage ; l’export manuel reste nécessaire pour obtenir un fichier. Une fermeture brutale peut interrompre une copie disque ; la copie du navigateur reste disponible. Les notifications distinguent les deux emplacements.

## Emporter sa partie sur un autre appareil

La disquette propose **Partager / envoyer par mail**. Le jeu prépare le même fichier JSON portable que le bouton Exporter, à partir de la partie courante. Sur un appareil compatible, le menu de partage du système permet de choisir sa messagerie et de s'adresser le fichier à soi-même. Sinon, le JSON est téléchargé et le joueur le joint lui-même à son mail. Une annulation ne télécharge rien et ne change pas la partie. Le jeu n'envoie aucun mail automatiquement et ne demande pas l'adresse du joueur.

Sur l'autre appareil, télécharger la pièce jointe et utiliser **Importer une sauvegarde**. Contrôler sa date et sa progression. Avant chaque nouveau changement d'appareil, refaire un export depuis l'appareil utilisé en dernier. Cela permet de jouer dans les transports sur téléphone puis à la maison sur ordinateur. Il s'agit d'un transfert manuel : les copies ne se fusionnent pas et ne se synchronisent pas automatiquement.

Dans la disquette, le tiroir **Sauvegardes du terrier et copies manuelles** rend à nouveau accessibles les instantanés du navigateur. Les trois copies automatiques tournent entre elles, tandis que les copies manuelles suivent leurs règles existantes. Charger un instantané reprend son état historique, sans y ajouter les actions réalisées après sa capture.

Le tutoriel conserve les explications détaillées sur la reprise automatique, les trois instantanés, les fichiers hors navigateur et les limitations des dossiers sur téléphone. Il ajoute un parcours de transfert entre appareils. Une fermeture brutale ou l'effacement des données du site peut toujours faire perdre les modifications qui n'ont pas été enregistrées : garder un export indépendant avant une opération importante.

Tests : `node tools/test-save-sharing.mjs`, `node tools/test-load-save-commit.mjs` et `node tools/validate-agility-sharing.cjs`. Les profils et fichiers sont synthétiques. Aucun mail réel n'est envoyé.

## Protection contre les modifications

Le jeu est statique et s’exécute chez le joueur. Un fichier local, même chiffré ou muni d’une somme de contrôle calculée dans le navigateur, ne garantit pas une progression authentique. Les anciennes sauvegardes restent acceptées pour préserver les parties. Aucune protection anti-triche fiable n’est prétendue ici.

Pour interdire réellement l’ajout d’objets : comptes authentifiés, progression et récompenses validées sur un serveur, signatures avec une clé uniquement sur ce serveur et politique explicite d’import des anciennes parties. Cette infrastructure reste à définir et à déployer ; aucun secret ne doit être placé dans le JavaScript public.
