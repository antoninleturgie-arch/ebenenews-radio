# Maintenance Ébénénews 72.8 — 14 décembre 2026

## Vérifications du dépôt GitHub

Dépôt : https://github.com/antoninleturgie-arch/ebenenews-radio (branche main).

- `index.html` existe et redirige vers `radio.html`.
- `radio-config.js` expose une configuration publique avec `streamUrl: ""`. Ne pas renseigner d'URL fictive et ne jamais y placer de secret.
- Le dernier rapport du 13 décembre documente le stub `server-bridge.js` et l'absence de flux permanent.
- Aucun fichier applicatif n'a été modifié pendant cette maintenance.

## Val Town — inventaire actuel

Projet principal : `ninjantox/ebenenews-radio`, branche `main`, inventaire de 12 fichiers. L'endpoint du fichier HTTP principal est présent dans l'inventaire Val Town.

La lecture de `main.ts` via l'action de lecture a renvoyé un résultat vide ; aucun audit ligne par ligne ni validation des rôles n'est revendiqué.

Les projets suivants ont été vérifiés individuellement :
- `ebenenews-247-radio` : un seul fichier, `README.md`.
- `ebenenews-247-server` : un seul fichier, `README.md`.
- `ebenenews-247-setup` : un seul fichier, `README.md`.

Ils ne constituent donc pas encore un serveur média opérationnel.

## Tests exécutés pendant cette maintenance

- `listener-accounts.test.ts` — PASS : hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
- `password-hash.test.ts` — PASS : création/connexion PBKDF2, rejet d'un mauvais mot de passe et migration d'un ancien hash. Avertissement Node DEP0040 concernant `punycode`, sans échec.
- `visit-analytics-check.ts` — PASS : liste blanche des pages, normalisation des chemins et fenêtres de dates.

## Site public et endpoints

Les deux pages GitHub Pages (racine et `radio.html`) n'ont pas pu être ouvertes par l'outil de consultation : erreur interne d'accès. Les endpoints Val Town n'ont pas non plus pu être consultés par l'outil web. Ces échecs d'accès de l'outil ne prouvent pas que les services sont hors ligne ; leur état HTTP n'est pas certifié pendant ce passage.

## Statistiques

Aucune nouvelle mesure d'audience n'a été obtenue. Visites, auditeurs simultanés, écoutes uniques, durées d'écoute et classements restent non confirmés. Ne pas confondre nombre d'éléments du catalogue et audience.

## Sécurité administrateur

Aucun secret n'a été consulté, copié ou modifié. Les tests PBKDF2 prouvent le fonctionnement de fonctions de hachage et de vérification testées, pas le succès de la connexion du compte administrateur de production. Les protections de routes doivent être revalidées avec des requêtes HTTP réelles lorsque l'accès réseau le permet. Le cloisonnement entre deux auteurs n'est pas validé.

## Changements

Cette maintenance ajoute uniquement ce rapport documentaire. Aucun code applicatif, compte, rôle, secret, configuration audio ou contenu musical n'a été modifié. Aucun déploiement n'est revendiqué.

## Priorités maintenues

1. **P0 — Diffusion permanente** : choisir/héberger un serveur média réellement disponible, puis vérifier une lecture externe avant de renseigner `streamUrl`.
2. **P0 — Direct animateur** : acheminer le microphone vers le même serveur média ; l'autorisation micro dans le navigateur ne prouve pas la transmission aux auditeurs.
3. **P1 — Connexion administrateur** : tester le parcours réel avec le secret destiné à cette connexion, sans le révéler ni le modifier.
4. **P1 — Cloisonnement Auteur** : tester deux comptes auteurs et vérifier qu'ils ne voient que leurs propres données.
5. **P1 — Mesures** : valider les événements côté serveur avant d'afficher des écoutes uniques, durées ou auditeurs en direct.
6. **P2 — Animateur IA** : raccorder les annonces au flux sans interrompre les morceaux.
7. **P3 — Jeux** : effectuer des tests tactiles et clavier sur téléphone et ordinateur.
