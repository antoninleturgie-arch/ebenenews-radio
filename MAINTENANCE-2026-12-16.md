# Maintenance Ébénénews 72.8 — 16 décembre 2026

## État vérifié

- Dépôt GitHub : `antoninleturgie-arch/ebenenews-radio`, branche `main`.
- `index.html` existe et redirige vers `radio.html`.
- `radio-config.js` conserve `streamUrl: ""` : aucun flux audio public n'est encore raccordé. Ne pas renseigner une URL fictive.
- `radio.html` conserve les espaces auditeur, boutique, chat, animateur et lecteur.
- Le bloc `#newsSection` est masqué par la règle CSS `display:none!important`. Le code reçoit encore les annonces automatiques via `/api/content`, mais cette section ne doit pas être visible. Cela confirme le masquage demandé ; aucun changement de code n'était nécessaire pour ce point.
- Le lien d'administration dans `radio.html` pointe vers le backend Val Town principal.

## Val Town

Projet `ninjantox/ebenenews-radio`, branche `main` :
- 12 fichiers listés.
- `main.ts` est le point d'entrée HTTP.
- `server.ts`, `radio-engine.ts`, `broadcast-control.ts`, `listener-accounts.ts` et les tests sont présents.
- Détail du projet : code public, endpoints HTTP publics, 8 branches.
- Variables d'environnement listées : une clé `EBENE_ADMIN_PASSWORD` non vide, décrite comme servant aux réponses administrateur du chat. Sa valeur n'a pas été lue. Cette variable ne valide pas à elle seule la connexion d'administration générale.

Contrôles HTTP effectués via Val Town :
- `GET /api/health` : HTTP 200 ; service `ebenenews-72-8`, mode `music`, `musicCount: 3`.
- `GET /api/content` : HTTP 200 ; 3 entrées musicales et des annonces automatiques présentes dans la réponse.
- Ces requêtes ont été effectuées via l'outil Val Town authentifié ; elles ne constituent pas des tests anonymes.

## Tests exécutés

- `listener-accounts.test.ts` : PASS — hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
- `password-hash.test.ts` : PASS — PBKDF2, création/connexion, rejet d'un mauvais mot de passe et migration historique. Avertissement Node DEP0040 concernant `punycode`.
- `visit-analytics-check.ts` : PASS — liste blanche, normalisation des chemins et fenêtres de dates.

## Site public

La consultation directe de GitHub Pages depuis l'outil web a échoué (URL inaccessible dans cet environnement). Disponibilité HTTP publique non certifiée lors de ce passage.

## Statistiques

- Catalogue : 3 entrées musicales retournées par l'API.
- Visites, auditeurs simultanés, écoutes uniques et durées : aucune mesure vérifiable obtenue pendant ce passage.
- Le nombre de morceaux n'est pas une statistique d'audience.

## Sécurité

- Aucun mot de passe ni contenu de secret n'a été lu, copié, modifié ou publié.
- La connexion administrateur réelle n'a pas été testée.
- Les refus anonymes des routes protégées n'ont pas été retestés pendant ce passage.
- La lecture des sources Val Town via l'action de lecture a renvoyé un résultat vide ; l'inventaire des fichiers et les endpoints HTTP restent accessibles.

## Priorités conservées

1. P0 — Déployer un serveur audio permanent réel (AzuraCast/Icecast sur un hôte toujours disponible) et vérifier le flux depuis un réseau externe.
2. P0 — Raccorder le microphone des animateurs au serveur audio ; le bouton de direct ne doit pas simuler une émission.
3. P1 — Tester la connexion administrateur réelle sans réinitialiser ni exposer le secret.
4. P1 — Tester le cloisonnement des statistiques avec deux comptes auteurs distincts.
5. P1 — Mesurer écoutes, auditeurs et durées côté serveur uniquement lorsqu'une source fiable est disponible.
6. P2 — Vérifier que les annonces automatiques restent invisibles dans l'interface publique, conformément à la demande ; le masquage CSS existe actuellement.
7. P3 — Tester les quatre jeux sur téléphone et ordinateur.

## Changements de code

Aucun changement applicatif effectué : le flux audio n'existe pas encore et aucun hôte/URL de streaming externe n'est disponible. Une modification de `radio-config.js` serait prématurée et risquerait de casser le lecteur.
