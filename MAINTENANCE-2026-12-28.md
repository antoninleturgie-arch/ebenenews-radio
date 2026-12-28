# Maintenance — 28 décembre 2026

## Résumé

Audit en lecture seule du dépôt GitHub, du site public, des endpoints Val Town, de SQLite et du Blob Storage. Aucun compte, secret, contenu ou paramètre de diffusion n'a été modifié.

## Dépôt GitHub

- Dépôt : https://github.com/antoninleturgie-arch/ebenenews-radio
- Dernier commit inspecté : [b0c0169 — Fix multiplayer guest race finish](https://github.com/antoninleturgie-arch/ebenenews-radio/commit/b0c016917089e5a39b94a97a3f836096da087d85), modification de `scratch-kart-delux.html`.
- `jeux.html` contient les sections Scratch Kart Delux, quiz ninja, mémoire, réflexes et code ninja.
- Dans `radio.html`, le code contient un commentaire explicite indiquant qu'aucun journal parlé ne doit être affiché sur cette page. La synthèse vocale de l'animateur est distincte.

## Site public

Tentatives de consultation du 28 décembre :
- https://antoninleturgie-arch.github.io/ebenenews-radio/
- https://antoninleturgie-arch.github.io/ebenenews-radio/radio.html
- https://antoninleturgie-arch.github.io/ebenenews-radio/jeux.html

L'outil web n'a pas pu ouvrir ces URL. Le rendu GitHub Pages n'est donc pas certifié dans cet audit.

## Val Town : constat important

Le projet `ninjantox/ebenenews-radio` répond encore à la date de l'audit.

- 12 fichiers recensés, dont `main.ts`, `live-chat.ts`, `listener-accounts.ts` et `broadcast-control.ts`.
- 16 tables SQLite, dont les tables métier, de sessions, de statistiques et `sqlite_sequence`.
- 9 objets Blob : 3 MP3 de soumission auteur (environ 12,4 Mio au total), 5 objets liés aux comptes/jetons et `radio/state.json`.
- Variable `EBENE_ADMIN_PASSWORD` recensée comme configurée et non vide ; sa valeur n'a pas été lue.
- La lecture de la base n'a porté que sur les noms de tables et les comptages, sans exporter les données personnelles.

### API vérifiées en lecture seule

- `GET /api/content` : HTTP 200 ; 3 morceaux, programme vide, annonces automatiques présentes.
- `GET /api/radio-state` : HTTP 200 ; mode `music`, prochain flash à 18:00 (état relevé à 17:38 heure française), planning alternant flash à l'heure et musique à la demi-heure.
- `GET /api/broadcast` : HTTP 200 ; flux d'actualités disponible.

### Écart fonctionnel à traiter

La route Val Town `/site` répond HTTP 200, mais son HTML embarqué expose toujours une carte « Actualités », un texte de programme annonçant des flashs réguliers et une fonction de synthèse vocale qui peut interrompre le lecteur à l'heure du flash. Cela contredit la consigne de ne pas afficher les informations et de ne pas lire le journal pendant la musique.

Ce constat concerne la vieille interface `/site` servie par Val Town, pas le fichier GitHub Pages `radio.html`. Il faut corriger la route legacy et son orchestration de flash, sans supprimer les annonces conservées en base ni toucher à la programmation avant d'avoir un remplacement validé. Le code Val Town est annoncé en lecture seule depuis le 10 décembre 2026 ; ne pas supposer qu'il peut encore être modifié.

### Tests exécutés

- `password-hash.test.ts` : PASS — PBKDF2, rejet du mauvais mot de passe et migration de hachage historique. Un avertissement Node sur `punycode` est apparu, sans faire échouer le test.
- `listener-accounts.test.ts` : PASS — hachage historique, migration, mauvais mot de passe, validation des itérations et calcul des points.
- Ces tests ne constituent pas une connexion admin réelle. Aucun mot de passe ni session admin valide n'a été utilisé.

## Migration et sauvegarde

Val Town confirme l'arrêt de ses applications le **10 janvier 2027**. Au 28 décembre, il reste 13 jours calendaires avant cette date. La documentation officielle indique que le code est passé en lecture seule le 10 décembre 2026 : https://docs.val.town/migration

**Aucune sauvegarde exportée hors de Val Town n'a été créée ou vérifiée pendant cet audit.** L'inventaire des tables et des blobs ne constitue pas une sauvegarde. Les données personnelles, hachages de mots de passe, jetons et MP3 privés ne doivent pas être envoyés dans ce dépôt public.

## Priorités maintenues

1. **Critique — sauvegarde** : obtenir un export complet SQLite et copier les 9 blobs vers un stockage privé hors Val Town ; vérifier tailles et intégrité.
2. **Critique — migration** : préparer le backend cible hors production, avec compatibilité des routes et des modèles de données.
3. **Haute — route legacy** : retirer de `/site` l'affichage et la lecture automatique des flashs ; préserver les données d'actualités.
4. **Haute — audio** : remplacer le transport `not-configured` par un flux réellement accessible aux auditeurs.
5. **Haute — comptes** : tester la connexion admin avec le secret existant sans l'afficher ; vérifier l'isolation des statistiques auteur.
6. **Moyenne — musique** : compléter le catalogue et le programme serveur avec des fichiers dont les droits de diffusion sont documentés.
7. **Moyenne — qualité** : vérifier GitHub Pages et les jeux sur mobile et ordinateur dans un navigateur réel.

## Limites de cet audit

Aucun changement applicatif ni migration n'a été déployé. L'accès disponible a permis l'inspection en lecture seule, mais pas la création et la vérification d'une sauvegarde exportée hors plateforme.