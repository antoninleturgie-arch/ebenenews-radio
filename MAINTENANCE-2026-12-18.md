# Maintenance Ébénénews 72.8 — 18 décembre 2026

## Vérifications effectuées

### Dépôt GitHub
Dépôt : https://github.com/antoninleturgie-arch/ebenenews-radio
Branche inspectée : `main`.

- `index.html` existe et redirige vers `radio.html` (redirection meta et JavaScript).
- `radio-config.js` conserve `streamUrl: ""`. C'est cohérent tant qu'aucun flux permanent n'est déployé ; ne pas renseigner d'URL fictive.
- `radio.html` contient toujours la règle CSS `#newsSection{display:none!important}`, ce qui masque visuellement la section Journal.
- Aucun fichier applicatif n'a été modifié dans ce passage.

### Site public
- Tentative d'ouverture de https://antoninleturgie-arch.github.io/ebenenews-radio/ depuis le contrôle web : URL inaccessible dans cet environnement.
- Le site public n'est donc pas certifié accessible ni testé visuellement pendant cette intervention.

### Val Town — projet principal
Projet : `ninjantox/ebenenews-radio`, branche `main`.
- Détail du projet : code public, accès HTTP public ; 8 branches.
- Inventaire de `main` : 12 fichiers. Le fichier HTTP `main.ts` est en version 191 ; l'inventaire des fichiers du projet indique la version 192 comme version courante de certains fichiers. Dernière mise à jour observée : 1er décembre 2026.
- `GET /api/health` : HTTP 200, `ok=true`, service `ebenenews-72-8`, mode `music`, `musicCount=3`.
- `GET /api/content` : HTTP 200, catalogue de trois morceaux et annonces automatiques. Cette réponse ne démontre ni diffusion audio ni lecture effective des annonces.
- La réponse de contenu contient des annonces automatiques alors que la section Journal est masquée dans `radio.html`. Le masquage d'interface ne prouve pas à lui seul que tous les chemins de lecture audio des annonces sont désactivés ; ce point reste à auditer dans le moteur radio avant toute modification.
- Les routes anonymes ont été testées sans cookie d'authentification :
  - `GET /api/account/me` : HTTP 401.
  - `GET /api/author/stats` : HTTP 401.
  - `GET /api/admin/stats` : HTTP 403.

### Projets de diffusion 24/7
Inventaire confirmé :
- `ninjantox/ebenenews-247-server` : un seul fichier, `README.md`.
- `ninjantox/ebenenews-247-radio` : un seul fichier, `README.md`.
- `ninjantox/ebenenews-247-setup` : un seul fichier, `README.md`.
Aucun serveur audio permanent opérationnel n'est démontré.

## Tests exécutés sur Val Town

Les trois scripts ont été exécutés sur la branche `main` :
1. `listener-accounts.test.ts` — PASS : hachage historique, migration 600000, rejet du mauvais mot de passe, itérations invalides, verrouillage des récompenses et calcul des points.
2. `password-hash.test.ts` — PASS : création/connexion PBKDF2, rejet du mauvais mot de passe et migration des anciens hachages. Avertissement Node DEP0040 concernant `punycode`, sans échec.
3. `visit-analytics-check.ts` — PASS : liste blanche des pages, normalisation des chemins et fenêtres de dates.

Ces tests ne valident pas la connexion du compte administrateur réel, l'isolation Auteur A/Auteur B, ni le flux audio.

## Sécurité et secrets
- Les réponses anonymes 401/403 confirment le refus des routes protégées sans session.
- La connexion administrateur avec un compte réel n'a pas été testée.
- L'isolation croisée entre deux comptes Auteur n'a pas été testée.
- Aucun secret n'a été lu, affiché, modifié ou publié. Aucun mot de passe n'a été deviné ou réinitialisé.

## Statistiques disponibles
- Catalogue : 3 morceaux.
- Visiteurs, auditeurs simultanés, écoutes uniques et durée d'écoute : aucune mesure fiable obtenue pendant ce passage.
- Le nombre de morceaux et le nombre d'annonces retournées par l'API ne sont pas des statistiques d'audience.

## Priorités conservées

1. **P0 — Diffusion permanente :** choisir et déployer un serveur audio réellement accessible en HTTPS ; tester la lecture depuis un appareil extérieur ; renseigner `streamUrl` uniquement après validation.
2. **P0 — Direct animateur :** transmettre réellement le microphone au serveur audio et tester depuis un appareil extérieur.
3. **P0 — Annonces / journal :** auditer le moteur radio et ses déclencheurs pour garantir qu'aucune annonce ou information n'est lue pendant un morceau et que le journal reste absent de l'interface publique. Ne pas supprimer le catalogue d'annonces sans validation.
4. **P1 — Sécurité admin :** tester la connexion existante sans réinitialiser ni exposer de secret ; vérifier l'accès aux pages protégées après authentification.
5. **P1 — Isolation Auteur :** tester deux comptes distincts et confirmer qu'un auteur ne peut lire/modifier que ses propres données.
6. **P1 — Statistiques :** instrumenter les écoutes côté serveur, dédupliquer les auditeurs et mesurer les durées avec des règles documentées.
7. **P2 — Animateur IA :** déclencher les annonces uniquement entre les morceaux, sans superposition.
8. **P3 — Jeux :** effectuer des tests réels sur téléphone et ordinateur.

## Bilan
Le backend répond en HTTP 200 et les trois scripts automatisés passent. Les routes de compte, Auteur et Admin refusent les accès anonymes. Le flux permanent, la connexion administrateur réelle, l'isolation inter-auteurs et les mesures d'audience ne sont pas validés. Aucun changement applicatif ni réglage de compte n'a été effectué. Ce rapport conserve l'état vérifié et les prochaines étapes sans prétendre qu'une diffusion ou une authentification réelle est réparée.
