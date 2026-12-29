# Maintenance Ébénénews 72.8 — 29 décembre 2026

## Vérifications

- Dépôt GitHub accessible ; fichiers `radio.html`, `README.md` et `jeux.html` inspectés.
- Val Town : projet `ninjantox/ebenenews-radio` accessible ; 12 fichiers recensés.
- La variable `EBENE_ADMIN_PASSWORD` est configurée et non vide. Sa valeur n'a pas été lue.
- API catalogue : HTTP 200 ; 3 titres retournés ; programme vide ; les annonces automatiques sont toujours renvoyées par l'API.
- API Broadcast Control : HTTP 200 ; `audioTransport: not-configured`.
- Site GitHub Pages : les URL accueil et radio ne sont pas accessibles à l'outil de consultation pendant ce passage ; rendu navigateur non certifié.

## Correction publiée

Dans `radio.html`, suppression de la règle CSS `#player{display:none!important}`. Elle masquait le lecteur audio intégré, alors que le code HTML et les commandes de lecture étaient présents. La règle qui masque `#newsSection` est conservée.

Commit : `eed170a3c25414edbe43bdb665bd41f1b63d018a`.

Vérification après publication : le fichier relu sur GitHub ne contient plus la règle masquant `#player`.

## Jeux et interface

- `jeux.html` contient quatre mini-jeux : quiz, mémoire, réflexes et code ninja.
- Un lien vers Scratch Kart Delux est présent depuis la page des jeux.
- Le comportement en navigateur mobile/ordinateur n'a pas été testé dans cette exécution.

## Sécurité

- Les noms des variables d'environnement ont été listés sans lecture des valeurs.
- Aucun mot de passe n'a été affiché, copié ou modifié.
- La présence du secret ne prouve pas que la connexion administrateur fonctionne : aucune authentification avec session valide n'a été testée.
- Aucun compte, contenu, média, annonce ou donnée SQLite n'a été modifié.

## Priorités

1. Exporter et vérifier une sauvegarde privée de SQLite et des médias hors Val Town.
2. Préparer un backend de remplacement et migrer les 12 fichiers sources en conservant les contrats API.
3. Vérifier la connexion administrateur avec une session valide et l'isolation des données auteur.
4. Mettre en place le transport audio permanent.
5. Alimenter le catalogue serveur et le programme musical avec des titres autorisés.
6. Retirer les annonces automatiques de l'interface et de la programmation selon la préférence de l'utilisateur, sans supprimer les archives ni les données.
7. Tester le site, le lecteur et les jeux sur mobile et ordinateur.

## Échéance plateforme

La documentation officielle Val Town annonce l'arrêt des applications le 10 janvier 2027 ; le code est en lecture seule depuis le 10 décembre 2026. Au 29 décembre 2026, 12 jours restent avant la date annoncée.

Source : https://docs.val.town/migration
