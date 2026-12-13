# Maintenance Ébénénews 72.8 — 13 décembre 2026

## État du dépôt GitHub

- Dépôt : `antoninleturgie-arch/ebenenews-radio`, branche `main`.
- `index.html` existe et redirige vers `radio.html`.
- `server-bridge.js` existe ; c'est un stub de compatibilité sans logique de redirection vers Val Town.
- `radio-config.js` conserve `streamUrl: ""`. C'est cohérent tant qu'aucun flux média permanent n'est en service ; ne pas renseigner une URL fictive.
- `radio.html` charge le lecteur direct, les comptes auditeurs, les points, la boutique, le chat et les fonctions d'animateur.
- `visit-tracker.js` envoie les pages autorisées au endpoint analytique, avec `credentials: "omit"` et sans référent. Il ne fournit pas à lui seul un compteur d'audience vérifié.

## État réel du backend Val Town — 13 décembre 2026

Le endpoint HTTP `main.ts` a répondu :
- `GET /api/health` : HTTP 200 ; service `ebenenews-72-8`, mode radio `flash`, 3 morceaux dans la bibliothèque au moment du contrôle.
- `GET /api/content` : HTTP 200 ; 3 entrées musicales et des annonces retournées. Ce contrôle confirme que le catalogue backend répond, pas que les fichiers audio sont lisibles ni qu'un flux continu existe.
- `GET /api/account/me` sans session applicative : HTTP 401, `unauthorized`.
- `GET /api/author/stats` sans session applicative : HTTP 401, `login_required`.
- `GET /api/admin/stats` sans session applicative : HTTP 403, `admin_required`.

L'inventaire Val Town contient 12 fichiers sur `main`. Les fichiers de code `main.ts`, `listener-accounts.ts` et `visit-analytics.ts` n'ont pas fourni de contenu exploitable via l'action de lecture pendant ce passage ; aucun audit ligne par ligne n'est donc revendiqué.

Les trois projets séparés `ebenenews-247-radio`, `ebenenews-247-server` et `ebenenews-247-setup` ne contiennent chacun qu'un `README.md`. Aucun serveur média permanent n'est installé dans ces projets.

## Tests exécutés

- `listener-accounts.test.ts` — PASS : hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
- `password-hash.test.ts` — PASS : création/connexion PBKDF2, rejet d'un mauvais mot de passe et migration d'un ancien hash. Avertissement Node `punycode` déprécié, sans échec.
- `visit-analytics-check.ts` — PASS : liste blanche des pages, normalisation des chemins et fenêtres de dates.

## Site public

Les URL GitHub Pages de la racine et de `radio.html` n'ont pas pu être ouvertes depuis l'environnement de contrôle (erreur interne d'accès/résolution). L'accessibilité publique n'est pas certifiée pendant ce passage.

## Statistiques

Aucun chiffre de fréquentation, d'auditeurs simultanés, d'écoutes uniques ou de durée d'écoute n'a été extrait. Le nombre de morceaux renvoyé par `/api/health` est un état du catalogue, pas une statistique d'audience.

## Changements

Aucun code applicatif, compte, rôle, secret, configuration audio ou contenu musical n'a été modifié. Ce rapport documente uniquement les contrôles réellement effectués. Aucun déploiement n'est revendiqué.

## Priorités

1. **P0 — Flux permanent** : déployer un serveur audio public réellement disponible, puis seulement renseigner `streamUrl` après un test de lecture externe.
2. **P0 — Direct animateur** : acheminer le microphone vers le même serveur audio ; l'interface et l'autorisation micro ne prouvent pas le transport du son vers les auditeurs.
3. **P1 — Connexion administrateur** : tester le parcours réel avec le secret qui lui est effectivement destiné. La variable documentée pour les réponses admin du chat ne suffit pas à prouver la configuration du compte admin principal.
4. **P1 — Cloisonnement Auteur** : tester deux comptes auteurs distincts et vérifier que chacun ne reçoit que ses propres statistiques.
5. **P1 — Mesures** : auditer les événements côté serveur avant d'afficher des écoutes uniques, durées ou auditeurs en direct.
6. **P2 — Animateur IA** : acheminer les annonces vers le flux sans couper les morceaux.
7. **P3 — Jeux** : effectuer des tests réels sur téléphone et ordinateur.

## Sécurité

Aucun mot de passe ni contenu de secret n'a été consulté, copié, affiché ou modifié. Les tests anonymes prouvent uniquement le refus des routes protégées sans session ; ils ne prouvent pas que la connexion administrateur fonctionne.
