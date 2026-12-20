# Maintenance Ébénénews — 20 décembre 2026

## État vérifié

- Dépôt GitHub : branche principale active. Dernier commit observé : `c67928fe9aa37438aac2a7144bcabaa0c4641d74` (« Améliore la direction et le dérapage », 20 décembre 2026).
- `radio.html` contient le lecteur, les points d'écoute, le chat, l'espace animateur et les thèmes saisonniers. La piste de Noël est injectée dans la liste musicale côté navigateur lorsque le thème courant est Noël. Elle n'est pas ajoutée au catalogue serveur persistant.
- API Val Town `/api/content` : réponse HTTP 200, catalogue observé de 3 morceaux et annonces. Il s'agit d'un instantané, pas d'une statistique d'audience.
- Contrôles sans session : `/api/account/me` répond 401, `/api/admin/stats` répond 403 (`admin_required`) et `/api/author/stats` répond 401 (`login_required`). La page `/admin` renvoie une coquille HTML 200 ; l'accès aux données d'administration doit donc rester conditionné aux API protégées.
- La variable d'environnement `EBENE_ADMIN_PASSWORD` est présente et non vide dans la configuration du Val. Sa valeur n'a pas été lue. Aucun mot de passe n'a été testé, modifié ou réinitialisé.
- Tests exécutés dans Val Town : `password-hash.test.ts` réussi (PBKDF2, rejet d'un mauvais mot de passe, migration de hash historique) ; `listener-accounts.test.ts` réussi (hash, migration, mauvais mot de passe, paramètres invalides et calcul/verrouillage des points).
- L'URL GitHub Pages n'a pas pu être vérifiée depuis cet environnement : résolution DNS indisponible pour `antoninleturgie-arch.github.io`. Aucun déploiement n'est affirmé.

## Alerte plateforme — priorité critique

Val Town a annoncé la fin de ses services au **10 janvier 2027**. Le mode lecture seule du code a commencé le **10 décembre 2026** ; les applications continuent temporairement à fonctionner. La radio dépend encore de plusieurs Vals HTTP (API principale, chat, comptes auditeurs et contrôle de diffusion). Une migration et une sauvegarde des données doivent donc être préparées avant l'arrêt.

Références officielles :
- Annonce : https://blog.val.town/winding-down
- Guide de migration : https://docs.val.town/migration
- Comparaison des plateformes : https://docs.val.town/migration/where-to-migrate

## Priorités de maintenance

1. **Critique — migration hors Val Town avant le 10 janvier 2027** : inventorier les routes et dépendances, exporter SQLite et blobs, copier les secrets via une configuration sécurisée, porter les API, puis tester les flux d'authentification, points, chat, auteurs, administration et diffusion. Ne pas couper l'ancien backend avant validation du nouveau.
2. **Haute — sécurité admin/auteur** : tester une vraie connexion avec le secret déjà configuré dans l'interface sécurisée, puis vérifier les pages et API protégées avec une session valide et sans session. Ne pas révéler le secret dans les rapports.
3. **Haute — statistiques** : valider la source des visites, des écoutes et des auditeurs simultanés ; distinguer pages vues, sessions et écoutes uniques. Aucun total fiable d'audience n'est établi dans ce passage.
4. **Moyenne — playlist** : transférer les titres saisonniers dans le catalogue serveur, vérifier les droits et la lecture réelle. La piste de Noël actuellement affichée côté navigateur n'est pas une entrée persistante du catalogue.
5. **Moyenne — site public** : vérifier le rendu GitHub Pages et les parcours mobiles dès que l'hébergement est accessible.

## Changements réalisés pendant ce passage

- Ajout de ce rapport de maintenance et de la liste de priorités.
- Aucun changement au code d'exécution ni aux secrets : priorité donnée à la traçabilité et à la préparation de migration pour éviter une modification risquée d'un backend proche de sa fin de service.
