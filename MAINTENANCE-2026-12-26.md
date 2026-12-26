# Maintenance Ébénénews 72.8 — 26 décembre 2026

## Vérifications réalisées

- Dépôt GitHub accessible ; `radio.html` relu avant et après modification.
- Site GitHub Pages : consultation tentée, mais l'outil web n'a pas pu ouvrir l'URL. Le rendu public n'est donc pas certifié.
- Val Town : inventaire du projet `ninjantox/ebenenews-radio` : 12 fichiers, dont 4 endpoints HTTP.
- API catalogue `main.ts /api/content` : HTTP 200.
- API statistiques administrateur sans session : HTTP 403 (`admin_required`).
- API statistiques auteur sans session : HTTP 401 (`login_required`).
- Chat : HTTP 200.
- Contrôle du direct : HTTP 200 ; réponse indique `audioTransport: not-configured`, donc l'API ne relaie pas le son.

## Amélioration effectuée

Dans `radio.html`, suppression de l'ancienne fonction de journal parlé auditeur, devenue inutilisée, ainsi que de son état associé. La page radio ne peut donc plus déclencher cette ancienne lecture d'actualités par synthèse vocale. La synthèse vocale de l'animateur reste présente et distincte.

Commit code : `1d032826cd59b14d9058264e0e294a878ebed093`.

## Données observées

Comptages SQL en lecture seule, au moment du contrôle :

| Table | Lignes |
|---|---:|
| users | 4 |
| content | 3 |
| radio_site_visits | 8 |
| radio_listener_sessions | 9 |
| radio_author_listening | 0 |
| radio_live_messages | 10 |

Ces nombres sont des lignes stockées, pas des visiteurs uniques ni des auditeurs simultanés. La table `radio_author_listening` ne contient aucune ligne au moment du contrôle.

## Sécurité

Les endpoints admin et auteur refusent les appels anonymes. La connexion administrateur avec une session valide n'a pas été testée. Aucun secret n'a été lu ou modifié. Aucun export complet SQLite/médias n'a été effectué.

## Priorités

1. Exporter et vérifier SQLite, les médias et les sources Val Town avant le 10 janvier 2027.
2. Préparer un backend de remplacement et une migration testable.
3. Vérifier la connexion administrateur avec une session valide et l'isolation des données auteur.
4. Mettre en place un vrai transport audio permanent.
5. Compléter le catalogue et le programme musical côté serveur.
6. Tester le site et les jeux dans de vrais navigateurs mobiles et desktop.
