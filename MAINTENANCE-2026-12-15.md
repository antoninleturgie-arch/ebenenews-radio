# Maintenance Ébénénews 72.8 — 15 décembre 2026

## État vérifié

- Dépôt GitHub : branche `main`, dernier commit observé avant ce rapport : `fa81d3c849b6f2309546b57dcdd6c77b3e7ad97a`.
- Arborescence GitHub : 53 entrées ; `index.html`, `radio.html`, `radio-config.js`, `jeux.html` et `author-studio.html` sont présents.
- `index.html` redirige vers `radio.html` (rafraîchissement HTML et `location.replace`).
- `radio-config.js` laisse explicitement `streamUrl` vide tant qu'aucun flux permanent n'est installé. Ne pas renseigner cette valeur avec un endpoint non audio.
- Val Town : `ninjantox/ebenenews-radio`, 12 fichiers sur `main`, 8 branches ; dernier état de branche principale version 192.
- Les trois vals dédiés à la diffusion 24/7 (`ebenenews-247-radio`, `ebenenews-247-server`, `ebenenews-247-setup`) ne contiennent chacun qu'un README. Aucun serveur média n'est donc déployé dans ces projets.
- Le site GitHub Pages n'a pas pu être ouvert par le contrôle web de cette exécution ; disponibilité publique non certifiée.

## Backend et contrôles en direct

Le endpoint de santé Val Town a répondu HTTP 200 : service `ebenenews-72-8`, mode radio `music`, catalogue annoncé à 3 morceaux.

`/api/content` a répondu HTTP 200 et a renvoyé trois morceaux ainsi qu'une liste de flashs automatiques. Cette réponse confirme le catalogue, pas une diffusion audio continue.

Contrôles anonymes :
- `/api/account/me` : HTTP 401.
- `/api/author/stats` : HTTP 401.
- `/api/admin/stats` : HTTP 403.

Ces réponses confirment le refus des accès sans session. Elles ne valident pas la connexion administrateur avec un compte réel ni l'isolation entre deux auteurs.

## Tests exécutés

- `listener-accounts.test.ts` : PASS — hachage historique, migration, mauvais mot de passe, itérations invalides, verrouillage des récompenses par défaut et calcul des points.
- `password-hash.test.ts` : PASS — création/connexion PBKDF2, rejet du mauvais mot de passe et migration historique. Avertissement Node DEP0040 (`punycode`) observé.
- `visit-analytics-check.ts` : PASS — liste blanche, normalisation des chemins et fenêtres de dates.

## Secrets et sécurité

La liste des variables d'environnement indique qu'une variable liée aux réponses administrateur du chat est configurée. Sa valeur n'a pas été consultée. Sa description ne permet pas de l'identifier comme le secret de connexion administrateur principal. Aucun secret ni mot de passe n'a été lu, affiché, changé ou réinitialisé.

Aucun changement applicatif n'a été effectué pendant cette maintenance ; seul ce rapport documentaire est ajouté.

## Statistiques d'audience

Aucun chiffre fiable de visites, d'auditeurs simultanés, d'écoutes uniques ou de durée d'écoute n'a été mesuré dans cette exécution. Le compteur de trois morceaux est un nombre de catalogue, pas une mesure d'audience.

## Priorités maintenues

1. **P0 — Diffusion 24/7 :** choisir/héberger un véritable serveur média (Icecast/AzuraCast ou service équivalent), obtenir un flux public HTTPS et le tester depuis un appareil extérieur avant de renseigner `streamUrl`.
2. **P0 — Direct animateur :** raccorder un transport audio réel entre le microphone et le serveur média ; la commande de direct seule ne transporte pas le son.
3. **P1 — Connexion administrateur :** identifier le secret exact attendu par le mécanisme de connexion via l'environnement sécurisé ; tester uniquement avec un secret déjà configuré, sans le révéler ni le modifier.
4. **P1 — Cloisonnement Auteur :** tester avec deux comptes distincts et vérifier que chaque auteur ne reçoit que ses propres statistiques.
5. **P1 — Mesure d'audience :** enregistrer les sessions côté serveur/flux et distinguer écoutes, auditeurs uniques et durée réellement consommée.
6. **P2 — Animateur IA :** déclencher les annonces uniquement entre les morceaux et ne jamais injecter les flashs pendant une piste.
7. **P3 — Jeux :** effectuer des tests tactiles et clavier sur appareils réels.

## Conclusion

Le backend répond et les trois suites automatisées passent. La sécurité des routes anonymes est confirmée. La radio ne dispose toujours pas d'un flux permanent ; c'est le blocage fonctionnel prioritaire.