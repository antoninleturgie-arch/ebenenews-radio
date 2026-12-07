# Maintenance — 7 décembre 2026

## État vérifié

### GitHub
- Dépôt : `antoninleturgie-arch/ebenenews-radio`, branche par défaut.
- `radio-config.js` relu : `streamUrl` est toujours vide. Le fichier précise de ne placer aucun secret dans cette configuration publique.
- `streaming/README.md` relu : GitHub Pages sert l'interface, pas le moteur audio. Le guide distingue correctement serveur permanent, AutoDJ, direct micro et URL publique d'écoute.
- Aucun changement applicatif n'a été poussé pendant cette reprise.

### Val Town
- Le projet principal `ninjantox/ebenenews-radio` est accessible, code et endpoints publics.
- La branche `main` est en version 192 et comporte 12 fichiers. L'endpoint HTTP principal est `main.ts`.
- Les trois projets 24/7 (`ebenenews-247-radio`, `ebenenews-247-server`, `ebenenews-247-setup`) contiennent chacun uniquement `README.md`. Aucun moteur audio n'y est installé.
- Les actions `read_file` ont renvoyé un résultat vide pour `main.ts`, `broadcast-control.ts`, `listener-accounts.ts` et `visit-analytics.ts`. L'audit ligne par ligne reste bloqué par cette réponse vide.

## Tests exécutés le 7 décembre

1. `listener-accounts.test.ts` : PASS. Journal : hachage historique, migration 600000, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
2. `visit-analytics-check.ts` : PASS. Journal : liste blanche des pages, normalisation des chemins et fenêtres de dates.
3. GET anonyme `/api/account/me` : HTTP 401 `unauthorized`.
4. GET anonyme `/api/author/stats` : HTTP 401 `login_required`.
5. GET anonyme `/api/admin/stats` : HTTP 403 `admin_required`.

Ces réponses confirment uniquement le refus des requêtes anonymes sur les routes testées. Elles ne démontrent ni la réussite de la connexion administrateur ni l'isolation des données entre deux auteurs authentifiés.

## Site public
L'ouverture de `https://antoninleturgie-arch.github.io/ebenenews-radio/` a échoué dans l'outil de consultation (URL inaccessible). Aucun statut HTTP indépendant ni test visuel n'est revendiqué.

## Sécurité
- Aucun mot de passe, secret ou contenu de variable d'environnement n'a été lu.
- Aucun compte, rôle ou secret n'a été modifié.
- Aucun test de connexion propriétaire n'a été effectué.
- Le code source Val Town n'a pas pu être inspecté à cause des réponses vides de `read_file`.

## Statistiques
Aucune nouvelle mesure d'audience ou d'écoute n'a été obtenue. Les pages vues, visiteurs uniques, auditeurs simultanés, durées d'écoute et classements musicaux ne sont pas chiffrés dans ce rapport.

## Changements
Aucun code applicatif, rôle, secret, configuration de diffusion ou déploiement n'a été modifié. Ce document consigne les vérifications réellement exécutées.

## Priorités
1. **P0 — Hôte audio permanent** : installer un serveur média réellement actif et joignable depuis Internet. Les trois vals 24/7 actuels ne sont que des fichiers README.
2. **P0 — Lecture du code Val Town** : résoudre l'échec de `read_file` pour permettre l'audit serveur.
3. **P1 — Connexion administrateur** : tester le parcours réel uniquement si le secret est déjà accessible dans un gestionnaire sécurisé, sans le révéler ni le changer.
4. **P1 — Isolation Auteur** : vérifier les accès avec deux auteurs distincts et un administrateur, une fois le code lisible.
5. **P1 — Statistiques d'écoute** : mesurer côté serveur audio, pas seulement via le navigateur.
6. **P2 — Animateur IA, jingles et direct** : raccorder au flux réel après installation audio.
7. **P3 — Jeux et accessibilité** : tester les quatre jeux sur téléphone et ordinateur.

## Résultat
Deux suites de tests passent. Les trois API testées refusent les appels anonymes. Le flux public reste non configuré et aucun serveur média permanent n'est installé dans les trois projets Val Town 24/7.
