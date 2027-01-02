# Ébénénews 72.8

Site radio en français, publié avec GitHub Pages.

## Interface web
- Lecteur audio avec commandes précédent/suivant.
- Affichage des annonces et de la bibliothèque lorsque l'API de contenu est disponible.
- Lecteur de flux direct configurable.
- Interface adaptée aux écrans mobiles.
- Le lecteur n'essaie pas de lancer automatiquement le son.

## Jeux
- Page `jeux.html` avec quiz, jeu de mémoire, test de réflexes et code secret ninja.
- Commandes tactiles et clavier, sans compte ni service externe.
- Le meilleur temps du test de réflexes est conservé localement sur l'appareil.

## Mise en ligne GitHub Pages
Le dépôt doit être publié depuis la branche `main` à la racine. Site : https://antoninleturgie-arch.github.io/ebenenews-radio/

## Flux radio 24 h/24
GitHub Pages héberge uniquement le site. Il ne lance pas un AutoDJ permanent.
Pour diffuser le même programme à tous les auditeurs, installer AzuraCast ou Icecast + Liquidsoap sur un VPS/serveur toujours allumé, créer une playlist continue, puis renseigner l'URL publique du flux dans `radio-config.js` (`streamUrl`).

Guide complet : [streaming/README.md](streaming/README.md).

## Sécurité
Lire [SECURITY.md](SECURITY.md). Ne jamais mettre de secrets dans le HTML/JavaScript ou dans le dépôt. Une vraie connexion administrateur, un chat sécurisé et des statistiques globales nécessitent un backend.
Le Studio Auteur n'affiche ses fonctions qu'aux comptes dont le rôle serveur est `author` ou `admin`. L'adresse e-mail seule ne donne pas de droit.

## Fichiers audio
Les fichiers du dossier `music/` doivent être de vrais fichiers audio valides. Ne pas considérer un fichier texte portant l'extension `.mp3` comme un morceau exploitable. Ajouter uniquement des médias que tu as le droit de diffuser.

## Fréquentation

- visit-tracker.js compte les chargements des pages publiques et les agrège par page et par jour.
- Le compteur applicatif ne stocke ni cookie, ni identifiant visiteur, ni adresse IP ; les agrégats sont conservés 90 jours.
- Les chiffres sont des pages vues, pas des visiteurs uniques, et peuvent inclure les rechargements.

## Dernière maintenance

- [Rapport du 2 décembre 2026](./MAINTENANCE-2026-12-02.md)
- [Rapport du 20 décembre 2026](./MAINTENANCE-2026-12-20.md)
- [Inventaire et plan de migration Val Town — 21 décembre 2026](./MIGRATION-VAL-TOWN.md)
- [Rapport du 22 décembre 2026](./MAINTENANCE-2026-12-22.md)
- [Rapport du 23 décembre 2026](./MAINTENANCE-2026-12-23.md)
- [Rapport du 24 décembre 2026](./MAINTENANCE-2026-12-24.md)
- [Rapport du 26 décembre 2026](./MAINTENANCE-2026-12-26.md)
- [Rapport du 27 décembre 2026](./MAINTENANCE-2026-12-27.md)
- [Rapport du 28 décembre 2026](./MAINTENANCE-2026-12-28.md)
- [Rapport du 29 décembre 2026](./MAINTENANCE-2026-12-29.md)
- [Rapport du 30 décembre 2026](./MAINTENANCE-2026-12-30.md)
- [Rapport du 31 décembre 2026](./MAINTENANCE-2026-12-31.md)
- [Rapport du 1er janvier 2027](./MAINTENANCE-2027-01-01.md)
- [Rapport du 2 janvier 2027](./MAINTENANCE-2027-01-02.md)

## Priorités techniques en cours

1. **Critique** — exporter la base Val Town, les médias et les 12 fichiers source avant l'arrêt annoncé du 10 janvier 2027 ; vérifier une sauvegarde hors plateforme.
2. Préparer un backend de remplacement hors production et préserver les contrats API.
3. Corriger la route Val Town `/site` : elle renvoie encore les actualités et un programme de flashs horaires, alors que la page radio GitHub masque déjà la section actualités.
4. Vérifier la connexion administrateur avec une session valide ; les tests anonymes seuls ne prouvent pas qu'une connexion fonctionne.
5. Configurer un vrai transport audio permanent : l'interface indique actuellement qu'aucun flux permanent n'est configuré.
6. Alimenter le catalogue musical serveur et renseigner le programme.
7. Rendre les statistiques auteur mesurables : la table `radio_author_listening` ne contenait aucune ligne lors du contrôle du 31 décembre.
8. Confirmer le rendu GitHub Pages dans un navigateur ; la consultation automatisée a échoué ce jour.
