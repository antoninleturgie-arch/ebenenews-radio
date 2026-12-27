# Migration Ébénénews hors Val Town

Dernière inspection : **27 décembre 2026**.\n\nDernier contrôle : le dépôt GitHub contient le commit multijoueur `1990942` ; Val Town expose toujours 12 fichiers, 9 blobs et une base SQLite active. L'inventaire détaillé du 27 décembre est dans [MAINTENANCE-2026-12-27.md](./MAINTENANCE-2026-12-27.md). Aucun export complet hors plateforme n'a encore été créé.

## Échéance confirmée

Val Town indique que le code est passé en lecture seule le **10 décembre 2026** et que les applications cesseront de fonctionner le **10 janvier 2027**. À la date de cette inspection, la fenêtre restante est courte. Références officielles :

- https://docs.val.town/migration
- https://docs.val.town/migration/where-to-migrate
- https://blog.val.town/winding-down

Aucune migration ni redirection n'a été effectuée. L'ancien backend doit rester actif jusqu'à ce qu'un remplaçant soit déployé, testé et synchronisé.

## Inventaire vérifié

Projet : `ninjantox/ebenenews-radio`, branche `main`.

| Élément | État observé |
|---|---|
| Fichiers Val Town | 12 |
| Fichiers HTTP | `main.ts`, `live-chat.ts`, `listener-accounts.ts`, `broadcast-control.ts` |
| Fichier intervalle | `schedule.ts` |
| Autres scripts | `server.ts`, `radio-engine.ts`, `reset-admin.ts`, tests et analytics |
| Variables d'environnement listées | `EBENE_ADMIN_PASSWORD` (valeur non consultée) |
| Accès HTTP Val Town | Public |
| Base SQLite | Base par Val, tables ci-dessous |

Tables SQLite détectées (noms seulement, aucune donnée de compte lue) :

- `admin_sessions`
- `author_submissions`
- `content`
- `content_history`
- `live_broadcast`
- `password_reset_tokens`
- `radio_author_listening`
- `radio_listener_rewards`
- `radio_listener_sessions`
- `radio_live_messages`
- `radio_site_visits`
- `scheduled_announcements`
- `user_presence`
- `user_sessions`
- `users`

Les index SQLite et `sqlite_sequence` existent également.

## Vérifications HTTP du 21 décembre

| Test sans session | Résultat |
|---|---|
| API publique `GET /api/content` | HTTP 200 |
| API admin `GET /api/admin/stats` | HTTP 403 `admin_required` |
| API compte `GET /api/account/me` | HTTP 401 `connexion_requise` |
| API auteur `GET /api/author/stats` | HTTP 401 `login_required` |

Le catalogue public renvoie **3 morceaux**, et le tableau `program` est vide à cet instant. Des annonces de type `auto-news` sont présentes dans la réponse publique. La page radio les affiche dans sa section « Annonces » et prépare un bulletin vocal manuel : ce comportement doit être revu, car la consigne produit antérieure est de ne pas afficher les informations sur la page ni les lire pendant la musique.

La protection des API sans session est confirmée. La connexion avec une session administrateur valide n'a pas été testée. La variable `EBENE_ADMIN_PASSWORD` est présente et non vide selon les métadonnées Val Town ; sa valeur n'a pas été lue ni testée.

## Plan de migration recommandé

### 1. Sauvegarder avant toute modification

- Exporter la base SQLite complète, avec schéma et données.
- Sauvegarder les éventuels blobs et médias liés au contenu.
- Télécharger les 12 fichiers Val Town et conserver leurs versions.
- Inventorier les secrets par leurs noms et leur usage ; les recréer directement dans le gestionnaire de secrets de la nouvelle plateforme. Ne jamais copier de secret dans Git.
- Conserver une copie datée hors du dépôt public.

**État :** inventaire du schéma effectué ; export complet des données et des blobs non effectué.

### 2. Porter le backend

Cible à étudier en priorité : Cloudflare Workers + D1 (SQLite) + R2, car la documentation Val Town présente Cloudflare comme l'alternative la plus proche en couverture de fonctionnalités. Cette préférence reste une proposition technique, pas une migration autorisée ou exécutée.

À porter sans changer les contrats API :
- contenu et annonces ;
- comptes, sessions, rôles, demandes auteur et réinitialisation de mot de passe ;
- points et sessions d'écoute ;
- chat et présence ;
- contrôle du direct ;
- tâches planifiées et analytics.

### 3. Valider avant bascule

- Tests des connexions auditeur, auteur et administrateur.
- Refus des pages et API protégées sans session.
- Vérification qu'un auteur ne voit que ses propres statistiques.
- Comparaison des comptes, points, contenus et historiques entre les deux bases.
- Vérification du chat, du direct, de la programmation et des tâches planifiées.
- Test mobile et navigateur sur le nouveau site/API.
- Synchronisation finale des écritures avant bascule.

### 4. Basculer et conserver le retour arrière

- Ne modifier les URL publiques qu'après validation du remplaçant.
- Mettre à jour les URL API dans le site et les callbacks éventuels.
- Garder l'ancien backend accessible pendant une période de vérification, sans double écriture incontrôlée.
- Ne configurer aucune redirection `.val.run` avant confirmation de la nouvelle URL et validation des flux.

## Priorités de maintenance

1. **Critique :** sauvegarde exportable de SQLite, médias et fichiers source.
2. **Critique :** préparer un backend Cloudflare de remplacement sans toucher à la production.
3. **Haute :** vérifier l'authentification admin par une vraie session, sans lire ni exposer le secret.
4. **Haute :** résoudre l'affichage public des annonces automatiques et garantir qu'aucune annonce ne se superpose à la musique.
5. **Moyenne :** enrichir le catalogue musical serveur et renseigner le programme.
6. **Moyenne :** rétablir les mesures fiables d'audience et d'écoute.

## Ce qui n'a pas été fait

- Aucun secret n'a été lu, copié ou modifié.
- Aucune donnée SQLite n'a été modifiée ou supprimée.
- Aucun endpoint n'a été redirigé.
- Aucun changement de production Val Town n'a été effectué.
- Le site GitHub Pages n'a pas pu être chargé par l'outil de consultation pendant cette inspection ; son rendu public reste à confirmer.
