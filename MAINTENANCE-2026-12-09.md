# Maintenance — 9 décembre 2026

## État du dépôt GitHub
- Dépôt public : https://github.com/antoninleturgie-arch/ebenenews-radio
- Branche par défaut : `main`.
- Dernier commit observé : `d8bf147f3300dd030ba269ba63b356b4eb914bd4` (rapport du 8 décembre).
- `radio-config.js` relu : `streamUrl` est toujours vide. Le commentaire du fichier précise qu'il ne faut pas y placer de secret.
- Aucun changement applicatif n'a été poussé pendant cette maintenance.

## Site public
- Tentative d'ouverture de la page d'accueil et de `radio.html` : l'outil de consultation a renvoyé une erreur interne / URL inaccessible.
- Aucun code HTTP n'a pu être confirmé aujourd'hui. Ne pas considérer le site comme testé ni annoncer qu'il est en panne sur cette seule base.

## Val Town
- Projet principal `ninjantox/ebenenews-radio` : inventaire de 12 fichiers ; branche `main` version 192 et 8 branches répertoriées.
- `main.ts` est un fichier HTTP déployé ; l'endpoint de compte est présent.
- Les lectures de `main.ts`, `visit-analytics.ts` et `listener-accounts.test.ts` par l'action read_file ont renvoyé des objets vides. Audit source détaillé toujours bloqué.
- Variables du projet : une variable sécurisée non vide est répertoriée. Sa description la destine aux réponses administrateur du chat live ; elle ne prouve pas qu'il s'agit du secret de connexion administrateur. Sa valeur n'a pas été consultée.
- Aucun groupe d'environnement n'est attaché au projet.
- Les trois projets de diffusion `ebenenews-247-radio`, `ebenenews-247-server` et `ebenenews-247-setup` contiennent chacun uniquement `README.md`. Aucun serveur média n'y est installé.

## Tests exécutés le 9 décembre
- `listener-accounts.test.ts` : PASS — hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
- `visit-analytics-check.ts` : PASS — allowlist des pages, normalisation des chemins et fenêtres de dates.
- `password-hash.test.ts` : PASS — création/connexion PBKDF2, rejet d'un mauvais mot de passe et migration d'un ancien hash. Avertissement Node DEP0040 concernant `punycode`, non bloquant.
- GET `/api/account/me` sans session : HTTP 401 `unauthorized`.
- GET `/api/author/stats` sans session : HTTP 401 `login_required`.
- GET `/api/admin/stats` sans session : HTTP 403 `admin_required`.
- Les trois réponses confirment uniquement le refus des appels anonymes. Connexion propriétaire et cloisonnement entre deux auteurs authentifiés non testés.

## Mesures
- Aucun chiffre fiable d'audience, d'auditeurs simultanés, d'écoutes uniques ou de durée d'écoute n'a été obtenu pendant ce passage.
- Le lecteur public conserve `streamUrl: ""` ; aucun flux radio permanent ne peut être confirmé.

## Sécurité
- Aucun mot de passe ni contenu de secret n'a été lu.
- Aucun compte, rôle, secret ou paramètre d'authentification n'a été modifié.
- Aucun test de connexion administrateur avec un secret n'a été tenté.

## Priorités maintenues
1. **P0 — Diffusion permanente :** disposer d'un hôte média (Icecast/AzuraCast + Liquidsoap), puis tester l'URL de flux depuis un réseau externe avant de renseigner la configuration publique.
2. **P0 — Audit Val Town :** résoudre la lecture des sources afin de vérifier les contrôles d'accès et les écritures en base.
3. **P1 — Connexion administrateur :** identifier le secret exact du mécanisme de connexion via le gestionnaire sécurisé ; la variable actuellement recensée est documentée pour le chat et ne suffit pas.
4. **P1 — Cloisonnement Auteur :** tester avec deux comptes auteurs authentifiés et un administrateur.
5. **P1 — Statistiques :** distinguer visites, sessions de lecture et auditeurs réellement connectés au serveur ; mesurer les durées côté serveur si possible.
6. **P2 — Direct et IA :** raccorder animateurs, jingles et annonces au flux permanent, sans lecture du journal pendant les chansons.
7. **P3 — Jeux :** tester les quatre jeux sur mobile et ordinateur et conserver les fonctions existantes.

## Conclusion
Trois suites de tests passent et trois routes refusent les accès anonymes. Le code source Val Town reste non lisible via l'action de lecture, le site n'a pas pu être ouvert par l'outil et aucun flux permanent n'est configuré. Aucun changement applicatif sûr n'a été possible ; ce rapport consigne uniquement les vérifications réelles.
