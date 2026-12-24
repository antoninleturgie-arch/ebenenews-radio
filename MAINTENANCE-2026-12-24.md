# Maintenance Ébénénews 72.8 — 24 décembre 2026

## État du dépôt

Inspection de la branche `main` et des fichiers `radio.html`, `jeux.html`, `README.md` et `MIGRATION-VAL-TOWN.md`.

Derniers commits observés :
- `f239b8b` — synchronisation pause/reprise multijoueur côté hôte.
- `8ce75ab` — classement multijoueur et commandes de course côté hôte.
- Les derniers changements de maintenance restent ceux du 23 décembre.

La page `jeux.html` contient quatre mini-jeux : quiz, mémoire, réflexes et code secret ninja. Les éléments du code sont présents ; aucun test navigateur mobile/desktop n'a été exécuté pendant ce passage.

## Val Town : inspection du 24 décembre 2026

Projet `ninjantox/ebenenews-radio`, branche `main` :
- 12 fichiers recensés.
- 4 endpoints HTTP : `main.ts`, `live-chat.ts`, `listener-accounts.ts`, `broadcast-control.ts`.
- Une tâche planifiée `schedule.ts`.
- La base contient les tables applicatives déjà inventoriées dans `MIGRATION-VAL-TOWN.md`.

Tests GET sans authentification :
| Endpoint | Résultat |
|---|---|
| `main.ts /api/content` | HTTP 200 |
| `main.ts /api/admin/stats` | HTTP 403 `admin_required` |
| `main.ts /api/author/stats` | HTTP 401 `login_required` |
| `live-chat.ts /api/messages` | HTTP 200 |
| `broadcast-control.ts /` | HTTP 200 |

La réponse du catalogue comporte 3 titres, un tableau `program` vide et des annonces `auto-news`. Ces annonces restent dans le backend ; aucune donnée n'a été supprimée. Le chat a retourné 10 messages dans la réponse consultée. Ce sont des messages historiques, pas un compteur d'activité en direct.

Broadcast Control annonce toujours `audioTransport: not-configured` et précise que l'API ne relaie pas le son. Aucun flux permanent n'est donc confirmé par ce contrôle.

## Site public

Tentatives de consultation de :
- https://antoninleturgie-arch.github.io/ebenenews-radio/
- https://antoninleturgie-arch.github.io/ebenenews-radio/radio.html
- https://antoninleturgie-arch.github.io/ebenenews-radio/jeux.html

L'outil de consultation a renvoyé « URL is not accessible via this tool » pour ces trois URL. Cela ne permet pas de conclure que GitHub Pages est hors ligne ; le rendu public reste non vérifié.

## Sécurité administrateur

- API admin anonyme : HTTP 403.
- API auteur anonyme : HTTP 401.
- Aucun test de connexion avec une session administrateur valide n'a été exécuté.
- Aucun secret n'a été lu, copié ou modifié.
- Le comportement de connexion admin ne peut pas être certifié sur la base de tests anonymes.

## Statistiques disponibles et limites

- Le backend public a retourné trois titres et dix messages historiques.
- Aucun agrégat chiffré de visites, d'auditeurs simultanés, d'écoutes uniques ou de durée d'écoute n'a été extrait.
- Le compteur du site est documenté comme des pages vues agrégées par page et jour, pas des visiteurs uniques.
- Aucun test de suite automatisée n'a été lancé pendant ce passage.

## Migration Val Town

La documentation officielle confirme :
- lecture seule du code depuis le 10 décembre 2026 ;
- arrêt des applications le 10 janvier 2027 ;
- export de la base et des blobs à effectuer avant l'arrêt.

Sources :
- https://docs.val.town/migration
- https://docs.val.town/migration/where-to-migrate
- https://bunny.net/blog/moving-your-vals-to-bunny-net/ (billet du 16 novembre 2026)

Aucun export complet SQLite/blob n'est disponible dans les éléments vérifiés. Les outils accessibles ici ont permis d'inventorier les fichiers et de faire des requêtes GET, mais pas de confirmer une sauvegarde intégrale des données persistantes. Aucune migration, redirection ou écriture en production n'a été faite.

## Changements de ce passage

- Ajout de ce rapport de maintenance.
- Mise à jour du README et des priorités.
- Aucun code d'exécution, compte, contenu, endpoint ou secret modifié.

## Priorités suivantes

1. **Critique :** effectuer et vérifier l'export complet SQLite (schéma + lignes), blobs/médias et code source hors dépôt public.
2. **Critique :** préparer un environnement backend de remplacement, sans basculer la production. Cloudflare Workers + D1 + R2 est la cible la plus proche selon le guide officiel Val Town ; comparer les coûts avant création.
3. **Haute :** valider une connexion administrateur réelle et le cloisonnement des statistiques auteur, sans révéler le secret.
4. **Haute :** configurer un vrai transport audio permanent ; Broadcast Control n'est qu'un contrôleur de session.
5. **Moyenne :** alimenter le catalogue serveur et le programme avec des fichiers audio dont les licences sont documentées.
6. **Moyenne :** vérifier l'interface radio et les jeux sur navigateur mobile et ordinateur.
7. **Moyenne :** améliorer les statistiques en distinguant pages vues, auditeurs simultanés, écoutes uniques et durée réellement mesurée.
