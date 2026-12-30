# Maintenance Ébénénews 72.8 — 30 décembre 2026

## Résumé
Inspection réelle du dépôt GitHub, du site public, du projet Val Town et de ses endpoints. Aucun changement de code de production n'a été publié pendant ce passage : le backend Val Town est en lecture seule depuis le 10 décembre 2026 et l'interface active contient encore la lecture automatique des flashs. Une modification non testable serait risquée.

## Dépôt GitHub
- Dépôt : https://github.com/antoninleturgie-arch/ebenenews-radio
- Dernier commit inspecté : `596740fd8d636493c01b362ac9dbe09787ea7d87` — « Améliore le multijoueur : collisions entre karts joueurs », daté du 30 décembre 2026.
- Le fichier `radio.html` a été inspecté. Il masque `#newsSection`, mais conserve des liens vers l'administration et les jeux.
- Le chargement de GitHub Pages par le navigateur de consultation a échoué ; l'état d'affichage du site public n'est donc pas confirmé.

## Val Town
Projet identifié : `ninjantox/ebenenews-radio`.
- 12 fichiers à la racine, branche principale `main`, version de projet 192.
- Dernière mise à jour des fichiers principaux : 1er décembre 2026.
- Variable `EBENE_ADMIN_PASSWORD` listée, non vide. Sa valeur n'a pas été lue.
- Aucun groupe de variables partagé n'est attaché au projet.
- 9 objets Blob recensés : 3 fichiers MP3 de soumission auteur, plusieurs petites entrées de comptes/tokens et `radio/state.json`. Le contenu des entrées privées n'a pas été lu.
- 16 tables SQLite, dont `users`, `content`, `author_submissions`, `radio_site_visits`, `radio_listener_sessions`, `radio_author_listening`, `radio_live_messages`, `scheduled_announcements`, `admin_sessions` et `user_sessions`.

### Endpoints testés
- Page `/site` : HTTP 200.
- Catalogue `/api/content` : HTTP 200 ; 3 titres, programme vide, annonces automatiques présentes.
- `/api/broadcast` : HTTP 200 ; 10 actualités renvoyées dans le corps de réponse.
- `/api/admin/stats` sans session : HTTP 403, `admin_required`.
- `/api/account/me` sans session : HTTP 401, `unauthorized`.
- Endpoint du chat : HTTP 200.
- État du contrôle direct : HTTP 200, direct à l'état `off`.

### Problème confirmé : flashs automatiques encore actifs dans l'ancienne interface
La réponse HTML de `/site` contient une rubrique « Actualités », un programme de flashs horaires et une fonction `radioAutomation()` qui appelle `speechSynthesis.speak()` au changement d'heure. Cela contredit la demande de ne pas afficher ni lire les informations pendant la musique. L'API continue aussi de renvoyer les actualités.

Le fichier source Val Town n'a pas pu être lu par le connecteur pendant ce passage (lecture retournée vide), et la plateforme est en lecture seule depuis le 10 décembre. Aucune modification du backend n'a donc été tentée.

## Comptages SQLite (requêtes COUNT en lecture seule)
- users : 4 lignes
- content : 3 lignes
- radio_site_visits : 8 lignes
- radio_listener_sessions : 9 lignes
- radio_author_listening : 0 ligne
- radio_live_messages : 10 lignes

Ces valeurs sont des lignes stockées, pas des visiteurs uniques, ni des auditeurs simultanés. Les statistiques d'écoute par auteur ne sont pas encore alimentées.

## Sécurité
- Les routes de statistiques admin et de compte refusent les requêtes sans session (403 et 401).
- La page HTML `/admin` répond HTTP 200, mais son script contrôle le rôle administrateur avant d'afficher l'application. L'accès aux données protégées est refusé sans session.
- La connexion administrateur avec une session valide n'a pas été testée.
- Le secret n'a pas été consulté ni modifié.

## Migration et sauvegarde
Val Town annonce l'arrêt de ses services le 10 janvier 2027 ; le code est en lecture seule depuis le 10 décembre 2026. Source officielle : https://www.val.town/ et https://docs.val.town/migration

L'inventaire SQLite et Blob n'est pas une sauvegarde. Aucun export complet hors de Val Town n'a été créé ou vérifié pendant ce passage. Les médias, comptes, tokens, hachages et autres données privées ne doivent pas être copiés dans ce dépôt public.

## Priorités
1. **Critique :** réaliser une sauvegarde privée/export complet de SQLite et des 9 objets Blob, puis vérifier les sommes de contrôle et la restauration.
2. **Critique :** sauvegarder les 12 fichiers sources et préparer le backend de remplacement.
3. Corriger l'ancienne interface `/site` pour supprimer l'affichage et la synthèse vocale automatiques des flashs, sans supprimer les actualités de la base.
4. Vérifier la connexion admin avec une vraie session et tester l'isolation des données auteur.
5. Mettre en place un vrai transport audio permanent ; l'endpoint de contrôle indique seulement un état de session et le code d'administration précise que le son n'est pas transmis.
6. Alimenter le programme musical et le catalogue serveur.
7. Vérifier le site GitHub Pages et tester les jeux sur mobile et ordinateur.

## Changements de production
Aucun code, compte, contenu, média, secret, programme ou endpoint de production n'a été modifié. Ce document est une trace d'audit non destructive.
