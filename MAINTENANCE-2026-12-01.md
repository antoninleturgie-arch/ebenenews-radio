# Maintenance Ébénénews 72.8 — 1er décembre 2026

## Amélioration réalisée : compteur de pages vues agrégé

- Ajout d'un endpoint Val Town POST /api/visit.
- Les pages publiques radio, jeux et Studio Auteur envoient uniquement leur chemin, sans paramètres d'URL.
- Le serveur accepte uniquement les chemins du site GitHub Pages et l'origine https://antoninleturgie-arch.github.io.
- Les données sont agrégées par date et par page ; aucune donnée d'identité, aucun cookie et aucun identifiant visiteur ne sont stockés dans la table.
- Les agrégats de plus de 90 jours sont purgés.
- Le code du tableau de bord administrateur affiche les pages vues aujourd'hui, sur 7 jours et sur 30 jours. L'affichage authentifié n'a pas été vérifié, faute de session administrateur autorisée.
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

- visit-analytics-check.ts : PASS sur la branche avant fusion, puis de nouveau sur main après correction de la borne de rétention.
- GET /api/health : HTTP 200.
- GET /api/admin/stats sans session : HTTP 403.
- POST /api/visit avec un chemin invalide : HTTP 400.
- Aucun POST valide n'a été envoyé pour ne pas créer de page vue de test dans les données réelles.

## Sécurité et limites

- La variable EBENE_ADMIN_PASSWORD est présente et non vide dans les métadonnées Val Town ; sa valeur n'a pas été lue. Elle est destinée au chat administrateur et ne prouve pas le fonctionnement du compte propriétaire.
- Aucune connexion administrateur réussie n'a été testée. Aucun secret n'a été lu ou modifié.
- Le flux audio permanent n'est pas configuré ; les points d'écoute restent verrouillés.
- Le PR GitHub #6 a été fusionné dans main au commit 077cba284a01e65cbda1da96ee13d51036e5a0af. La CI après fusion (run 74) et le déploiement Pages (run 113) ont réussi. Val Town main.ts est en version 191 et le module visit-analytics.ts en version 192. Les pages radio, jeux, Studio Auteur et le fichier visit-tracker.js répondent HTTP 200.
- La table radio_site_visits est encore absente dans SQLite : aucun POST valide n'a été envoyé pendant les tests, afin de ne pas créer de page vue artificielle. Les chiffres de fréquentation ne sont donc pas encore disponibles ; la table et les compteurs seront initialisés par les premiers chargements réels des pages.

## Vérifications après déploiement

- Val Town main : GET /api/health 200, GET /api/content 200 (3 morceaux, 0 programme, 9 annonces RSS), GET /api/radio-state 200 (mode logique music), contrôle direct /status 200 avec statut off.
- Sans session : GET /api/account/me 401, GET /api/author/stats 401, GET /api/admin/stats 403.
- POST /api/visit avec une page hors liste blanche : HTTP 400. Aucun POST valide n'a été envoyé.
- Le compteur mesure des chargements de pages, pas des visiteurs uniques ; les rechargements sont comptés. Il ne stocke ni cookie, ni identifiant visiteur, ni adresse IP dans sa table applicative et conserve les agrégats 90 jours.
- La variable EBENE_ADMIN_PASSWORD apparaît non vide dans les métadonnées des secrets Val Town. Sa valeur n'a pas été consultée ; elle est décrite comme secret des réponses administrateur du chat et ne valide pas la connexion du compte propriétaire.

## Ajustement final de rétention

- La borne de purge a été corrigée après revue : elle conserve exactement 90 jours calendaires (au lieu de 91 jours en comptant la date de départ).
- visit-analytics.ts et visit-analytics-check.ts sont en version 192 ; le test de la fenêtre de rétention corrigée réussit.
- Après actualisation des rapports, la validation GitHub run 76 et le déploiement Pages run 115 ont terminé avec succès.

## Prochaines priorités

1. P0 — Serveur audio permanent et test du flux depuis un réseau extérieur.
2. P1 — Statistiques audio fiables depuis le serveur média, distinctes des pages vues.
3. P1 — Récompenses vérifiées côté serveur audio.
4. P1 — Statistiques Auteur et isolation des données.
5. P1 — Connexion administrateur testée avec le compte propriétaire autorisé.
6. P2 — Direct réel des auteurs, programmes et animateur IA.
7. P3 — Tests interactifs du lecteur et des quatre jeux sur téléphone et ordinateur.