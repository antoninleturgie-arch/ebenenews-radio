# Maintenance Ébénénews 72.8 — 31 décembre 2026

## Résumé

Audit effectué le 31 décembre 2026 à partir du dépôt GitHub, du site public, du projet Val Town et de sa base SQLite. Aucun changement de production ni aucune opération destructive n'a été effectué pendant ce passage.

## Dépôt GitHub

- Dépôt : https://github.com/antoninleturgie-arch/ebenenews-radio
- Dernier commit observé : `d752f982fd7893e549121477d868303102b8f0b4` — « Improve multiplayer clock synchronization and state validation » (31 décembre 2026, 08:24 UTC).
- Le fichier `radio.html` du dépôt masque bien `#newsSection` et indique que les actualités et annonces automatiques sont volontairement masquées sur la page radio.
- La page contient un lien vers le Studio Auteur et vers les jeux. Le lecteur direct permanent reste indiqué comme non configuré dans l'interface et nécessite une URL de flux dans `radio-config.js`.

## Site public

Les consultations automatiques de l'accueil, de `radio.html` et de `jeux.html` ont échoué avec une erreur d'accès de l'outil. Cela ne permet pas de conclure que GitHub Pages est indisponible. Le rendu dans un navigateur réel reste à vérifier.

## Val Town — état observé

Projet : `ninjantox/ebenenews-radio`.

- Code et accès HTTP publics.
- Branche `main`, version 192 ; 8 branches répertoriées.
- 12 fichiers à la racine.
- 9 objets Blob répertoriés, dont 3 fichiers MP3 de soumission auteur et des clés de session/compte. Aucun contenu sensible de ces objets n'a été lu.
- Une variable d'environnement stockée est répertoriée : `EBENE_ADMIN_PASSWORD`, non vide. Sa valeur n'a pas été consultée. Sa description la rattache à la publication des réponses administrateur dans le chat ; sa seule présence ne prouve pas que l'authentification administrateur fonctionne.

### API vérifiées

- `GET /site` : HTTP 200. L'HTML servi par Val Town présente encore une rubrique Actualités, le programme « Flash info toutes les heures » et une fonction de synthèse vocale déclenchée à l'heure pile.
- `GET /api/content` : HTTP 200 ; 3 morceaux, programme vide et annonces de type `auto-news`.
- `GET /api/radio-state` : HTTP 200 ; mode musique, prochain flash indiqué à 19:00, programmation alternant flash et musique toutes les 30 minutes.
- `GET /api/broadcast` : HTTP 200 ; 10 actualités renvoyées.
- `GET /api/admin/stats` sans session : HTTP 403 (`admin_required`).
- `GET /api/account/me` sans session : HTTP 401 (`unauthorized`).

Les contrôles anonymes sont donc refusés sur les deux API testées. La connexion avec une session administrateur valide n'a pas été testée.

### Base SQLite

Requêtes `COUNT(*)` en lecture seule :

| Table | Lignes |
|---|---:|
| users | 4 |
| content | 3 |
| author_submissions | 3 |
| radio_site_visits | 8 |
| radio_listener_sessions | 9 |
| radio_author_listening | 0 |
| radio_live_messages | 10 |

Ces nombres sont des lignes stockées, pas des visiteurs uniques, des auditeurs simultanés ou des durées d'écoute. La table `radio_author_listening` ne contient aucune ligne au moment du contrôle.

## Sauvegarde et migration

Aucune sauvegarde externe complète de SQLite et des 9 objets Blob n'a été créée ou vérifiée pendant ce passage. L'inventaire ne doit pas être confondu avec une sauvegarde. Les données privées, hachages, jetons et fichiers de soumission ne doivent pas être publiés dans le dépôt GitHub public.

La documentation officielle de Val Town indique que le code est passé en lecture seule le 10 décembre 2026 et que les applications doivent cesser le 10 janvier 2027 : https://docs.val.town/migration. La fenêtre restante au 31 décembre est de 10 jours.

## Changements réalisés

- Ajout de ce rapport d'audit au dépôt GitHub.
- Aucun changement au code radio, aux comptes, à la base, aux Blob, aux secrets ou aux endpoints de production.

## Priorités

1. **Critique** — créer et vérifier une sauvegarde hors Val Town de la base et des objets Blob, en conservant les données privées dans un stockage privé.
2. **Critique** — exporter les 12 fichiers sources et préparer le backend de remplacement avant le 10 janvier 2027.
3. Corriger la route Val Town `/site` afin qu'elle ne présente ni ne lise les flashs automatiques, sans supprimer les actualités de la base. Le code Val Town étant en lecture seule selon l'annonce officielle, cette correction doit être faite dans le backend de remplacement ou dans une interface publique maintenable.
4. Vérifier la connexion administrateur avec une session valide, sans lire, deviner ou réinitialiser le secret.
5. Mettre en place un vrai transport audio permanent.
6. Rendre les mesures d'écoute auteur effectives et vérifier l'isolation des données par rôle.
7. Vérifier le rendu GitHub Pages dans un navigateur réel et tester les jeux sur mobile.

