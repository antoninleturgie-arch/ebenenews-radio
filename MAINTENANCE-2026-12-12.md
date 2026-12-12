# Maintenance Ébénénews 72.8 — 12 décembre 2026

## État vérifié

- Dépôt GitHub : `antoninleturgie-arch/ebenenews-radio`, branche `main`.
- `index.html` existe et redirige vers `radio.html` ; le diagnostic précédent d'une page d'accueil absente était erroné.
- `radio-config.js` expose volontairement `streamUrl: ""`. Le commentaire précise qu'il faut laisser cette valeur vide tant qu'un flux permanent n'est pas installé. Aucun secret ne doit être placé dans cette configuration publique.
- `radio.html` contient le lecteur direct, les comptes auditeurs, les points, la boutique, le chat et le panneau animateur. Il affiche explicitement que le flux permanent n'est pas configuré.
- Le code de l'animateur déclenche la lecture de présentation côté navigateur ; cela ne prouve pas une transmission du microphone ou de la synthèse vocale vers les auditeurs.
- Le dépôt Val Town `ninjantox/ebenenews-radio` est accessible. Son inventaire `main` contient 12 fichiers. Le fichier HTTP principal est `main.ts`, version 191 ; les tests sont présents.
- Une variable secrète non vide nommée `EBENE_ADMIN_PASSWORD` est déclarée pour les réponses administrateur du chat. Sa valeur n'a pas été consultée. Sa description ne permet pas de l'identifier comme le secret de connexion administrateur principal.

## Tests exécutés le 12 décembre 2026

Trois scripts Val Town ont été lancés :
1. `listener-accounts.test.ts` — PASS : hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
2. `password-hash.test.ts` — PASS : création/connexion PBKDF2, rejet d'un mauvais mot de passe et migration d'un ancien hash.
3. `visit-analytics-check.ts` — PASS : liste blanche des pages, normalisation des chemins et fenêtres de dates.

Trois requêtes GET anonymes au endpoint `main.ts` :
- `/api/account/me` → HTTP 401, `unauthorized`.
- `/api/author/stats` → HTTP 401, `login_required`.
- `/api/admin/stats` → HTTP 403, `admin_required`.

Ces tests confirment les refus anonymes, mais ne valident ni une connexion propriétaire réelle ni le cloisonnement des données entre deux auteurs.

## Site public

Deux tentatives HTTP depuis l'environnement de maintenance (page d'accueil et `radio.html`) ont échoué sur une erreur DNS temporaire. L'état public du site n'est donc pas confirmé lors de ce passage.

## Mesures d'audience

Aucun chiffre de visites, d'auditeurs simultanés, d'écoutes uniques ou de durée d'écoute n'a été extrait pendant ce passage. Les tests de fonctions analytiques ne constituent pas une mesure d'audience.

## Changements

Aucun code applicatif, compte, rôle, secret, flux ou configuration de diffusion n'a été modifié. Ce rapport consigne uniquement des vérifications reproductibles. Aucun déploiement n'est revendiqué.

## Priorités

- **P0** — Choisir et mettre en service un hébergement de flux audio permanent, puis renseigner l'URL publique du flux après test réel.
- **P0** — Auditer le code serveur et le transport audio du direct ; la lecture de code via l'action Val Town disponible n'a pas fourni de contenu exploitable.
- **P1** — Tester le parcours de connexion administrateur avec le secret réellement prévu pour ce parcours, sans le révéler ni le changer.
- **P1** — Tester l'isolation des statistiques avec deux comptes auteurs distincts.
- **P1** — Mesurer écoutes, auditeurs simultanés et durées uniquement à partir d'événements serveur fiables.
- **P2** — Acheminer le micro et les annonces de l'animateur vers le flux, sans interrompre les titres.
- **P3** — Tester les quatre jeux sur appareils mobiles et ordinateurs.

## Sécurité

Aucun mot de passe ni contenu de secret n'a été affiché, copié ou modifié. Ne pas considérer la variable destinée au chat comme preuve que le compte administrateur principal est configuré.
