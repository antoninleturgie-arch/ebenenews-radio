# Maintenance Ébénénews 72.8 — 11 décembre 2026

## État vérifié

### GitHub
- Dépôt : `antoninleturgie-arch/ebenenews-radio`, branche `main`.
- `index.html` **existe**. Il redirige vers `radio.html`. La piste d'une page d'accueil absente signalée dans le rapport du 10 décembre est donc infirmée.
- `radio-config.js` laisse `streamUrl` vide, conformément à son commentaire : aucun flux permanent n'est encore configuré.
- `radio.html` expose les liens vers les jeux et le studio auteur.
- `jeux.html` contient quatre jeux : quiz, mémoire, réflexes et code ninja. Les contrôles sont adaptés aux petits écrans et le code ninja reste local au navigateur.
- `author-studio.html` permet la connexion, la rédaction d'annonces et le contrôle local du microphone. Son texte précise explicitement que le micro n'est pas transmis à l'antenne tant que le transport audio n'est pas installé.

### Val Town
- Projet principal : `ninjantox/ebenenews-radio`, code public et endpoint HTTP public.
- Inventaire de la branche `main` : 12 fichiers, dont `main.ts`, `listener-accounts.ts`, `listener-accounts.test.ts`, `visit-analytics-check.ts`, `broadcast-control.ts`, `live-chat.ts` et `radio-engine.ts`.
- La lecture détaillée de ces fichiers via l'outil Val Town a renvoyé des objets vides. L'audit du code d'authentification et des permissions par rôle reste donc impossible dans cette passe.
- Les trois projets de préparation 24/7 existent dans le compte, mais aucun déploiement de serveur média n'a été vérifié.

## Tests exécutés

Trois scripts Val Town ont été lancés sur `main` :
- `listener-accounts.test.ts` : PASS — hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
- `visit-analytics-check.ts` : PASS — liste blanche des pages, normalisation des chemins et fenêtres de dates.
- `password-hash.test.ts` : PASS — création/connexion PBKDF2, rejet d'un mauvais mot de passe et migration de hash historique. Un avertissement Node sur `punycode` est apparu, sans faire échouer le test.

Aucun test de connexion administrateur avec un secret réel n'a été effectué. Aucun secret n'a été lu, affiché ou modifié.

## Site public
La tentative de consultation HTTP depuis l'environnement de maintenance a échoué sur une erreur temporaire de résolution DNS. Le statut actuel du site public n'est donc pas confirmé dans cette passe.

## Mesures d'audience
Aucun chiffre fiable de visites, d'auditeurs simultanés, d'écoutes uniques ou de durée d'écoute n'a été obtenu. Les compteurs de points côté auditeur ne sont pas assimilés à des mesures indépendantes d'audience.

## Changements applicatifs
Aucun changement applicatif effectué : les sources Val Town nécessaires à l'audit n'ont pas pu être lues et aucun serveur audio n'est disponible pour tester le direct. Aucun changement destructif ou de compte n'a été réalisé.

## Priorités maintenues
1. P0 — Installer un serveur audio permanent et raccorder son URL publique dans `radio-config.js`, après test du flux.
2. P0 — Rendre lisibles les sources Val Town pour auditer l'authentification et l'isolation Auteur/Admin.
3. P1 — Tester les accès administrateur et auteur avec des sessions autorisées, sans réinitialiser de mot de passe.
4. P1 — Mesurer les écoutes et durées depuis le serveur média, sans inventer de statistiques.
5. P2 — Raccorder le micro des auteurs et les annonces IA au véritable transport audio.
6. P3 — Tester les quatre jeux sur appareils mobiles et ordinateurs réels.

Aucun déploiement audio ni réparation de connexion n'est revendiqué.
