# Maintenance Ébénénews 72.8 — 23 décembre 2026

## Vérifications

Dépôt inspecté : README.md, radio.html, jeux.html, MIGRATION-VAL-TOWN.md et rapport du 22 décembre.

- jeux.html propose quatre mini-jeux (quiz, mémoire, réflexes, code ninja) et un accès à Scratch Kart Delux.
- radio.html contient des accès vers les jeux, le kart, le Studio Auteur et l'administration.
- Le lecteur direct est présent, mais son message indique que le flux permanent doit encore être configuré via radio-config.js.
- Le lecteur de bibliothèque est masqué par CSS (#prev, #play, #next et #player), alors que le bouton autoRadioButton reste visible. À vérifier dans un navigateur avant correction.
- Le thème saisonnier est automatique ; sa piste est ajoutée au tableau musical côté navigateur, pas importée dans le catalogue SQLite serveur.

## Site public

Tentatives d'ouverture des pages racine, radio.html et jeux.html le 23 décembre : l'outil web a renvoyé « URL is not accessible via this tool ». Cela ne prouve pas que le site est hors ligne ; le rendu public reste non vérifié.

## Val Town

Inventaire actuel : 12 fichiers, dont quatre endpoints HTTP (main.ts, live-chat.ts, listener-accounts.ts, broadcast-control.ts) et schedule.ts de type intervalle.

Variable EBENE_ADMIN_PASSWORD listée et non vide selon les métadonnées. Sa valeur n'a pas été consultée. Aucun groupe de variables partagé n'est attaché.

## Tests HTTP du 23 décembre 2026 vers 17:24 UTC

| Requête | Résultat |
|---|---|
| GET /api/content | HTTP 200 |
| GET /api/admin/stats sans session | HTTP 403 admin_required |
| GET /api/account/me sans session | HTTP 401 connexion_requise |
| GET /api/author/stats sans session | HTTP 401 connexion_requise |
| GET /api/messages | HTTP 200 |
| GET Broadcast Control / | HTTP 200 |

Le catalogue public contient trois titres dans la réponse observée. Le programme doit être vérifié et renseigné côté serveur. Broadcast Control déclare audioTransport: not-configured et précise qu'il ne relaie pas le son. Il ne constitue donc pas un flux permanent.

Les refus 401/403 confirment les protections anonymes, mais ne valident pas la connexion avec une session réelle.

## Statistiques

Le README décrit visit-tracker.js comme un compteur de pages vues agrégées par page et par jour, avec rétention de 90 jours, sans identifiant visiteur ni IP. Ce sont des pages vues, pas des visiteurs uniques. Aucun agrégat chiffré n'a été extrait ce passage ; aucun chiffre d'auditeurs simultanés, d'écoutes uniques ou de durées n'est établi.

## Fermeture Val Town

Val Town affiche toujours l'arrêt au 10 janvier 2027 sur https://www.val.town/limits et https://www.val.town/pricing. Le billet Bunny.net du 16 novembre 2026 confirme les jalons du 10 décembre (lecture seule) et du 10 janvier (fin des services) : https://bunny.net/blog/moving-your-vals-to-bunny-net/.

Aucune exportation complète SQLite/blob n'a été réalisée : les outils consultés exposent les fichiers et endpoints, pas un export complet vérifié des données persistantes. Aucune bascule n'a été effectuée.

## Sécurité administrateur

- EBENE_ADMIN_PASSWORD est présent et non vide selon les métadonnées.
- Sa valeur n'a pas été consultée.
- Aucun test de connexion administrateur avec session valide.
- API admin anonyme : 403 ; API auteur anonyme : 401.
- La connexion administrateur ne peut donc pas être déclarée fonctionnelle sur la seule base de ces tests.

## Modifications de ce passage

Création de ce rapport et actualisation des priorités du README. Aucun code d'exécution, endpoint, secret, compte ou contenu utilisateur modifié.

## Priorités suivantes

1. Critique : export complet et vérifiable de SQLite, médias/blobs et sources avant le 10 janvier.
2. Critique : porter les quatre endpoints et la tâche planifiée vers un backend remplaçant, sans modifier les URL de production avant validation.
3. Haute : tester les connexions admin et auteur avec sessions réelles, sans lire le secret.
4. Haute : configurer un vrai flux audio permanent et tester la continuité entre pages.
5. Haute : vérifier en navigateur le lecteur masqué et le bouton de démarrage.
6. Moyenne : enrichir le catalogue serveur et le programme avec des médias aux licences documentées.
7. Moyenne : tester GitHub Pages et les jeux tactiles dans un vrai navigateur.
