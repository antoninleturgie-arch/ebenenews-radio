# Maintenance — 5 décembre 2026

## État vérifié

### GitHub
- Dépôt : `antoninleturgie-arch/ebenenews-radio`, branche `main`.
- Dernier commit observé : `d4b88558267ea92e19e0c30930e6598426d8f80d` (rapport du 4 décembre).
- Le workflow « Vérifier le site radio » associé au dernier commit observé a terminé avec `success` (run 81).
- `radio-config.js` a été relu : `streamUrl` est toujours vide. Aucun flux public ne doit être annoncé comme actif.
- `streaming/README.md` confirme que GitHub Pages n'héberge que l'interface et que le modèle Liquidsoap ne constitue pas un serveur prêt à démarrer.

### Val Town
L'accès est disponible pendant ce passage.
- Le compte Val Town contient le projet `ninjantox/ebenenews-radio`.
- Inventaire racine : 12 fichiers.
- Versions observées : `main.ts` v191, `visit-analytics.ts` v192, `visit-analytics-check.ts` v192, `listener-accounts.ts` v190, `listener-accounts.test.ts` v190, `broadcast-control.ts` v164, `radio-engine.ts` v172, `live-chat.ts` v158.
- Les trois projets de diffusion `ebenenews-247-radio`, `ebenenews-247-server` et `ebenenews-247-setup` ne contiennent chacun qu'un README. Aucun serveur média n'y est installé.
- La lecture de code via l'action Val Town a renvoyé une réponse vide dans cet environnement ; le contenu des routes n'a donc pas été audité ligne par ligne.
- Aucun secret n'a été lu, listé ou modifié.

## Tests réellement exécutés

Deux scripts de test Val Town ont été lancés :
1. `listener-accounts.test.ts` : PASS. Le journal confirme les scénarios de hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
2. `visit-analytics-check.ts` : PASS. Le journal confirme la liste blanche des pages, la normalisation des chemins et les fenêtres de dates.

Ces tests ne prouvent pas qu'une connexion au compte propriétaire réussit. Aucune connexion administrateur réelle n'a été tentée.

## Site public
L'ouverture directe de GitHub Pages a échoué depuis l'outil de consultation. Le rendu et le statut HTTP du site n'ont donc pas été vérifiés indépendamment pendant ce passage. Le succès du workflow de validation ne remplace pas ce contrôle externe.

## Mesures disponibles
- Le compteur agrégé de pages vues existe dans le code du site et de Val Town, mais aucune lecture de données agrégées n'a été possible pendant ce passage.
- Auditeurs en direct, écoutes uniques, durées d'écoute et popularité des titres : non confirmés.
- Aucun chiffre d'audience n'est avancé.

## Sécurité
- Aucun mot de passe ni secret n'a été consulté.
- Aucun secret, compte, rôle ou réglage d'authentification n'a été modifié.
- Les tests automatisés d'authentification passent, mais ils ne remplacent pas un test de connexion propriétaire avec le secret déjà configuré.
- Les pages HTML publiques/protégées et les réponses des API n'ont pas pu être testées en HTTP depuis cet environnement.

## Priorités maintenues

1. **P0 — Hôte audio permanent** : identifier une machine réellement disponible, compatible Docker/Podman et accessible depuis Internet. AzuraCast/Icecast ne peuvent pas tourner sur GitHub Pages ou dans un Val de script.
2. **P0 — Audit backend ligne par ligne** : résoudre l'anomalie de lecture des fichiers Val Town, puis vérifier les contrôles de rôle et l'isolation des données auteur/admin.
3. **P1 — Mise en service du flux** : installer le serveur média, charger uniquement des fichiers dont les droits de diffusion sont acquis, puis tester le flux depuis un réseau mobile externe.
4. **P1 — Statistiques d'écoute** : alimenter les métriques depuis les événements du serveur média, pas depuis des déclarations client.
5. **P1 — Connexion administrateur** : tester le parcours réel uniquement avec le secret existant, sans l'afficher ni le modifier.
6. **P2 — Animateur IA, jingles et programmes** : raccorder au flux après mise en service audio.
7. **P3 — Jeux et accessibilité** : tester les quatre jeux sur téléphone et ordinateur.

## Résultat de ce passage

- Amélioration fonctionnelle : aucune modification applicative n'a été faite, car le flux est absent et le code backend n'a pas pu être relu de façon fiable.
- Vérification utile : les deux suites de tests Val Town ont été exécutées et ont réussi ; l'inventaire réel des trois projets 24/7 confirme qu'ils ne contiennent pas de serveur.
- Ce rapport est le seul fichier ajouté. Aucun déploiement applicatif ni changement destructif n'a été effectué.
