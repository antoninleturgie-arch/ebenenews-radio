# Maintenance Ébénénews 72.8 — 28 novembre 2026

## Amélioration intégrée : dédoublonnage RSS tenant compte de la source

- Le filtre précédent traitait toutes les annonces `auto-news` comme appartenant au même flux, même lorsque le champ `source` désignait des médias différents.
- Cela pouvait masquer une dépêche d'une autre rédaction si son texte était très proche d'une annonce déjà affichée.
- `announcement-utils.js` inclut désormais la source normalisée dans la clé de dédoublonnage exact.
- La comparaison approximative (Jaccard >= 0,82, au moins 12 mots) ne s'applique désormais que lorsque les deux annonces ont la même source renseignée. Si les deux sources sont absentes, le comportement de secours pour deux annonces `auto-news` est conservé.
- Les annonces de médias différents sont conservées, même si leur texte est identique ou presque identique.
- Seul l'affichage du navigateur est filtré. Aucune annonce ni donnée de Val Town n'a été modifiée.

## Fichiers et fusion

- `announcement-utils.js`
- `announcement-utils.test.js`
- PR #3 : https://github.com/antoninleturgie-arch/ebenenews-radio/pull/3
- Fusion squash dans `main`, commit : https://github.com/antoninleturgie-arch/ebenenews-radio/commit/f8ee49ffa914b12c2879c4672cd77f13bea6cb15

## Tests exécutés

- Tests Node locaux : 8/8 réussis.
- Cas couverts : doublon exact d'une même source, trois variantes d'un sujet du même média, sujets distincts, deux textes proches de médias différents, texte identique attribué à deux médias, normalisation des accents/casse/ponctuation, entrées invalides et absence de mutation du tableau.
- GitHub Actions avant fusion, run 66 : success.
- GitHub Actions après fusion, run 67 : success.
- Déploiement GitHub Pages après fusion, run 109 : success.
- La récupération directe de GitHub Pages depuis l'environnement de contrôle n'a pas abouti ; le succès du workflow de déploiement est confirmé, mais le chargement HTTP externe n'a pas été vérifié ici.

## Vérifications Val Town

Projet principal : `ninjantox/ebenenews-radio`.

- `main.ts` : version 187.
- `listener-accounts.ts` et son test : version 190.
- `live-chat.ts` : version 158.
- `broadcast-control.ts` : version 164.
- `GET /api/health` : HTTP 200, service disponible, 3 morceaux.
- `GET /api/content` : HTTP 200, 3 morceaux, 0 programme, 9 annonces RSS brutes.
- `GET /api/radio-state` : HTTP 200, état logique `music` ; cela ne prouve pas qu'un flux audio est reçu par des auditeurs.
- `GET live-chat.ts/` : HTTP 200, 10 messages. Deux réponses administrateur identiques apparaissent dans l'historique ; aucune ligne n'a été supprimée.
- `GET broadcast-control.ts/` : HTTP 200, `audioTransport: not-configured`.
- `GET /admin` et `GET /site` : HTTP 200 (interfaces HTML).
- Sans session : `/api/admin/stats` et `/api/admin/online` répondent 403 ; `/api/author/stats`, `/api/author/listening-stats` et `/api/account/me` répondent 401.

## Secrets et connexion administrateur

- Les métadonnées Val Town indiquent une variable `EBENE_ADMIN_PASSWORD` non vide, décrite comme destinée aux réponses administrateur du chat. Sa valeur n'a pas été lue.
- Aucun groupe de variables d'environnement n'est attaché au projet principal.
- Cette variable ne prouve pas que le compte administrateur principal peut se connecter.
- Aucune connexion au compte propriétaire n'a été tentée ; aucun mot de passe n'a été deviné, lu, réinitialisé ou modifié.
- Les pages HTML peuvent répondre 200 sans session ; les API de données privées refusent les accès non authentifiés. La protection des pages et des données doit donc être évaluée séparément.

## Préparation du flux permanent

Les trois projets Val Town `ebenenews-247-radio`, `ebenenews-247-server` et `ebenenews-247-setup` ne contiennent chacun qu'un `README.md`. Aucun ne contient un serveur audio exécutable ni une variable d'environnement de diffusion. Le projet de contrôle confirme toujours que le transport audio n'est pas configuré.

## Priorités conservées pour la prochaine reprise

1. **P0 — Flux audio permanent :** installer/configurer un serveur média réellement exécuté en continu (AzuraCast/Icecast ou équivalent), obtenir une URL publique et la tester depuis un réseau extérieur avant de renseigner `radio-config.js`.
2. **P1 — Mesure fiable :** recueillir démarrages, durées et auditeurs uniques pseudonymisés depuis le serveur média ; ne pas assimiler les sessions de compte ou les heartbeats navigateur à une écoute réelle.
3. **P1 — Récompenses :** garder les crédits désactivés tant que l'écoute n'est pas confirmée côté serveur audio.
4. **P1 — Espace Auteur :** alimenter les statistiques par auteur et contenu depuis les écoutes vérifiées, puis tester l'isolation avec deux sessions auteurs distinctes.
5. **P1 — Connexion administrateur :** tester une connexion propriétaire autorisée et une réponse au chat depuis l'interface, sans lire ni modifier le secret.
6. **P2 — Chat historique :** examiner les deux anciens stockages et sauvegarder avant toute migration ; ne pas supprimer les messages existants.
7. **P2 — Programmes et animateur :** ajouter une vraie programmation et fiabiliser les annonces personnelles sans couper les morceaux.
8. **P3 — Jeux et qualité :** tester les trois jeux et le lecteur sur téléphone et ordinateur ; examiner l'avertissement Node `punycode` avant toute mise à jour de dépendance.
