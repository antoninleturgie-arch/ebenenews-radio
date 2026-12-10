# Maintenance — 10 décembre 2026

## État vérifié du dépôt GitHub
- Dépôt : https://github.com/antoninleturgie-arch/ebenenews-radio
- Branche examinée : `main`.
- `radio-config.js` relu via l'API GitHub : `streamUrl` est une chaîne vide. Le fichier interdit explicitement d'y placer un secret.
- `radio.html` existe et contient le lecteur direct, le compte auditeur, la boutique, le journal parlé, l'espace animateur et le chat.
- Une tentative de lecture de `index.html` a renvoyé HTTP 404 via l'API de contenu GitHub. Cela suggère que le chemin racine du site Pages peut ne pas avoir de page d'accueil ; ce point doit être confirmé par une vérification HTTP indépendante ou par l'arborescence complète avant toute correction.
- `jeux.html` et le workflow Pages demandé n'ont pas été confirmés : la requête groupée a échoué sur un chemin inexistant et n'apporte aucune preuve sur ces deux fichiers.
- Le lecteur `radio.html` expose des liens vers `jeux.html` et `author-studio.html`; l'existence de ces fichiers n'a pas été confirmée pendant ce passage.

## Site public
- L'ouverture de https://antoninleturgie-arch.github.io/ebenenews-radio/ par l'outil Web a échoué (« URL not accessible »).
- Aucun code HTTP du site public n'a donc été mesuré aujourd'hui. Ne pas annoncer que le site est en ligne ou hors ligne sur cette seule base.

## Val Town — état actuel
- Le compte Val Town authentifié est `ninjantox`.
- Le val principal `ninjantox/ebenenews-radio` est public et son accès HTTP est public.
- Inventaire de la branche `main` : 12 fichiers. `main.ts` est de type HTTP, version 191 ; `listener-accounts.ts` est de type HTTP, version 190 ; `broadcast-control.ts` est de type HTTP, version 164.
- L'action `read_file` a renvoyé un objet vide pour `main.ts` et `listener-accounts.ts`. L'audit du code source demeure bloqué par cette réponse vide.
- Les projets `ebenenews-247-radio`, `ebenenews-247-server` et `ebenenews-247-setup` figurent toujours dans le compte. Leurs contenus n'ont pas tous été relus aujourd'hui ; ne pas reprendre les anciennes descriptions comme preuve d'un serveur installé.
- Aucune variable secrète n'a été lue, affichée ou modifiée.

## Tests exécutés le 10 décembre
- `listener-accounts.test.ts` : PASS — hachage historique, migration 600000, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
- `password-hash.test.ts` : PASS — création/connexion PBKDF2, rejet d'un mauvais mot de passe et migration d'un ancien hash. Avertissement Node DEP0040 concernant `punycode`, non bloquant.
- `visit-analytics-check.ts` : PASS — allowlist des pages, normalisation des chemins et fenêtres de dates.
- GET `/api/account/me` sans session : HTTP 401 `unauthorized`.
- GET `/api/author/stats` sans session : HTTP 401 `login_required`.
- GET `/api/admin/stats` sans session : HTTP 403 `admin_required`.
- Ces requêtes sont anonymes et confirment uniquement le refus sans session. Aucune connexion administrateur authentifiée ni séparation entre deux auteurs authentifiés n'a été testée.

## Statistiques
- Aucun chiffre fiable de visites, d'auditeurs simultanés, d'écoutes uniques ou de durée d'écoute n'a été récupéré.
- Les points auditeurs sont configurés côté interface à raison d'un point par cinq minutes d'écoute directe, mais le flux est vide et la mesure d'écoute effective n'a pas été validée ici. Ne pas assimiler cette règle d'interface à des statistiques d'audience vérifiées.

## Priorités maintenues
1. **P0 — Confirmer et corriger le point d'entrée GitHub Pages :** vérifier l'arborescence et le statut HTTP du chemin racine ; si `index.html` manque réellement, créer une page d'accueil non destructive qui renvoie vers les pages existantes.
2. **P0 — Diffusion permanente :** trouver un hôte média réellement disponible, installer/configurer Icecast ou AzuraCast + Liquidsoap, puis tester le flux depuis un réseau externe avant de renseigner `streamUrl`.
3. **P0 — Audit du backend Val Town :** résoudre la lecture vide des fichiers avant toute modification d'authentification.
4. **P1 — Connexion administrateur :** identifier le secret exact du mécanisme de connexion via le gestionnaire sécurisé ; ne jamais afficher sa valeur, la deviner ou la modifier.
5. **P1 — Cloisonnement Auteur :** tester deux comptes auteurs authentifiés et un administrateur.
6. **P1 — Statistiques :** distinguer visites, sessions de lecture et auditeurs réellement connectés au serveur ; mesurer la durée côté serveur.
7. **P2 — Direct et IA :** raccorder les annonces et jingles au flux, sans faire lire le journal pendant les chansons.
8. **P3 — Jeux :** confirmer les fichiers référencés et tester chaque jeu sur mobile et ordinateur.

## Conclusion
Trois suites de tests passent et trois routes protégées refusent les appels anonymes. Le code Val Town reste illisible via l'action disponible, le site public n'a pas pu être ouvert par l'outil Web et aucun flux permanent n'est configuré. Un risque de page d'accueil manquante est apparu : `index.html` renvoie 404 dans l'API GitHub, à confirmer avant correction. Aucun code applicatif, compte, rôle ou secret n'a été modifié.
