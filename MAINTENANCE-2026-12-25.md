# Maintenance Ébénénews 72.8 — 25 décembre 2026

## Changement effectué
- Dans `radio.html`, suppression de la règle CSS qui masquait les boutons `Précédent`, `Lecture` et `Suivant`.
- Les boutons restent soumis à leur état `disabled` jusqu'au chargement de la bibliothèque.
- Le lecteur audio reste masqué visuellement (lecture pilotée par les boutons).
- La section d'actualités reste masquée : aucune actualité ne doit apparaître dans l'interface radio.

Commit code : `a973ad0b9de7754cfd63e30c8e410d9faf425877`.

## Vérifications
- Relecture GitHub de `radio.html` après commit : règle de masquage des trois boutons absente ; règle de masquage de la section news toujours présente.
- API catalogue Val Town : HTTP 200 ; 3 titres ; programme vide.
- API statistiques admin sans session : HTTP 403.
- API compte/auteur sans session : HTTP 401.
- API Broadcast Control : HTTP 200, mais `audioTransport=not-configured` ; l'API gère les sessions, elle ne relaie pas le son.
- Variables d'environnement : clé `EBENE_ADMIN_PASSWORD` présente et non vide. Sa valeur n'a pas été lue. Aucun test de connexion admin avec session valide n'a été réalisé.
- Tests exécutés :
  - `password-hash.test.ts` : PASS (PBKDF2, rejet mauvais mot de passe, migration des anciens hachages). Avertissement Node `punycode` déprécié.
  - `listener-accounts.test.ts` : PASS (hachages, verrouillage des récompenses par défaut et calcul des points).

## Indicateurs disponibles
Comptages bruts dans SQLite au moment de la requête :
- users : 4 lignes
- content : 3 lignes
- radio_site_visits : 8 lignes
- radio_listener_sessions : 9 lignes
- radio_author_listening : 0 ligne
- radio_live_messages : 10 lignes

Ces nombres sont des lignes stockées, pas des visiteurs uniques, ni une audience simultanée. Les écoutes par auteur ne sont pas encore mesurables à partir de la table dédiée puisqu'elle est vide.

## Limites
- Le site GitHub Pages n'a pas pu être ouvert par l'outil de consultation pendant ce passage ; le rendu public n'est donc pas confirmé.
- Aucune sauvegarde complète SQLite/médias n'a été exportée ou vérifiée.
- La playlist saisonnière est ajoutée côté navigateur ; le catalogue serveur et le programme restent à enrichir.
- La connexion administrateur avec une session valide n'a pas été testée.
- Aucun déploiement backend ni migration n'a été effectué.

## Priorités
1. CRITIQUE — exporter puis vérifier une sauvegarde SQLite et des médias avant l'arrêt Val Town annoncé au 10 janvier 2027.
2. CRITIQUE — préparer le backend de remplacement et un plan de bascule/retour arrière.
3. Vérifier la connexion administrateur avec une session valide sans révéler le secret.
4. Mettre en place le vrai transport audio permanent.
5. Compléter le programme et migrer les morceaux saisonniers dans le catalogue serveur avec licences vérifiées.
6. Mesurer proprement les écoutes uniques et durées auteur, avec cloisonnement des droits.
7. Tester le site et les jeux dans un vrai navigateur mobile et ordinateur.

Aucun secret, compte, contenu utilisateur ni donnée de production n'a été modifié.
