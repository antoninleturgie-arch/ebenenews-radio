# Maintenance Ébénénews 72.8 — 22 décembre 2026

## Changement effectué

- Fichier modifié : `radio.html`.
- Commit : `c0cf7985f001147ab87f1544025a84bdbf8e755d`.
- La carte « Journal parlé » et la liste « Annonces » ont été retirées de la page radio.
- Les annonces automatiques renvoyées par l'API ne sont plus copiées dans la liste destinée à la lecture vocale.
- Les commandes de lecture/arrêt du journal ont été retirées de la page.
- Le lecteur musical et l'ajout de la piste saisonnière à la playlist ont été conservés.
- Vérification après commit : les identifiants `newsSection`, `announcements`, `newsSpeak` et `newsStop` ne sont plus présents ; la logique d'ajout de la piste saisonnière est toujours présente.

Cette correction concerne l'interface radio publique. L'API continue de fournir des annonces pour ne pas supprimer des données ou fonctions serveur potentiellement utilisées par l'administration.

## État observé ce jour

- API publique `GET /api/content` : HTTP 200.
- Catalogue : 3 morceaux.
- Programme : tableau vide.
- Des annonces `auto-news` sont toujours renvoyées par l'API, mais ne sont plus affichées ni préparées pour la lecture vocale dans `radio.html`.
- API admin `GET /api/admin/stats` sans session : HTTP 403 `admin_required`.
- API compte `GET /api/account/me` sans session : HTTP 401 `connexion_requise`.
- API auteur `GET /api/author/stats` sans session : HTTP 401 `connexion_requise`.
- Variable d'environnement `EBENE_ADMIN_PASSWORD` : présente et non vide selon les métadonnées Val Town ; sa valeur n'a pas été consultée. Aucun test de connexion admin valide n'a été exécuté.
- Projet Val Town : 12 fichiers observés ; le code est en lecture seule depuis le 10 décembre selon l'annonce officielle. Les endpoints continuent de répondre.
- GitHub Pages : ouverture directe via l'outil web non accessible lors de cette inspection ; le rendu public n'est donc pas confirmé.
- Pages `index.html` et `jeux.html` présentes. Pas de page racine `admin.html` ni `auteur.html` dans le dépôt ; l'accès admin utilise un endpoint Val Town.

## Tests exécutés

- Lecture du fichier `radio.html` après commit : réussie.
- Vérification statique des éléments de journal et d'annonces retirés : réussie.
- Vérification statique de la conservation de la piste saisonnière dans la playlist : réussie.
- Vérifications HTTP anonymes : 200, 403, 401 et 401 comme indiqué ci-dessus.
- Aucun test de connexion administrateur avec session valide.
- Aucun test de navigateur/mobile ni de lecture audio réelle.

## Priorités suivantes

1. **Critique :** exporter SQLite, médias/blobs et sources Val Town avant le 10 janvier 2027.
2. **Critique :** préparer un backend de remplacement et le tester sans basculer la production.
3. **Haute :** vérifier une vraie connexion admin et les permissions auteur avec des sessions valides, sans exposer de secret.
4. **Haute :** compléter le catalogue musical côté serveur et renseigner le programme.
5. **Moyenne :** confirmer le rendu GitHub Pages et tester la radio sur mobile/ordinateur.
6. **Moyenne :** mesurer les écoutes et durées à partir de sessions réellement observées, sans assimiler les pages vues à des auditeurs uniques.

Aucune base de données, aucun compte, aucun secret ni endpoint de production n'a été modifié.
