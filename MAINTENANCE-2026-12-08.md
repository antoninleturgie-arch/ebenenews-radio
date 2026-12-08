# Maintenance — 8 décembre 2026

## Vérifications

### GitHub et site public
- Dépôt consulté : https://github.com/antoninleturgie-arch/ebenenews-radio
- `radio-config.js` relu sur la branche par défaut : `streamUrl` est vide.
- `radio.html` relu : le lecteur affiche explicitement que le flux permanent n'est pas configuré. Le journal parlé RSS est une lecture locale du navigateur, distincte du flux radio.
- Le site public et sa page radio répondent HTTP 200 lors de cette vérification :
  - https://antoninleturgie-arch.github.io/ebenenews-radio/
  - https://antoninleturgie-arch.github.io/ebenenews-radio/radio.html
- Le contenu servi correspond à la page d'accueil et à l'interface radio attendues.

### Val Town
- Le projet principal `ninjantox/ebenenews-radio` existe et expose `main.ts` comme endpoint HTTP.
- Son inventaire contient 12 fichiers. La lecture de `main.ts`, `server.ts`, `listener-accounts.ts`, `radio-engine.ts` et `broadcast-control.ts` a renvoyé un résultat vide via l'outil de lecture ; l'audit ligne par ligne reste donc bloqué.
- Les projets `ebenenews-247-radio` et `ebenenews-247-setup` ont chacun un seul fichier, `README.md`. Aucun serveur média n'y est installé.
- L'inventaire des variables du projet principal signale une variable sécurisée `EBENE_ADMIN_PASSWORD` non vide. Sa description concerne les réponses administrateur du chat live. Sa valeur n'a pas été lue. Cette variable ne prouve pas qu'un secret de connexion au compte administrateur du Studio existe.
- Aucun groupe de variables d'environnement n'est attaché au projet principal.

## Tests exécutés
- `listener-accounts.test.ts` : PASS. Le journal confirme le hachage historique, la migration, le rejet d'un mauvais mot de passe, les itérations invalides, le verrouillage des récompenses par défaut et le calcul des points.
- `password-hash.test.ts` : PASS. Le journal confirme création/connexion PBKDF2, rejet d'un mauvais mot de passe et migration d'un ancien hash. Avertissement non bloquant de dépréciation Node `punycode`.
- GET `/api/account/me` sans session : HTTP 401 `unauthorized`.
- GET `/api/author/stats` sans session : HTTP 401 `login_required`.
- GET `/api/admin/stats` sans session : HTTP 403 `admin_required`.
- Ces requêtes ont été effectuées via le connecteur Val Town ; elles confirment uniquement le refus sans session. Elles ne valident pas la connexion administrateur ni l'isolation entre auteurs authentifiés.

## Diffusion et statistiques
- Le flux public reste absent : `streamUrl: ""`.
- Aucun serveur permanent n'est en fonctionnement dans les projets 24/7 inspectés.
- Aucune mesure fiable de visiteurs uniques, auditeurs simultanés, durée d'écoute ou popularité musicale n'a été collectée pendant cette maintenance.

## Sécurité
- Aucun mot de passe ni contenu de secret n'a été consulté.
- Aucun secret, compte, rôle ou paramètre d'authentification n'a été modifié.
- Aucun test de connexion propriétaire n'a été effectué.

## Changements
- Aucun code applicatif n'a été modifié.
- Ce rapport consigne les vérifications et les limites observées ; il ne revendique aucun déploiement audio.

## Priorités
1. **P0 — Installer un serveur audio permanent** et obtenir une URL publique de flux testée depuis un réseau externe.
2. **P0 — Rendre le code Val Town inspectable** afin d'auditer les contrôles d'accès côté serveur.
3. **P1 — Vérifier la connexion administrateur** uniquement avec le secret de connexion réellement prévu et déjà présent dans le gestionnaire sécurisé. La variable actuellement recensée est documentée pour le chat et ne suffit pas à établir cela.
4. **P1 — Tester l'isolation Auteur** avec deux comptes auteurs et un administrateur authentifiés.
5. **P1 — Relier les statistiques aux événements du serveur audio**, sans assimiler les heartbeat navigateur à des auditeurs réellement connectés.
6. **P2 — Raccorder le direct animateur, les jingles et l'animateur IA** au flux permanent.
7. **P3 — Tester les quatre jeux et l'accessibilité sur mobile et ordinateur.**

## Conclusion
Le site public répond HTTP 200. Les deux suites de tests de comptes passent et les trois API protégées refusent les appels sans session. Le flux audio permanent n'est toujours pas configuré ; la connexion propriétaire et l'isolation entre auteurs restent non validées.
