# Maintenance Ébénénews 72.8 — 2 janvier 2027

## Résumé
Audit du dépôt GitHub, du site public et du projet Val Town. Une petite amélioration d'accessibilité non destructive a été publiée dans le lecteur musical. Aucune donnée de production ni aucun secret n'a été modifié.

## Dépôt GitHub
Dernier commit de développement repéré au début de cette maintenance : `7a0fc34a47ed63aa796e2fa19f82059b7b4f2db3` — « Fix multiplayer packet ordering and network timing », daté du 2 janvier 2027 à 08:06:58 UTC.

Modification réalisée :
- `radio.html` : ajout de `aria-label="Lecteur de musique Ébénénews"` à l'élément audio principal afin que les technologies d'assistance identifient mieux le lecteur.
- Changement limité à un attribut HTML; aucune logique de lecture n'a été modifiée.

Commit de maintenance : `d1143a9120cb8beacc1f070b1b44cb8aa079449f`.

## Site public
Tentatives d'ouverture le 2 janvier :
- https://antoninleturgie-arch.github.io/ebenenews-radio/
- https://antoninleturgie-arch.github.io/ebenenews-radio/radio.html

Les deux ouvertures via l'outil de consultation ont renvoyé « URL is not accessible via this tool ». Cela ne prouve pas que GitHub Pages est hors ligne. Le rendu navigateur et le déploiement public de la modification restent à confirmer.

## Val Town
Le projet identifié par l'accès connecté est `ninjantox/ebenenews-radio`.
- 12 fichiers à la racine; les endpoints HTTP recensés sont `main.ts`, `live-chat.ts`, `listener-accounts.ts` et `broadcast-control.ts`.
- 9 objets Blob listés. Trois sont des MP3 de soumission auteur (environ 12,98 Mo au total). Les autres métadonnées concernent des données de compte/session et l'état radio. Le contenu sensible des blobs n'a pas été lu.
- 16 tables SQLite, dont `sqlite_sequence`.

Comptages en lecture seule :
| Table | Lignes |
|---|---:|
| users | 4 |
| content | 3 |
| author_submissions | 3 |
| radio_site_visits | 8 |
| radio_listener_sessions | 9 |
| radio_author_listening | 0 |
| radio_live_messages | 10 |
| scheduled_announcements | 0 |

Ces valeurs sont des lignes stockées, pas des visiteurs uniques ou des auditeurs simultanés. La table `radio_author_listening` ne contient aucune ligne au moment du contrôle.

Le listing des fichiers et des blobs a réussi. Les lectures de code Val Town via le connecteur n'ont pas fourni de contenu exploitable dans cette exécution; aucune conclusion supplémentaire n'est tirée de ces lectures.

## Sécurité
Aucun secret n'a été consulté, recopié, créé ou modifié. Aucun test de connexion administrateur avec une session valide n'a été effectué. Les tests de refus d'accès anonymes rapportés lors de précédentes maintenances ne sont pas répétés ici et ne prouvent pas le fonctionnement de la connexion.

## Sauvegarde et migration
Aucune sauvegarde exportée et vérifiée hors Val Town n'a été créée pendant cette exécution. Le listing des fichiers, blobs et tables est un inventaire, pas une sauvegarde.
L'annonce officielle de Val Town, publiée le 10 novembre 2026, fixe la fin des services au 10 janvier 2027. Au 2 janvier 2027, l'échéance est dans huit jours. Source : https://blog.val.town/winding-down

## Priorités
1. Critique : exporter SQLite et les blobs dans un stockage privé hors Val Town, puis vérifier l'intégrité et la possibilité de restauration. Ne jamais déposer les données personnelles ou tokens dans le dépôt public.
2. Critique : préserver les 12 fichiers source et documenter les variables d'environnement nécessaires sans révéler leurs valeurs.
3. Préparer un backend de remplacement et vérifier les contrats API avant toute bascule.
4. Confirmer le rendu GitHub Pages et le lecteur audio sur navigateur mobile et ordinateur.
5. Vérifier la connexion administrateur avec une session valide, sans réinitialiser de mot de passe.
6. Réparer la mesure des écoutes par auteur et construire les statistiques uniquement à partir de mesures réellement enregistrées.
7. Corriger l'ancienne interface Val Town et ses flashs automatiques dans le cadre de la migration, sans supprimer les actualités stockées.
8. Configurer un transport audio permanent et tester la continuité d'écoute.

## Limites de cette maintenance
Aucun changement n'a été effectué dans Val Town. Aucune migration, sauvegarde externe, connexion administrateur authentifiée ou lecture réelle du flux audio n'est revendiquée.
