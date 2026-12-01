# Maintenance Ébénénews 72.8 — 1er décembre 2026

## Amélioration proposée : compteur de pages vues agrégé

- Ajout d'un endpoint Val Town POST /api/visit.
- Les pages publiques radio, jeux et Studio Auteur envoient uniquement leur chemin, sans paramètres d'URL.
- Le serveur accepte uniquement les chemins du site GitHub Pages et l'origine https://antoninleturgie-arch.github.io.
- Les données sont agrégées par date et par page ; aucune donnée d'identité, aucun cookie et aucun identifiant visiteur ne sont stockés dans la table.
- Les agrégats de plus de 90 jours sont purgés.
- Le tableau de bord administrateur affiche les pages vues aujourd'hui, sur 7 jours et sur 30 jours.
- Les valeurs sont des chargements de pages, pas des visiteurs uniques ; les rechargements comptent.

## Fichiers GitHub modifiés

- visit-tracker.js
- visit-tracker.test.js
- radio.html
- jeux.html
- author-studio.html
- .github/workflows/validate.yml
- README.md
- AUDIT.md

## Val Town

- visit-analytics.ts : liste blanche des pages et fenêtres de dates.
- visit-analytics-check.ts : contrôles déterministes.
- main.ts : endpoint de comptage et ajout des agrégats à /api/admin/stats.

## Vérifications préalables

- Dépôt main observé au commit 7dc2b42aac606aa79ccea73d37da8e7e668ff5dc.
- Dernière CI observée : run 72, succès.
- Pages publiques récupérées : accueil, radio et jeux HTTP 200.
- Val Town : santé 200, contenu 200, état radio 200.
- Diffusion : statut off, transport audio toujours non configuré.
- API privées sans session : compte 401, statistiques admin 403, statistiques auteur 401.
- Données SQLite observées : 4 comptes (2 administrateurs, 2 auteurs), 10 messages, 9 sessions d'écoute historiques, 4 lignes de récompense, 0 écoute auteur, 3 dépôts auteur.

## Tests sur la branche Val Town

- visit-analytics-check.ts : PASS.
- GET /api/health : HTTP 200.
- GET /api/admin/stats sans session : HTTP 403.
- POST /api/visit avec un chemin invalide : HTTP 400.
- Aucun POST valide n'a été envoyé pour ne pas créer de page vue de test dans les données réelles.

## Sécurité et limites

- La variable EBENE_ADMIN_PASSWORD est présente et non vide dans les métadonnées Val Town ; sa valeur n'a pas été lue. Elle est destinée au chat administrateur et ne prouve pas le fonctionnement du compte propriétaire.
- Aucune connexion administrateur réussie n'a été testée. Aucun secret n'a été lu ou modifié.
- Le flux audio permanent n'est pas configuré ; les points d'écoute restent verrouillés.
- Les pages vues commenceront à être comptées après fusion et déploiement des deux branches. Aucun chiffre de fréquentation n'est disponible avant cette mise en service.

## Prochaines priorités

1. P0 — Serveur audio permanent et test du flux depuis un réseau extérieur.
2. P1 — Statistiques audio fiables depuis le serveur média, distinctes des pages vues.
3. P1 — Récompenses vérifiées côté serveur audio.
4. P1 — Statistiques Auteur et isolation des données.
5. P1 — Connexion administrateur testée avec le compte propriétaire autorisé.
6. P2 — Direct réel des auteurs, programmes et animateur IA.
7. P3 — Tests interactifs du lecteur et des quatre jeux sur téléphone et ordinateur.