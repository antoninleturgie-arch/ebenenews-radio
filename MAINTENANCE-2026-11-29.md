# Maintenance Ébénénews 72.8 — 29 novembre 2026

## Amélioration livrée : quatrième jeu « Code ninja »

- Ajout d'un jeu de déduction d'un code secret de trois chiffres distincts, avec huit essais.
- Indices séparant les chiffres bien placés et ceux présents à une autre position.
- Saisie optimisée pour clavier mobile (`inputmode=numeric`), compatible clavier et souris.
- Les résultats restent dans la page : aucun compte, cookie, stockage distant ou appel réseau n'est utilisé.
- La logique est isolée dans `secret-code.js` et testée dans `secret-code.test.js`.
- La page `jeux.html` conserve le quiz, la mémoire et le test de réflexes ; le texte de présentation indique maintenant quatre jeux.

## Fichiers et fusion

- `jeux.html`
- `secret-code.js`
- `secret-code.test.js`
- `.github/workflows/validate.yml`
- `README.md`
- PR #4 : https://github.com/antoninleturgie-arch/ebenenews-radio/pull/4
- Commit fusionné : https://github.com/antoninleturgie-arch/ebenenews-radio/commit/483535e7892f3a104e0e36eb777915a1b9e69a51

## Tests et publication

- Validation GitHub Actions du PR #4, run 69 : **success**.
- Validation après fusion sur `main`, run 70 : **success**.
- Déploiement GitHub Pages, run 111 : **success**.
- Contrôle public après déploiement :
  - `jeux.html` : HTTP 200, le texte « Code ninja » et le formulaire sont présents.
  - `secret-code.js` : HTTP 200.
  - `radio.html` : HTTP 200.
  - `author-studio.html` : HTTP 200.
- Les tests du nouveau jeu couvrent la génération d'un code à chiffres distincts, les zéros initiaux, le comptage des positions, les chiffres répétés et les entrées invalides.
- Le contrôle est statique et automatisé ; aucune simulation de navigateur mobile/ordinateur n'a été exécutée.

## Vérifications Val Town

Projet principal : `ninjantox/ebenenews-radio`, branche `main`, version 190.

- `GET /api/health` : HTTP 200 ; service disponible, 3 morceaux.
- `GET /api/content` : HTTP 200 ; 3 morceaux, 0 programme, 9 annonces RSS brutes.
- `GET /api/radio-state` : HTTP 200 ; état logique `music`, prochain flash annoncé à 19:00. Cet état ne prouve pas qu'un flux audio est reçu.
- Chat public : HTTP 200, 10 messages. Deux réponses administrateur historiques identiques restent présentes ; aucune donnée n'a été supprimée.
- Contrôle du direct : HTTP 200, état `off`.
- API sans session : `/api/account/me` 401 ; `/api/admin/stats` 403 ; `/api/admin/online` 403 ; `/api/author/stats` 401 ; `/api/author/listening-stats` 401 ; endpoint `/me` des comptes auditeurs 401.
- Les refus sans session sont confirmés ; aucune connexion réussie au compte propriétaire n'a été tentée.

## Diffusion, récompenses et secrets

- `radio-config.js` conserve `streamUrl: ""`.
- `broadcast-control.ts` annonce `audioTransport: not-configured` : il gère les sessions, mais ne transporte pas le son.
- Les projets Val Town `ebenenews-247-radio`, `ebenenews-247-server` et `ebenenews-247-setup` ne contiennent chacun qu'un README ; aucun serveur média n'est installé.
- La variable d'environnement dédiée aux réponses administrateur du chat est présente et non vide selon les métadonnées, mais sa valeur n'a pas été lue. Elle ne prouve pas que le mot de passe du compte administrateur principal fonctionne.
- Les récompenses d'écoute restent verrouillées par défaut ; aucune variable d'activation des récompenses n'est configurée.
- Aucun mot de passe n'a été consulté, deviné, réinitialisé ou modifié.

## Priorités conservées

1. **P0 — Flux audio permanent :** installer un serveur média réellement actif (AzuraCast/Icecast ou équivalent), obtenir l'URL publique et la tester depuis un réseau extérieur avant de renseigner `radio-config.js`.
2. **P1 — Mesure fiable :** recueillir démarrages, durées et auditeurs uniques depuis le serveur média, et non depuis les seuls signaux navigateur.
3. **P1 — Récompenses :** garder les crédits désactivés tant que l'écoute n'est pas confirmée côté serveur audio.
4. **P1 — Espace Auteur :** alimenter les statistiques par auteur et contenu, puis tester l'isolation avec deux sessions auteurs distinctes.
5. **P1 — Connexion administrateur :** tester une connexion propriétaire autorisée et une réponse au chat, sans lire ni modifier le secret.
6. **P2 — Programmes et animateur IA :** ajouter une programmation réelle et garantir que les annonces ne coupent pas les morceaux.
7. **P2 — Chat :** sauvegarder avant toute correction des deux réponses historiques dupliquées.
8. **P3 — Qualité :** tester les quatre jeux et le lecteur sur téléphone et ordinateur dans un vrai navigateur.

## État de reprise

Le dépôt `main` est à jour sur le commit ci-dessus. La prochaine priorité technique reste le serveur audio permanent ; le quatrième jeu est désormais publié.
