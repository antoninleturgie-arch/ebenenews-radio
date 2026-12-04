# Maintenance — 4 décembre 2026

## État vérifié

### GitHub
- Dépôt : `antoninleturgie-arch/ebenenews-radio`, branche par défaut utilisée par les lectures.
- Le README décrit GitHub Pages comme hébergement de l'interface uniquement.
- `radio-config.js` conserve volontairement `streamUrl: ""` : aucun flux public ne doit être annoncé comme actif.
- `streaming/README.md` décrit AzuraCast ou Icecast + Liquidsoap comme composants à installer sur une machine toujours disponible.
- La documentation indique explicitement que le modèle Liquidsoap n'est pas un déploiement prêt à démarrer.
- Aucun changement applicatif ni déploiement n'a été effectué pendant ce passage.

### Site public
- L'ouverture de l'URL GitHub Pages depuis l'environnement de maintenance a échoué.
- État HTTP et rendu interactif : non vérifiés lors de ce passage. Un workflow Pages réussi lors d'un passage antérieur ne remplace pas un test de disponibilité actuel.

### Val Town
- Les opérations de liste des projets, détail du projet, inventaire des fichiers et liste des clés d'environnement ont toutes renvoyé « User input required » en mode non interactif.
- Le backend, les données, les rôles et les secrets n'ont donc pas été inspectés.
- Aucun secret n'a été lu, copié, créé ou modifié. Aucune connexion administrateur n'a été tentée.

## Décision d'architecture audio

La solution cohérente avec les fichiers actuels reste :
1. AzuraCast (qui orchestre la station) ou Icecast + Liquidsoap sur un hôte permanent.
2. Playlist composée uniquement de médias dont les droits de diffusion sont acquis.
3. Test du flux depuis un réseau externe avant toute modification de `radio-config.js`.
4. Configuration dans le site de l'URL publique d'écoute uniquement ; les identifiants source restent exclusivement côté serveur.

La documentation officielle AzuraCast consultée le 4 décembre 2026 indique un minimum de 2 Go de RAM et 20 Go de disque, sur une machine compatible Docker ou Podman ; elle recommande 4 cœurs CPU, 4 Go de RAM et 40 Go de disque pour quelques stations. L'installation nécessite un accès administrateur/root à l'hôte. Sources :
- https://azuracast.com/docs/getting-started/requirements/
- https://azuracast.com/docs/getting-started/installation/
- https://azuracast.com/docs/getting-started/installation/docker/

Conséquence : AzuraCast est gratuit comme logiciel, mais cela ne fournit pas gratuitement une machine publique toujours allumée. Avec une contrainte de 0 €/mois et sans hôte permanent déjà disponible, la diffusion 24/7 n'est pas encore réalisable. Un PC domestique peut servir de test, mais sa disponibilité, son débit montant, le pare-feu et l'éventuel CGNAT conditionnent l'accès public ; ce n'est pas une solution autonome lorsque le PC est éteint.

## Priorités maintenues

1. **P0 — Accès backend** : rétablir l'accès non interactif ou une session autorisée à Val Town, puis auditer les autorisations des endpoints auteur/admin sans toucher aux secrets.
2. **P0 — Hôte audio** : identifier un hôte permanent réellement disponible et compatible Docker/Podman ; ne pas prétendre qu'un hébergement gratuit existe sans preuve.
3. **P1 — Flux** : installer/configurer AzuraCast ou Icecast + Liquidsoap, puis vérifier le flux depuis un réseau mobile externe.
4. **P1 — Mesures** : alimenter les statistiques d'écoute depuis les événements du serveur média, pas depuis des déclarations client non vérifiées.
5. **P1 — Comptes** : tester la connexion administrateur uniquement avec le secret déjà configuré, sans l'afficher ni le modifier.
6. **P2 — Médias** : remplacer tout fichier audio invalide uniquement par des fichiers réels et autorisés.
7. **P3 — Interface et jeux** : tests manuels mobiles/ordinateur et améliorations progressives sans réécriture.

## Résultat de ce passage

- Amélioration applicative : aucune, faute d'accès Val Town et de possibilité de vérifier le site public.
- Changement sûr livré : ce rapport de maintenance, afin de conserver un état vérifiable et d'éviter de répéter des affirmations non confirmées.
- Aucun secret, compte, rôle, contenu musical ou réglage de diffusion n'a été modifié.
