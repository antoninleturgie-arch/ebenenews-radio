# Maintenance Ébénénews 72.8 — 17 décembre 2026

## Vérifications effectuées

### Dépôt GitHub
- Dépôt : https://github.com/antoninleturgie-arch/ebenenews-radio
- Branche inspectée : `main`.
- `index.html` existe et redirige vers `radio.html`.
- `radio-config.js` expose une configuration publique avec `streamUrl: ""`. Le commentaire précise de laisser cette valeur vide tant qu'un flux permanent n'est pas installé. Aucun secret n'est présent dans ce fichier.
- `radio.html` a été récupéré pour inspection. Aucun changement applicatif n'a été poussé pendant cette intervention.

### Site public
- L'ouverture de https://antoninleturgie-arch.github.io/ebenenews-radio/ a échoué depuis l'outil de vérification web (« URL is not accessible »).
- L'accessibilité publique et le rendu navigateur ne sont donc pas certifiés dans ce passage.

### Val Town
Projet principal : `ninjantox/ebenenews-radio`, branche `main`.
- Inventaire : 12 fichiers, dont `main.ts` (HTTP), `listener-accounts.ts`, `live-chat.ts`, `broadcast-control.ts`, `radio-engine.ts`, les modules de statistiques et leurs tests.
- `main.ts` : version 191 ; fichiers du projet jusqu'à la version 192.
- `/api/health` : HTTP 200 ; réponse `ok=true`, service `ebenenews-72-8`, mode `music`, `musicCount=3`.
- `/api/content` : HTTP 200 ; trois morceaux dans le catalogue et des annonces automatiques. Cette réponse ne prouve pas qu'un flux audio public est diffusé.
- `/api/account/me` sans session : HTTP 401.
- `/api/author/stats` sans session : HTTP 401.
- `/api/admin/stats` sans session : HTTP 403.

Projets de diffusion :
- `ninjantox/ebenenews-247-server` : un seul fichier, README.md.
- `ninjantox/ebenenews-247-radio` : un seul fichier, README.md.
- `ninjantox/ebenenews-247-setup` : une seule branche, main, version 1 ; aucun serveur opérationnel n'a été démontré.
- Le projet principal reste public côté code et côté accès HTTP. Ne pas confondre visibilité du code et contrôle d'accès des routes.

## Tests exécutés

Trois scripts Val Town ont été lancés sur la branche main :
1. `listener-accounts.test.ts` — PASS : hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
2. `password-hash.test.ts` — PASS : création/connexion PBKDF2, rejet du mauvais mot de passe et migration des anciens hachages. Avertissement Node DEP0040 concernant `punycode`, sans échec.
3. `visit-analytics-check.ts` — PASS : liste blanche des pages, normalisation des chemins et fenêtres de dates.

Ces tests ne valident pas la connexion du compte administrateur réel ni l'isolation des données entre deux auteurs.

## Sécurité et secrets
- Les routes anonymes ont été testées sans fournir de cookie ni de mot de passe.
- Aucun mot de passe ni contenu de secret n'a été lu, copié, modifié ou publié.
- La connexion administrateur avec un compte réel n'a pas été testée.
- L'isolation croisée Auteur A / Auteur B reste à tester avec deux sessions autorisées.

## Statistiques
- Catalogue : 3 morceaux renvoyés par `/api/health` et `/api/content`.
- Visiteurs, auditeurs simultanés, écoutes uniques et durées d'écoute : aucune mesure fiable obtenue pendant ce passage.
- Le nombre de morceaux n'est pas une statistique d'audience.

## Priorités conservées

1. **P0 — Diffusion permanente :** choisir et déployer un serveur audio réellement accessible en HTTPS ; seulement ensuite renseigner `streamUrl`.
2. **P0 — Direct animateur :** transmettre le micro au serveur audio et tester depuis un appareil extérieur.
3. **P1 — Sécurité admin :** tester la connexion existante sans réinitialiser ni exposer de secret ; vérifier les pages protégées.
4. **P1 — Isolation Auteur :** tester deux comptes distincts et confirmer qu'un auteur ne peut lire/modifier que ses propres données.
5. **P1 — Statistiques :** instrumenter les écoutes côté serveur, dédupliquer les auditeurs et mesurer les durées avec des règles documentées.
6. **P2 — Animateur IA :** déclencher les annonces uniquement entre les morceaux, sans superposition.
7. **P3 — Jeux :** effectuer des tests réels sur téléphone et ordinateur.

## Bilan de cette intervention
Aucun code applicatif ni réglage de compte n'a été modifié. Un rapport de maintenance et une liste de priorités ont été ajoutés au dépôt. Aucune diffusion 24/7, connexion administrateur réelle ou statistique d'audience n'est déclarée comme opérationnelle sans preuve.
