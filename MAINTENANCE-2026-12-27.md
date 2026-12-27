# Maintenance Ébénénews 72.8 — 27 décembre 2026

## Résumé
Inspection du dépôt, du backend Val Town, de la base SQLite, du stockage Blob et des pages GitHub Pages. Aucun secret ni contenu de compte n'a été exporté. Aucune modification du backend de production n'a été effectuée.

## Dépôt
- Dernier commit de code repéré : `1990942c84691843673c20970b9d3c82c7c65cb3` — validation d'identité multijoueur et classement en direct.
- `radio.html` contient toujours un lecteur de bibliothèque avec commandes personnalisées, ainsi qu'un lecteur direct masqué tant qu'une URL de flux n'est pas configurée.
- Le lecteur de flux permanent reste indisponible : l'API Broadcast Control annonce `audioTransport: not-configured`.
- Le code HTML conserve `#newsSection{display:none!important}`, mais l'API publique renvoie encore des annonces `auto-news`. Les annonces ne sont donc pas supprimées du backend ; leur exposition dans l'API est à revoir.
- Le site GitHub Pages (accueil, radio et jeux) n'a pas pu être ouvert par l'outil de consultation. Cela ne permet pas de conclure que le site est hors ligne.

## Backend Val Town
Projet : `ninjantox/ebenenews-radio`, branche `main`.
- 12 fichiers recensés : 4 endpoints HTTP, 1 tâche intervalle et 7 scripts/tests.
- 8 branches recensées.
- 16 tables SQLite applicatives ou système recensées, plus `sqlite_sequence`.
- 9 blobs recensés : 3 fichiers audio de soumission auteur (environ 12,98 Mo cumulés), 5 objets de données de comptes/listeners et 1 état radio. Les clés de blobs et les données de compte ne sont volontairement pas recopiées dans ce rapport.
- Le fichier `radio/state.json` indique le mode `music`, avec un programme alternant les types `flash` et `music`. Cette programmation doit être vérifiée avant tout changement ; aucun blob n'a été modifié.
- Variable `EBENE_ADMIN_PASSWORD` présente et non vide selon les métadonnées. Sa valeur n'a pas été lue.

## Tests HTTP sans session
| Route | Résultat |
|---|---:|
| `GET /api/content` | HTTP 200 |
| `GET /api/admin/stats` | HTTP 403 `admin_required` |
| `GET /api/account/me` | HTTP 401 `unauthorized` |
| `GET /api/author/stats` | HTTP 401 `login_required` |
| Endpoint chat | HTTP 200 |
| Endpoint Broadcast Control | HTTP 200, mais transport audio non configuré |

Le refus des appels anonymes est confirmé. La connexion administrateur avec une session valide n'a pas été testée.

## Comptages SQLite en lecture seule
- users : 4
- content : 3
- author_submissions : 3
- radio_site_visits : 8 lignes agrégées
- radio_listener_sessions : 9 sessions enregistrées
- radio_live_messages : 10 messages
- admin_sessions : 5 sessions enregistrées
- user_sessions : 2 sessions enregistrées

Ces nombres sont des lignes stockées, pas des visiteurs uniques ou des auditeurs simultanés. Aucune donnée sensible des lignes n'a été lue.

## Sauvegarde : état réel
- Schéma SQLite inspecté.
- Inventaire des fichiers et des blobs effectué.
- **Aucun export complet SQLite n'a été créé.**
- **Aucun des 9 blobs n'a été copié hors de Val Town.**
- Les 12 sources Val Town ne sont pas encore archivées dans une sauvegarde indépendante.
- Ne pas considérer cet inventaire comme une sauvegarde.

Le connecteur permet des lectures SQL et Blob, mais aucun export complet de base en un seul fichier n'a été identifié dans les actions disponibles. Un export hors plateforme doit encore être réalisé et vérifié avant l'arrêt annoncé.

## Priorités
1. Critique : exporter SQLite, les médias et les 12 fichiers dans un emplacement privé hors Val Town ; vérifier tailles et comptages.
2. Critique : préparer le backend de remplacement hors production (Cloudflare Workers + D1 + R2 est la piste la plus proche fonctionnellement).
3. Haute : tester la connexion admin réelle et l'isolation auteur avec sessions de test autorisées.
4. Haute : traiter les annonces `auto-news` exposées dans l'API et le planning `flash`, en respectant la consigne de ne pas afficher les informations sur la page radio.
5. Haute : configurer et tester un vrai transport audio.
6. Moyenne : enrichir le catalogue serveur et le programme musical.

## Références officielles
- https://docs.val.town/migration
- https://docs.val.town/migration/where-to-migrate
- https://blog.val.town/winding-down
