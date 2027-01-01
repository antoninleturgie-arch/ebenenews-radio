# Maintenance Ébénénews 72.8 — 1er janvier 2027

## Vérifications réalisées

- Dépôt GitHub : dernier commit de développement observé le 1er janvier 2027 à 08:15 UTC, `4b4b363` — correction du relais de progression multijoueur et de l'état individuel d'arrivée.
- Fichier `radio.html` relu avant et après correction.
- Val Town : projet `ninjantox/ebenenews-radio`, branche `main`, 12 fichiers recensés.
- Stockage Blob : 9 objets recensés (métadonnées uniquement).
- SQLite : 16 tables recensées.

## Amélioration effectuée

Dans `radio.html`, remplacement d'une séquence littérale `\\n` entre les liens « Jeux » et « Scratch Kart Delux » par un véritable saut de ligne HTML. Cela évite d'afficher les caractères `\n` à l'écran.

- Une occurrence corrigée.
- Fichier relu après publication : la séquence échappée n'est plus présente et le saut de ligne réel est présent.
- Commit : [f6208cfe0242bf1449ba0ed1ef0f80c17b0c27e6](https://github.com/antoninleturgie-arch/ebenenews-radio/commit/f6208cfe0242bf1449ba0ed1ef0f80c17b0c27e6).

Aucune fonction métier, donnée, session, musique ou configuration de production n'a été modifiée.

## Tests réels

Requêtes GET effectuées sur le backend Val Town de la branche `main` :

| Endpoint | Résultat |
|---|---:|
| `/site` | HTTP 200 |
| `/api/content` | HTTP 200 |
| `/api/broadcast` | HTTP 200 |
| `/api/radio-state` | HTTP 200 |
| `/api/admin/stats` sans session | HTTP 403 |
| `/api/author/stats` sans session | HTTP 401 |

La page Val Town `/site` contient toujours une rubrique Actualités et du code de synthèse vocale. L'API de contenu renvoie encore des annonces d'actualité. L'état radio observé le 1er janvier à 16:55 UTC indique le mode musique et un prochain flash à 18:00 (heure de Paris).

La connexion administrateur avec une session valide n'a pas été testée. Aucun secret n'a été lu ou modifié.

Les pages GitHub Pages n'ont pas pu être ouvertes par l'outil de consultation pendant ce passage ; leur disponibilité publique n'est donc pas certifiée. Le fichier source GitHub a, lui, été relu après correction.

## Statistiques SQLite

Comptages en lecture seule :

| Table logique | Lignes |
|---|---:|
| users | 4 |
| content | 3 |
| radio_site_visits | 8 |
| radio_listener_sessions | 9 |
| radio_author_listening | 0 |
| radio_live_messages | 10 |
| scheduled_announcements | 0 |

Ce sont des lignes stockées, pas des visiteurs uniques ou des auditeurs simultanés. La table d'écoutes auteur est vide ; les statistiques par auteur ne sont donc pas encore mesurables à partir de cette table.

## Migration et sauvegarde

Val Town annonce l'arrêt de ses services le 10 janvier 2027. Le guide officiel indique que le code est passé en lecture seule le 10 décembre 2026 et que les vals continuent de fonctionner jusqu'au 10 janvier 2027 : https://docs.val.town/migration

Au 1er janvier 2027, il reste 9 jours avant l'échéance annoncée. Aucune sauvegarde exportée et vérifiée hors Val Town n'a été créée pendant ce passage. Les 9 objets Blob ont été recensés par métadonnées uniquement ; aucun média privé n'a été copié dans GitHub.

## Priorités

1. **Critique :** réaliser et vérifier une sauvegarde privée hors Val Town de SQLite, des médias Blob et des 12 fichiers sources.
2. Préparer un backend de remplacement et vérifier la restauration avant bascule.
3. Supprimer la lecture et l'affichage automatiques des flashs sur l'ancienne interface, sans supprimer les actualités stockées.
4. Vérifier la connexion administrateur avec une session valide ; les refus anonymes seuls ne prouvent pas le succès de la connexion.
5. Configurer un transport audio permanent.
6. Rendre les écoutes par auteur réellement enregistrées et mesurables.
7. Vérifier le site GitHub Pages et les jeux sur mobile et ordinateur.
