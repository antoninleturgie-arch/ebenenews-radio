# Maintenance — 6 décembre 2026

## État vérifié

### GitHub
- Dépôt : `antoninleturgie-arch/ebenenews-radio`, branche `main`.
- `radio-config.js` relu sur la branche par défaut : `streamUrl` est toujours vide.
- Le commentaire de configuration précise de ne pas y placer de secret.
- `streaming/README.md` relu : GitHub Pages sert l'interface, pas le moteur audio. Le guide décrit AzuraCast/Icecast, l'AutoDJ et les contrôles de mise en service.
- Le fichier musical de 2 octets signalé lors des maintenances précédentes n'a pas été remplacé sans source audio autorisée.

### Val Town
- Inventaire confirmé : projet principal `ninjantox/ebenenews-radio`, 12 fichiers.
- Fichiers HTTP confirmés : `main.ts`, `live-chat.ts`, `listener-accounts.ts`, `broadcast-control.ts`.
- Les trois projets `ebenenews-247-radio`, `ebenenews-247-server` et `ebenenews-247-setup` ne contiennent chacun qu'un seul `README.md`. Aucun serveur média n'y est installé.
- La lecture de code via `read_file` a renvoyé un objet vide pour les cinq fichiers demandés ; l'audit ligne par ligne reste donc impossible via cette action.

## Tests exécutés le 6 décembre

1. `listener-accounts.test.ts` : PASS. Le journal confirme le hachage historique, la migration, le rejet d'un mauvais mot de passe, le contrôle des itérations, le verrouillage des récompenses par défaut et le calcul des points.
2. `visit-analytics-check.ts` : PASS. Le journal confirme la liste blanche des pages, la normalisation des chemins et les fenêtres de dates.
3. Requête GET anonyme `/api/account/me` : HTTP 401 `unauthorized`.
4. Requête GET anonyme `/api/author/stats` : HTTP 401 `login_required`.
5. Requête GET anonyme `/api/admin/stats` : HTTP 403 `admin_required`.

Ces trois réponses confirment que les routes API testées refusent les accès anonymes. Elles ne prouvent pas la réussite d'une connexion propriétaire ni l'isolation d'un auteur connecté.

## Site public
L'ouverture de `https://antoninleturgie-arch.github.io/ebenenews-radio/` par l'outil de consultation a échoué (URL inaccessible depuis cet environnement). Aucun statut HTTP du site n'est revendiqué pour ce passage.

## Sécurité
- Aucun mot de passe ou secret n'a été consulté, copié, modifié ou réinitialisé.
- Aucun test de connexion administrateur avec un secret n'a été effectué.
- Aucun rôle ni compte n'a été modifié.
- Aucun test de contournement avec cookie ou session valide n'a été tenté.

## Mesures
Aucune nouvelle statistique de fréquentation ou d'écoute n'a été lue. Pages vues, visiteurs uniques, auditeurs simultanés, durées et popularité musicale ne sont pas chiffrés dans ce rapport.

## Changements
Aucun code applicatif ni configuration de diffusion n'a été modifié. Ce rapport documente les contrôles réellement exécutés et les blocages constatés.

## Priorités
1. **P0 — Hôte audio permanent** : installer un serveur de diffusion réel sur une machine toujours active et accessible depuis Internet.
2. **P0 — Accès de lecture Val Town** : corriger/contourner l'échec de l'action de lecture de code afin d'auditer les contrôles serveur et l'isolation des données.
3. **P1 — Connexion administrateur** : tester uniquement avec le secret déjà configuré, sans l'exposer ni le changer.
4. **P1 — Isolation Auteur** : vérifier les données avec deux comptes auteurs distincts et un compte admin.
5. **P1 — Statistiques d'écoute** : produire les mesures depuis les événements du serveur audio, pas depuis des déclarations du navigateur.
6. **P2 — Animateur IA, jingles et programmes** : raccorder au flux après mise en service audio.
7. **P3 — Jeux et accessibilité** : tester les quatre jeux sur téléphone et ordinateur.

## Résultat
Deux suites de tests passent et les trois API protégées testées refusent les appels anonymes. Le flux reste non configuré et les projets 24/7 restent des coquilles documentaires. Aucun déploiement audio n'est revendiqué.
