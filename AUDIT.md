# Complément de maintenance — 27 novembre 2026

## Amélioration : détection des doublons RSS proches
- Le premier filtre exact a été confronté aux 9 annonces actuellement renvoyées par `/api/content`. Il ne supprimait pas les variantes de titre du sujet OM–Levski, car leurs textes complets diffèrent légèrement.
- Mesure sur les trois annonces concernées : similarité Jaccard des mots normalisés de 0,903, 0,875 et 0,967. Les six autres annonces sont des sujets distincts.
- `announcement-utils.js` est renforcé : il garde le dédoublonnage exact et regroupe les annonces du même flux RSS lorsque chacune contient au moins 12 mots et que leur similarité Jaccard atteint 0,82. L'ordre d'arrivée est conservé et la première annonce reste affichée.
- Le filtrage reste uniquement côté page Radio : aucune donnée source n'est effacée ou modifiée. Les annonces courtes et les annonces de sources différentes ne sont pas regroupées par similarité, sauf correspondance exacte.
- Tests ajoutés pour les trois variantes réelles du sujet, les accents, les sujets distincts, les entrées invalides et l'absence de mutation du tableau.
- Le PR #2 a été fusionné dans `main` après succès de la CI (run 63). Au dernier contrôle, la validation après fusion (run 64) et le déploiement GitHub Pages (run 107) étaient en file d'attente.

---

# Passage de maintenance — 27 novembre 2026

## Amélioration progressive : dédoublonnage des flashs RSS sur la page Radio
- Le contrôle réel de `GET /api/content` renvoie 3 morceaux, aucun programme et 9 annonces au moment du passage.
- Les trois premières annonces concernaient le même sujet OM–Levski Sofia, avec des titres différents mais un résumé identique. Elles étaient affichées plusieurs fois et pouvaient être répétées dans le journal parlé.
- Ajout de `announcement-utils.js`, qui normalise les résumés (casse, accents, ponctuation, espaces) et conserve la première occurrence de chaque annonce.
- `radio.html` applique ce filtrage à la liste affichée et au journal parlé. Le flux API et les enregistrements source ne sont pas modifiés ; aucune annonce n'est supprimée de la base.
- Ajout de tests automatisés pour les doublons, les différences de casse/accents/ponctuation, la conservation de sujets distincts et les entrées invalides.
- Le PR #1 a été fusionné dans `main` le 27 novembre après succès de la CI sur le PR (run 60). La validation après fusion (run 61) et le déploiement GitHub Pages (run 105) ont également terminé avec succès.

## Vérifications réelles du 27 novembre
- Dépôt GitHub public et accessible ; branche par défaut `main`, dernier commit contrôlé `371894791ef31fb69a26c801b24cee02c6b8513b`.
- Dernier workflow GitHub Actions observé : run 59, associé à ce commit, conclusion `success`.
- GitHub Pages est activé dans les métadonnées du dépôt. Les quatre URL publiques testées avec le navigateur de vérification ont renvoyé un refus d'accès de l'outil ; la disponibilité HTTP du site n'est donc pas confirmée par ce passage.
- Val Town `ninjantox/ebenenews-radio` : branche `main`, version du projet 190 ; endpoint principal répond aux contrôles API.
- `GET /api/content` : HTTP 200, 3 morceaux, 0 programme, 9 annonces. Les 3 premières annonces sont des variantes du même résumé OM–Levski.
- `GET /api/radio-state` : HTTP 200, mode `music`, titre courant déclaré `hymne des ninjas — ninjantox`. Cela confirme l'état logique du moteur, pas la réception d'un flux audio.
- `GET /api/account/me` sans session : HTTP 401.
- La variable d'environnement `EBENE_ADMIN_PASSWORD` est présente selon les métadonnées Val Town et marquée non vide ; sa valeur n'a pas été lue. Cette variable est documentée comme secret de réponses administrateur du chat et ne prouve pas la connexion du compte administrateur.
- Aucune connexion au compte propriétaire n'a été tentée et aucun secret n'a été consulté ou modifié.
- Le code public `radio-config.js` conserve `streamUrl: ""` : aucun flux audio permanent n'est configuré.

## Priorités conservées
1. **P0 — Flux permanent :** installer un serveur Icecast/AzuraCast ou équivalent toujours allumé ; renseigner l'URL publique uniquement après un test audio externe.
2. **P1 — Statistiques fiables :** mesurer les démarrages, durées et auditeurs uniques à partir du serveur audio, pas des seuls signaux navigateur.
3. **P1 — Récompenses :** garder les crédits désactivés tant qu'ils ne peuvent pas être vérifiés par le serveur de diffusion.
4. **P1 — Espace Auteur :** alimenter les statistiques par auteur et contenu et tester l'isolation des données.
5. **P1 — Connexion administrateur :** vérifier une connexion réelle autorisée et une réponse au chat depuis l'interface, sans lire ni modifier le secret.
6. **P2 — Chat historique :** comparer et sauvegarder l'ancien stockage avant toute migration non destructive.
7. **P2 — Programmes et animateur :** ajouter une programmation réelle et distinguer les flashs RSS des annonces personnelles.
8. **P3 — Qualité :** tester les jeux et le lecteur sur téléphone et ordinateur ; examiner l'avertissement Node `punycode`.

---

# Passage de maintenance — 25 novembre 2026

## Amélioration réelle : sécurité des comptes auditeurs et calcul des points
- L’API indépendante des comptes auditeurs (`listener-accounts.ts`) utilisait PBKDF2-HMAC-SHA256 avec 150 000 itérations, alors que le système de comptes principal utilise 600 000.
- Sur une branche isolée `listener-account-hardening`, les nouveaux comptes auditeurs utilisent maintenant 600 000 itérations.
- Les comptes existants sans champ `passwordIterations` restent vérifiables avec l’ancien réglage de 150 000 itérations ; après une connexion réussie, leur hachage est recalculé à 600 000 sans changer le mot de passe.
- La comparaison des hachages utilise une boucle à temps constant et le nombre d’itérations est borné entre 100 000 et 1 000 000 pour éviter des paramètres invalides.
- Le changement a été fusionné dans `main`, version 189. Le code n’a pas été remplacé et aucun mot de passe de compte existant n’a été lu ou modifié.
- Le calcul des points du heartbeat a été isolé dans `calculateListeningReward`. La réponse `earnedThisPing` renvoie désormais le nombre réellement gagné lors de cette requête, au lieu de recalculer ce nombre après remise à zéro du reliquat. Le principe reste 1 point par 300 secondes cumulées, avec un maximum de 35 secondes créditées par heartbeat.
- La page publique `radio.html` exploite désormais `earnedThisPing` et affiche une confirmation lorsqu’un heartbeat crédite un ou plusieurs points.
- Limite anti-fraude constatée : le heartbeat repose encore sur les booléens envoyés par le navigateur (`playing` et `direct`). Le plafond de 35 secondes par appel limite l’accélération, mais ne prouve pas la réception du son. Tant que le flux permanent et ses statistiques serveur ne sont pas raccordés, les points ne constituent pas une preuve d’écoute réelle.

## Tests exécutés
- Nouveau script Val Town `listener-accounts.test.ts` exécuté sur la branche de travail puis sur `main` : **PASS**.
- Cas testés : validation d’un ancien hachage 150 000, production du hachage de migration 600 000, validation du nouveau hachage, rejet d’un mauvais mot de passe, rejet d’un nombre d’itérations invalide, attribution au seuil de 300 secondes, conservation du reliquat et plafonnement d’un heartbeat à 35 secondes.
- Endpoint des comptes auditeurs `GET /` : HTTP 200 après fusion.
- Endpoint privé `GET /me` sans jeton : HTTP 401.
- `GET /api/health` du backend principal : HTTP 200, 3 morceaux.
- Aucun compte de test n’a été créé et aucune connexion avec un vrai compte n’a été effectuée.
- GitHub Actions « Vérifier le site radio », run 55 associé au commit `8562001e791bc5c66403ab7eb1abfa0da43ced60` : terminé avec la conclusion **success**.

## Vérifications publiques et état des services
- GitHub Pages : accueil, `radio.html`, `jeux.html` et `author-studio.html` répondent tous HTTP 200.
- La page Radio indique toujours que le flux permanent n’est pas configuré. `radio-config.js` conserve `streamUrl: ""`.
- `/api/content` : 3 morceaux, 0 programme et 2 annonces au moment du contrôle.
- `radio_live_messages` : 10 messages ; `radio_listener_sessions` : 9 sessions historiques ; `radio_listener_rewards` : 4 lignes ; `radio_author_listening` : 0 ligne ; `author_submissions` : 3 lignes.
- Les comptes applicatifs principaux sont répartis en 2 administrateurs et 2 auteurs ; aucune adresse e-mail n’est reprise dans cet audit.
- `live_broadcast` est toujours à l’état `off`. Le plan de contrôle ne transporte pas le son.
- L’API des comptes auditeurs utilise un stockage séparé des comptes principaux ; les deux systèmes ne doivent pas être confondus.

## Sécurité administrateur
- `GET /api/account/me` sans session : HTTP 401.
- `GET /api/admin/stats` sans session : HTTP 403 (contrôle déjà confirmé lors du passage précédent).
- L’interface `/admin` peut servir son HTML ; les données doivent rester derrière les API protégées.
- La variable d’environnement dédiée aux réponses du chat n’a pas été lue. Elle ne constitue pas une preuve de connexion réussie au compte administrateur.
- Aucune connexion réussie au compte propriétaire n’a été testée. Aucun mot de passe n’a été deviné, révélé, réinitialisé ou modifié.

## Priorités de reprise
1. **P0 — Flux permanent :** installer un serveur Icecast/AzuraCast ou équivalent toujours allumé ; renseigner `radio-config.js` seulement après un test audio externe.
2. **P1 — Statistiques d’écoute :** mesurer les démarrages, durées et auditeurs uniques pseudonymisés du flux réel ; distinguer ces données des simples sessions de compte.
3. **P1 — Espace Auteur :** alimenter `radio_author_listening` depuis des lectures réellement confirmées et contrôler l’isolation des données par auteur.
4. **P1 — Connexion administrateur :** faire un test de connexion autorisé au vrai compte et une réponse de chat depuis l’interface, sans lire ni modifier le secret.
5. **P1 — Chat historique :** garder l’ancien stockage `content.chat` intact jusqu’à comparaison et sauvegarde ; aucune migration destructive.
6. **P2 — Programmes et animateur :** ajouter une programmation réelle et distinguer les flashs RSS des annonces personnelles.
7. **P2 — Direct des auteurs :** raccorder le microphone au serveur média ; le contrôle actuel est local uniquement.
8. **P3 — Qualité :** tester les jeux et le lecteur sur appareils réels, puis examiner l’avertissement Node `punycode`.

---

# Passage de maintenance — 24 novembre 2026

## Amélioration réellement intégrée : chat public et administration réunis
- Le panneau Chat de `/admin` lisait auparavant `/api/chat`, qui utilise l'ancien stockage `content.chat`, alors que la page publique `radio.html` utilise le endpoint `live-chat.ts` et la table `radio_live_messages`.
- Le panneau d'administration lit maintenant le même endpoint `live-chat.ts` que la radio publique. Les 10 messages présents dans `radio_live_messages` sont donc affichés dans les deux espaces.
- Les réponses de l'administrateur sont envoyées à ce même endpoint avec le jeton de session existant. Le code serveur de `live-chat.ts` vérifie le jeton et le rôle `admin` avant d'ajouter une réponse.
- Le panneau affiche un bouton « Répondre » uniquement sur les messages publics. La suppression depuis ce panneau a été retirée pour éviter d'appeler l'ancienne API de suppression sur le mauvais stockage.
- Les anciens endpoints `/api/chat` et `/api/admin/chat` restent présents pour compatibilité. Leur historique n'a pas été migré ni supprimé : aucune ligne de chat n'a été effacée.

## Tests effectués
- Val Town `main.ts` : version 187 après les modifications.
- `GET /admin` : HTTP 200 ; le HTML retourné contient le endpoint commun, le gestionnaire de réponse et le panneau « Chat des auditeurs » ; l'ancien chargement `j('/api/chat')` et l'ancien bouton d'envoi `adminChat` ne sont plus utilisés dans ce panneau.
- `GET live-chat.ts/` : HTTP 200, 10 messages retournés.
- `OPTIONS live-chat.ts/` : HTTP 204 ; CORS autorise GET, POST, OPTIONS ainsi que les en-têtes Content-Type et Authorization.
- `GET /api/health` : HTTP 200, 3 morceaux.
- `GET /api/content` : HTTP 200, 3 morceaux, 0 programme et 2 annonces.
- `GET /api/account/me` sans jeton : HTTP 401.
- `GET /api/admin/stats` sans jeton : HTTP 403, donc route protégée.
- Le test `password-hash.test.ts` a été relancé : **PASS** pour création/connexion PBKDF2, rejet d'un mauvais mot de passe et migration d'un ancien hachage. L'avertissement Node `punycode` est toujours présent.
- Aucun message de test n'a été publié : le POST de réponse réel nécessite une session administrateur autorisée. La réponse depuis le compte propriétaire n'a donc pas été testée dans un navigateur.

## État des données au moment du contrôle
- `radio_live_messages` : 10 messages ; ils sont conservés.
- `radio_listener_sessions` : 9 sessions historiques ; ce nombre ne représente pas les auditeurs actuellement en direct.
- `radio_listener_rewards` : 4 sessions de récompense, 0 point et 0 seconde cumulée.
- `radio_author_listening` : 0 auteur, 0 session et 0 seconde mesurée.
- `author_submissions` : 3 dépôts approuvés.
- Comptes par rôle : 2 administrateurs et 2 auteurs ; aucune adresse e-mail ni donnée de connexion n'a été incluse dans cet audit.
- `live_broadcast` : statut `off` lors de la dernière mise à jour enregistrée.
- Le planificateur et l'état radio ne constituent pas un flux audio permanent.

## GitHub et site public
- Le dépôt GitHub est accessible. Les fichiers `radio.html`, `radio-config.js`, `jeux.html`, `author-studio.html` et `README.md` ont été relus.
- `radio-config.js` conserve `streamUrl: ""` : aucun flux public permanent n'est configuré.
- La page GitHub Pages n'a pas pu être chargée depuis l'environnement de vérification pendant ce passage. La présence des fichiers dans le dépôt est confirmée, mais la disponibilité publique de la page après ce passage n'est pas confirmée.
- Aucun changement de code GitHub n'a été nécessaire pour cette correction du panneau d'administration ; ce rapport documente le changement Val Town.

## Sécurité administrateur
- Sans session, `/api/account/me` répond 401 et `/api/admin/stats` répond 403.
- La page `/admin` sert son interface HTML en 200 ; les données restent protégées par les API.
- Le code de réponse du chat contrôle le rôle administrateur en base avant insertion.
- Aucune connexion réussie au compte administrateur propriétaire n'a été testée. Aucun mot de passe ni secret n'a été lu, révélé, réinitialisé ou modifié.

## Priorités de reprise
1. **P0 — Flux permanent :** installer un serveur Icecast/AzuraCast ou équivalent toujours allumé ; ne renseigner `radio-config.js` qu'après un test audio depuis un réseau extérieur.
2. **P1 — Statistiques réelles :** instrumenter les démarrages, durées d'écoute, auditeurs uniques pseudonymisés et titres écoutés ; distinguer sessions historiques et auditeurs actifs.
3. **P1 — Espace Auteur :** alimenter `radio_author_listening` à partir d'écoutes réellement confirmées et vérifier que chaque auteur ne voit que ses propres données.
4. **P1 — Administration :** effectuer, avec le propriétaire, un test réel de connexion et une réponse de chat autorisée ; ne pas utiliser le secret de chat comme mot de passe de compte.
5. **P1 — Ancien chat :** garder `content.chat` intact tant qu'une comparaison et une sauvegarde complète n'ont pas été faites ; décider ensuite s'il doit être archivé ou migré.
6. **P2 — Programmes et annonces :** ajouter une programmation réelle et vérifier la distinction entre flashs RSS et annonces personnelles.
7. **P2 — Direct des auteurs :** raccorder le micro au véritable transport audio ; le contrôle local du micro ne transmet pas encore le son.
8. **P3 — Qualité :** tester le lecteur et les trois jeux sur téléphones et ordinateurs ; examiner l'avertissement `punycode` avant toute mise à jour de dépendance.

---

# Passage de maintenance — 23 novembre 2026

## Correction demandée du catalogue musical
- Le titre « 月下の夜想曲 (Gekka no Yasōkyoku) — Malice Mizer » était encore présent dans la clé `music` de la base Val Town, malgré la demande précédente de retrait.
- Retrait effectué de la playlist active par une mise à jour SQL ciblée. Les trois autres titres ont été conservés.
- Avant modification, l'ancienne valeur complète de `music` a été archivée dans la table `content_history` (entrée 1). Cette sauvegarde permet une récupération si nécessaire.
- Vérification après modification : `/api/content` répond 200 avec 3 titres ; `/api/health` répond 200 et annonce `musicCount: 3`.
- Le fichier audio source, hébergé par un service média distinct, n'a pas été supprimé : seul son référencement dans la playlist publique a été retiré.

## Vérifications GitHub et site
- Dernier commit observé sur `main` : `9d561939` (« Rétablit la fermeture du document radio »), après les commits qui ajoutent les points d'écoute du direct et réduisent les répétitions de l'animateur.
- Workflow « Vérifier le site radio », exécution 46 : **success**.
- Déploiement GitHub Pages, exécution 91 : **success**.
- Le code de `radio.html` contient le bloc « Points d'écoute » : 1 point toutes les 5 minutes de lecture effective du flux direct. Les titres choisis, annonces, chat et autres pages ne rapportent pas de points.
- Le commit `99245e11` ajoute cinq niveaux d'auditeur (Curieux, Auditeur, Habitué, Passionné, Légende 72.8) et une barre de progression. Ces niveaux restent à 0 tant que le flux direct n'est pas configuré et qu'aucune écoute réelle n'est comptée.
- `radio-config.js` conserve `streamUrl: ""`. Le direct permanent n'est donc toujours pas disponible et les points de direct ne peuvent pas encore être gagnés.
- Le code de `jeux.html` conserve les trois mini-jeux ; le Studio Auteur est présent dans `author-studio.html`. Les interactions réelles sur appareils mobiles et ordinateurs n'ont pas été testées dans un navigateur pendant ce passage.

## État Val Town — branche main
- Projet : `ninjantox/ebenenews-radio`, version de branche 183.
- Fichiers principaux observés : `main.ts` v183, `server.ts` v179, `schedule.ts` v176, `live-chat.ts` v158, `broadcast-control.ts` v164.
- `/api/health` : HTTP 200, mode musique, 3 titres.
- `/api/content` : HTTP 200, 3 titres, 0 programme, 1 annonce RSS automatique.
- Le planificateur `schedule.ts` est actif avec un intervalle de 15 minutes.
- Les deux fichiers audio encore référencés n'ont pas été lus sur un navigateur ; aucun test d'écoute réelle n'a été réalisé.

## Chat et statistiques
- `main.ts /api/chat` renvoie actuellement une liste vide.
- `live-chat.ts /api/chat` renvoie 10 messages ; la table `radio_live_messages` contient également 10 lignes. Les deux interfaces ne présentent donc pas encore le même fil.
- `radio_listener_sessions` contient 8 enregistrements ; aucun n'était marqué en lecture dans les deux dernières minutes lors du contrôle. Ce total historique ne représente pas des auditeurs en direct.
- `radio_listener_rewards` contient 3 sessions de récompense, mais 0 point et 0 seconde comptabilisés.
- `radio_author_listening` ne contient encore aucune donnée d'écoute auteur (0 auteur, 0 session, 0 seconde).
- `author_submissions` contient 3 dépôts approuvés. La table de programmation est vide.
- Aucun chiffre de visites ou d'audience globale ne peut être présenté comme fiable à ce stade.

## Sécurité et tests
- Sans session, `/api/account/me` répond 401 ; `/api/author/stats` et `/api/author/listening-stats` répondent 401 ; `/api/admin/stats` répond 403.
- Le test `password-hash.test.ts` a été exécuté sur `main` : **PASS** pour création/login PBKDF2, rejet d'un mauvais mot de passe et migration d'un ancien hachage. Un avertissement de dépréciation Node concernant `punycode` reste présent.
- Une variable d'environnement liée aux réponses administrateur du chat est renseignée selon ses métadonnées ; sa valeur n'a pas été lue. Elle ne prouve pas que la connexion au compte administrateur fonctionne.
- Aucune connexion réussie au véritable compte administrateur n'a été testée. Aucun mot de passe ni secret n'a été consulté, changé ou révélé.

## Priorités de reprise
1. **P0 — Flux permanent :** installer un serveur Icecast/AzuraCast toujours allumé, obtenir et tester l'URL publique, puis renseigner `radio-config.js`.
2. **P1 — Chat commun :** comparer les deux routes et réunir les fils sans perdre les 10 messages existants.
3. **P1 — Mesure d'écoute :** faire compter uniquement la lecture réellement confirmée ; distinguer sessions, auditeurs en direct, points et écoutes de titres.
4. **P1 — Espace Auteur :** vérifier les permissions et alimenter `radio_author_listening` par auteur et contenu avant d'afficher des statistiques.
5. **P1 — Administration :** tester une connexion réelle autorisée du propriétaire et vérifier les données du tableau de bord, sans toucher au mot de passe.
6. **P2 — Programmes et animation :** ajouter des programmes, fiabiliser les annonces et poursuivre les tests de l'animateur.
7. **P3 — Qualité :** tester lecteur et jeux sur téléphone/ordinateur ; examiner l'avertissement `punycode`.

---

# Passage de maintenance — 22 novembre 2026

## Amélioration de sécurité réellement intégrée
- Renforcement du stockage des mots de passe dans Val Town `server.ts`, fusionné de la branche `password-hash-hardening` vers `main` (version Val Town 179).
- Les nouveaux mots de passe et ceux définis après une réinitialisation sont désormais hachés avec PBKDF2-HMAC-SHA256, 600 000 itérations, sel aléatoire de 16 octets et résultat de 256 bits.
- Les anciens hachages SHA-256 restent vérifiables : au prochain login réussi, ils sont remplacés par un hachage PBKDF2 sans changer le mot de passe de l'utilisateur. La mise à jour SQL est conditionnelle à l'ancien hachage.
- Le SHA-256 historique est conservé uniquement pour les jetons de réinitialisation à forte entropie ; il n'est plus utilisé pour stocker les nouveaux mots de passe.
- Ajout de `password-hash.test.ts` : le test crée deux comptes techniques temporaires, vérifie un login PBKDF2, le rejet d'un mauvais mot de passe et la migration d'un ancien hachage, puis supprime les comptes et sessions de test.
- Test exécuté sur `main` : **PASS**. Le contrôle SQL final ne trouve aucun compte de test résiduel. Aucun mot de passe réel, compte existant ou secret n'a été modifié ou lu.

## Vérifications du site et du backend
- GitHub Pages répond HTTP 200 pour l'accueil, `radio.html`, `jeux.html` et `author-studio.html`. Une requête isolée sur l'accueil a renvoyé 503, puis le nouvel essai a répondu 200 ; aucune panne persistante n'a été constatée.
- La page publique contient les accès Jeux et Studio des auteurs. La page Studio est disponible, mais son texte précise que le micro est seulement contrôlé localement : aucun son n'est envoyé à l'antenne tant que le transport audio n'est pas raccordé.
- `radio-config.js` conserve `streamUrl` vide. Il n'existe donc toujours pas de flux audio public permanent configuré.
- Val Town `ninjantox/ebenenews-radio`, branche `main`, version 180 (fichier `server.ts` version 179 après la fusion de sécurité) : `/api/health` répond 200 et annonce 2 morceaux ; `/api/content` répond 200 avec 2 morceaux, 0 programme et 1 annonce RSS automatique ; `/api/radio-state` répond 200 et indique le mode musique.
- Les deux chats sont toujours séparés : `main.ts /api/chat` renvoie 0 message, tandis que `live-chat.ts` renvoie 7 messages. Aucune fusion ni suppression n'a été faite.
- Sans session, `/api/account/me` répond 401 ; les API d'administration testées répondent 403. La page `/admin` sert une coquille HTML en 200, mais les données restent derrière les API protégées.
- `/api/admin/stats` répond 403 sans session : l'existence et les chiffres de ce tableau de bord ne peuvent donc pas être confirmés sans connexion administrateur.
- La connexion réussie du compte propriétaire n'a pas été testée : aucun identifiant ni mot de passe n'a été fourni pour un test réel. Une variable d'environnement dédiée aux réponses administrateur du chat est renseignée selon ses métadonnées, mais cela ne prouve pas que le mot de passe du compte administrateur fonctionne. Sa valeur n'a pas été consultée.
- Le programme `schedule.ts` est actif avec un intervalle de 15 minutes. Quatre exécutions observées sur la dernière heure ont réussi ; les journaux indiquent qu'aucune annonce programmée n'était en attente et affichent un avertissement de dépréciation Node concernant `punycode`.
- Le moteur radio met à jour l'état et le planning, mais cela ne crée pas un flux audio continu. Le direct 24 h/24 et le transport micro restent bloqués par l'absence d'un hébergeur Icecast/AzuraCast.

## Mesures d'audience disponibles
- Les écoutes audio, auditeurs uniques et durées globales ne sont toujours pas mesurés de façon fiable côté serveur.
- La présence des comptes connectés n'est pas équivalente aux auditeurs radio.
- Les compteurs affichés dans le Studio auteur sont indicatifs et ne prouvent pas que le micro est reçu par les auditeurs.
- Aucun chiffre de visites ou d'écoutes globales n'est inventé dans cet audit.

## Priorités de reprise
1. **P0 — Flux permanent :** choisir/déployer un hébergeur radio toujours allumé, obtenir l'URL publique du flux et tester depuis un réseau extérieur avant de renseigner `radio-config.js`.
2. **P1 — Statistiques réelles :** instrumenter les démarrages et durées d'écoute côté serveur avec des identifiants de session pseudonymisés ; distinguer visites, comptes connectés et auditeurs.
3. **P1 — Administration :** après une connexion réelle autorisée du propriétaire, vérifier le tableau de bord et les chiffres ; ne pas utiliser le secret du chat comme mot de passe de compte.
4. **P1 — Studio/Auteur :** vérifier les permissions auteur et administrateur, puis raccorder le micro au vrai serveur de diffusion ; intégrer la branche `author-portal-dev` seulement après comparaison des schémas et sauvegarde.
5. **P1 — Chat :** rapprocher les espaces de discussion après cartographie et sauvegarde des messages, sans perte de données.
6. **P2 — Programmes :** créer une programmation réelle et gérer les annonces avec une distinction claire entre flashs RSS et annonces personnelles.
7. **P2 — Lecteur et jeux :** tester les interactions sur appareils réels et améliorer le lecteur après installation du flux.
8. **P3 — Maintenance :** identifier l'origine de l'avertissement `punycode` avant toute mise à jour de dépendance.

---

# Passage de maintenance — 21 novembre 2026

## Changements de ce passage
- Neutralisation de 7 anciens workflows GitHub Actions qui tentaient encore de modifier `index.html`, désormais simple page de redirection vers `radio.html`.
- Ces anciens workflows sont maintenant manuels et sans permission d'écriture. Ils ne peuvent plus réintroduire les anciens comptes locaux du navigateur ni les anciens codes d'administration côté client.
- Renforcement de `.github/workflows/validate.yml` : vérification des pages Radio/Jeux, des éléments attendus, des marqueurs d'authentification locale obsolète et de la syntaxe JavaScript.
- Aucun code Val Town, compte, mot de passe ou secret n'a été modifié ou lu.

## État vérifié le 21 novembre 2026
- Le dépôt est accessible, branche principale `main`, dernier commit avant ce passage : `ca8c9665819dc3d0ca16c737d6f1cce9940ce468`.
- Le site public répond en HTTP 200 pour la page d'accueil, `radio.html` et `jeux.html`. La page d'accueil redirige vers la radio. La page Radio contient le lien Jeux ; la page Jeux présente le quiz, le jeu de mémoire et le test de réflexes.
- Le dernier déploiement GitHub Pages observé avant ce passage avait réussi. Le déploiement déclenché par ce nouveau commit doit encore être confirmé.
- Val Town `ninjantox/ebenenews-radio` : branche `main` version 156 ; endpoint principal actif.
- `/api/health` répond 200 et annonce 2 morceaux. `/api/content` répond 200 : 2 morceaux, 0 programme, 0 annonce. `/api/radio-state` répond 200 et indique le morceau courant.
- `/api/chat` sur le backend principal contient 0 message au moment du contrôle ; le endpoint séparé `live-chat.ts` contient 5 messages. Les deux chats restent distincts : aucune fusion ni suppression n'a été tentée.
- `/api/admin/stats` répond 404 : les statistiques d'écoute ne sont pas encore implémentées.
- Sans session, `/api/account/me` répond 401 et les API `/api/admin/online` et `/api/admin/users` répondent 403. La page `/admin` répond 200 car elle sert une coquille HTML ; les données restent derrière les API protégées. Une connexion réussie au compte administrateur n'a pas été testée.
- La clé d'environnement destinée aux réponses administrateur du chat est présente et non vide selon ses métadonnées ; sa valeur n'a pas été consultée. Elle ne prouve pas à elle seule que le mot de passe du compte administrateur fonctionne.
- La branche Val Town `author-portal-dev` reste séparée de `main` (version 59, 10 fichiers). Sa page Auteur répond 200 et propose connexion, demande de compte et dépôt de morceaux ; elle ne présente pas encore de statistiques d'écoute. Sans session, ses API de dépôt répondent 403 (`author_required`), l'API de file d'attente répond 403 (`admin_required`) et `/api/account/me` répond 401. Aucun merge n'a été tenté.
- Les deux URL audio de la bibliothèque répondent en HTTP 200 avec `audio/mpeg` via le service audio de la branche de développement. Le serveur annonce `Accept-Ranges: none` ; la recherche dans les morceaux n'est pas disponible.
- `radio-config.js` garde `streamUrl` vide : aucun flux permanent 24 h/24 n'est actuellement configuré.
- Le fichier historique `musique1.mp3` du dépôt ne fait que 2 octets et n'est pas un fichier audio exploitable ; il n'est pas référencé par la bibliothèque Val Town actuelle. Il n'a pas été supprimé.

## Automatisations GitHub
- Le workflow historique `Repair Ébénénews radio` échouait car il cherchait l'ancien lecteur dans `index.html`, alors que le lecteur actuel se trouve dans `radio.html`.
- Plusieurs autres anciens workflows modifiaient également `index.html` et certains contenaient des mécanismes de compte local ou des codes d'administration côté navigateur. Ils ont été rendus manuels et sans écriture.
- Le workflow `validate.yml` reste le contrôle automatique sur push et pull request. Les workflows de déploiement Pages n'ont pas été désactivés.
- Les anciens commits restent dans l'historique Git ; aucune réécriture d'historique n'a été faite.

## Priorités de reprise
1. **P0 — Flux permanent :** installer/configurer AzuraCast ou Icecast + Liquidsoap sur un serveur toujours allumé ; ne renseigner l'URL publique qu'après un test depuis un autre réseau.
2. **P1 — Statistiques :** créer une mesure serveur des démarrages et durées d'écoute, sessions pseudonymisées et titres joués ; distinguer visites, comptes connectés et auditeurs.
3. **P1 — Administration :** ajouter un endpoint de statistiques réel et un tableau de bord fondé uniquement sur les mesures disponibles ; continuer à vérifier les API protégées sans lire de secret.
4. **P1 — Chat :** rapprocher les deux espaces après sauvegarde et cartographie des données, sans perdre les 5 messages du chat public.
5. **P1 — Auteur :** comparer les schémas et dépendances de `author-portal-dev` avec `main`, puis intégrer progressivement les fonctions de dépôt et de validation ; ajouter les statistiques par auteur uniquement après instrumentation.
6. **P2 — Audio :** étudier les requêtes HTTP Range et les tests de lecture sur téléphone/ordinateur.
7. **P2 — Programmes/annonces :** compléter les contenus et vérifier leur affichage public.
8. **P3 — Jeux :** tester les interactions dans de vrais navigateurs mobile et ordinateur, puis enrichir la collection.

---

# Passage de maintenance — 20 novembre 2026

## Changements de ce passage
- Ajout de `jeux.html` avec trois jeux autonomes : quiz, mémoire et réflexes.
- Ajout d'un lien vers les jeux dans l'en-tête de `radio.html`.
- Documentation de la page Jeux dans `README.md`.
- Les jeux n'utilisent ni compte, ni API, ni bibliothèque externe. Le record de réflexes est stocké uniquement dans le navigateur.

## État vérifié le 20 novembre 2026
- Le dépôt GitHub est accessible et la branche principale est `main`. Les changements de ce passage ont été commités ; l'accès direct au site GitHub Pages a échoué depuis l'environnement de contrôle, donc la publication visible en ligne reste à confirmer.
- Val Town `/api/health` répond 200 et annonce 2 morceaux.
- `/api/content` répond 200 : 2 morceaux, 0 programme et 0 annonce.
- `/api/radio-state` répond 200 et indique le morceau courant.
- Les deux URL audio référencées par la bibliothèque répondent en HEAD 200 avec `audio/mpeg`. Le serveur annonce toutefois `Accept-Ranges: none`, ce qui limite la recherche à l'intérieur d'un morceau.
- `/admin` renvoie une interface HTML (200), mais l'interface vérifie le rôle via `/api/account/me`. Sans session, cette API renvoie 401. Les API `/api/admin/online` et `/api/admin/users` renvoient 403 sans session administrateur.
- Aucune connexion réussie au compte administrateur n'a été testée. Le secret configuré dans l'environnement est destiné aux réponses administrateur du chat ; il ne prouve pas à lui seul que l'authentification du compte fonctionne. Aucune valeur secrète n'a été lue.
- Le chat public sur `live-chat.ts` contient 5 messages au moment du contrôle, tandis que `/api/chat` sur `main.ts` en contient 0. La page publique et le tableau de bord semblent utiliser deux espaces de chat distincts : ne pas fusionner les données sans audit et sauvegarde.
- La branche Val Town `author-portal-dev` contient des fichiers Auteur/Audio/Sync plus récents, mais reste séparée de `main`. Elle n'a pas été fusionnée.
- `/api/admin/stats` renvoie 404. Les écoutes, auditeurs uniques et durées ne sont donc pas encore mesurés par un endpoint de statistiques dédié. Le compteur `/api/admin/online` correspond aux personnes connectées à un compte, pas nécessairement aux auditeurs de la radio.
- Le flux permanent n'est toujours pas configuré dans `radio-config.js` ; la playlist du navigateur ne constitue pas un flux radio commun 24 h/24.

## Priorités de reprise
1. **P0 — Flux permanent :** installer/configurer un serveur de diffusion (AzuraCast ou Icecast + Liquidsoap), puis tester le flux avant de renseigner son URL publique.
2. **P1 — Chat :** auditer les deux espaces de chat et les rapprocher sans perdre les messages ni affaiblir les contrôles administrateur.
3. **P1 — Auteur :** examiner `author-portal-dev` et ses contrôles d'accès, puis préparer une intégration progressive et réversible.
4. **P1 — Statistiques :** instrumenter les démarrages et durées d'écoute avec des sessions pseudonymisées ; distinguer visites, comptes connectés et auditeurs.
5. **P2 — Administration :** ajouter un tableau de bord fondé sur des mesures réelles ; le point d'entrée statistiques actuel renvoie 404.
6. **P2 — Programmes/annonces :** compléter la programmation et vérifier leur affichage public.
7. **P2 — Audio :** étudier le support des requêtes HTTP Range pour permettre la recherche dans les morceaux.
8. **P3 — Jeux :** vérifier la page sur GitHub Pages, puis enrichir la collection après tests mobile/ordinateur.

---

# Audit technique — Ébénénews 72.8

## État vérifié le 19 novembre 2026

- Le site GitHub Pages répond en HTTP 200. Le lien vers la vraie connexion/administration Val Town est maintenant visible depuis `radio.html`.
- Le backend Val Town répond en HTTP 200 sur `/api/health`. `/api/content` retourne 2 morceaux, 0 programme et 0 annonce.
- Les deux fichiers audio publiés répondent en HTTP 200 avec le type `audio/mpeg`.
- `radio-config.js` garde `streamUrl` vide : aucun flux commun permanent n'est encore configuré.
- La base contient 1 compte administrateur et 2 comptes auteurs. Sans session, `/api/account/me` répond 401 et les API d'administration répondent 403. Le secret réservé aux réponses administrateur du chat est présent dans l'environnement Val Town ; sa valeur n'a pas été lue. Cela ne prouve pas à lui seul qu'une connexion réelle avec le compte administrateur a réussi.
- Le portail auteur existe sur la branche `author-portal-dev`, mais n'est pas intégré à `main`. Il permet les dépôts et validations ; aucune API de statistiques d'écoute auteur n'a été trouvée.
- La base ne contient pas de table d'événements d'écoute. `user_presence` mesure la présence de comptes connectés, pas les auditeurs radio. Les écoutes, auditeurs uniques et durées ne sont donc pas encore mesurables.
- Le chat Val Town répond en HTTP 200 et contient 4 messages enregistrés au moment du contrôle.

## Priorités de reprise

1. **P0 — Flux permanent :** installer/configurer un vrai serveur de diffusion et renseigner son URL publique dans `radio-config.js` uniquement après un test réel.
2. **P1 — Administration :** vérifier une connexion administrateur réussie avec les identifiants saisis par le propriétaire, sans lire ni stocker le mot de passe ; conserver le verrouillage serveur des API.
3. **P1 — Portail auteur :** auditer la branche de développement puis intégrer progressivement ses fonctions sans écraser les changements plus récents de `main`.
4. **P1 — Statistiques :** ajouter des événements d'écoute fiables (démarrage, durée, titre) et des identifiants de session pseudonymisés ; distinguer clairement comptes connectés et auditeurs.
5. **P2 — Tableau de bord :** présenter les seules mesures réellement disponibles, avec leurs périodes et leurs limites.
6. **P2 — Espace auteur :** calculer les statistiques par auteur et limiter chaque auteur à ses propres contenus ; réserver la vue globale à l'administrateur.
7. **P2 — Contenus :** remplir et gérer les programmes/annonces ; renforcer le chat contre le spam et les abus.
8. **P3 — Jeux :** créer plusieurs jeux réellement jouables, tactiles et adaptés au clavier.
9. **P3 — Audio :** améliorer la reprise, le chargement et la recherche dans les morceaux (le serveur audio annonce actuellement `Accept-Ranges: none`).

---
Ce document reprend l'audit et suit les corrections sans prétendre qu'une infrastructure non déployée est déjà opérationnelle.

## Problèmes prioritaires

### 1. Le direct doit être un vrai flux permanent
Une playlist exécutée dans le navigateur n'est pas une radio 24 h/24 : chaque visiteur peut écouter un morceau différent et la lecture s'arrête lorsque le navigateur ou la page se ferme.

**Correction d'architecture :** héberger l'AutoDJ et le flux sur un serveur toujours allumé (AzuraCast, ou Icecast + Liquidsoap). Le site GitHub Pages sert seulement de lecteur. Voir [streaming/README.md](streaming/README.md).

**État :** lecteur de flux direct ajouté ; URL du flux encore vide car aucun serveur de streaming réel n'a été fourni ou déployé.

### 2. Identifiants administrateur
Aucun mot de passe administrateur ne doit apparaître dans le HTML, le JavaScript, les archives publiques ou les journaux. Un mot de passe déjà réutilisé ailleurs doit être changé.

**Correction :** règles documentées dans [SECURITY.md](SECURITY.md). Les recherches de code effectuées dans les fichiers indexés du dépôt n'ont pas trouvé la chaîne de démonstration signalée dans l'audit ; cela ne garantit pas que chaque archive binaire ou ancienne version soit exempte de secrets.

**État vérifié le 19/11/2026 :** le secret destiné aux réponses administrateur du chat est configuré dans l'environnement Val Town et n'est pas présent dans GitHub. L'authentification du compte d'administration est distincte : elle utilise les comptes et sessions du backend. Les contrôles sans session renvoient bien 401/403 ; une connexion valide n'a pas été simulée avec un mot de passe inconnu.

### 3. Dépendance au backend externe
Le lecteur existant utilise encore l'API Val Town pour charger les morceaux et les annonces. Si cette API tombe, cette partie de la page ne peut pas fonctionner.

**Correction préparée :** le flux permanent a sa configuration séparée dans `radio-config.js`. L'API historique n'a pas été supprimée afin de préserver les fonctionnalités existantes.

**État vérifié le 19/11/2026 :** le backend Val Town est actif et renvoie deux morceaux publiés. Les programmes et annonces sont vides. Le site public dépend toujours de cette API pour la bibliothèque.

### 4. Démarrage automatique du son
Les navigateurs bloquent généralement la lecture audio sans action de l'utilisateur.

**Correction :** le lecteur ne lance pas automatiquement la musique ; l'auditeur doit appuyer sur Lecture.

### 5. Libellé du direct
Le lecteur de playlist ne doit pas être présenté comme un flux unique en direct.

**Correction :** une section dédiée « Flux direct 24 h/24 » affiche explicitement que le flux n'est pas configuré tant que `streamUrl` est vide.

### 6. Statistiques d'audience
Les statistiques locales du navigateur ne représentent pas l'audience globale et peuvent être perdues ou modifiées.

**Correction requise côté serveur :** collecter les sessions, auditeurs connectés, durées d'écoute et morceaux joués. Les compteurs du navigateur ne doivent pas être présentés comme des statistiques globales.

### 7. Chat public
Le chat est présent dans `radio.html` et utilise un endpoint Val Town séparé. Le contrôle du 19/11/2026 a confirmé que la lecture des messages répond en HTTP 200 et que les réponses administrateur utilisent un secret côté serveur, sans l'exposer au navigateur.

**À renforcer :** vérifier les limites de fréquence, l'anti-spam, la modération et les règles de conservation. Le bouton de la page publique distingue désormais la réponse administrateur au chat de l'accès à l'administration complète.

### 8. Organisation du dépôt
Conserver le code et les médias utiles ; ne supprimer aucun ZIP ni fichier musical existant sans vérifier son contenu et son utilité. Ne jamais stocker de secrets dans Git.

## Points déjà présents
- Page en français et mise en page mobile.
- Lecteur audio HTML.
- Boutons précédent/suivant et playlist côté navigateur.
- Échappement des titres avant affichage.
- Documentation du dépôt et configuration du flux séparée.

## Plan de mise en production

1. Installer AzuraCast (ou Icecast + Liquidsoap) sur un serveur toujours allumé.
2. Charger des fichiers audio valides dont la diffusion est autorisée.
3. Tester le flux depuis un autre réseau.
4. Renseigner l'URL publique dans `radio-config.js`.
5. Tester le lecteur sur ordinateur et téléphone, avec clic utilisateur.
6. Déployer un backend sécurisé pour authentification, chat et statistiques si ces fonctionnalités sont nécessaires.
7. Vérifier les archives et l'historique Git avant toute suppression ou rotation de secrets.


---

# Passage de maintenance — 26 novembre 2026

## Amélioration réelle : verrouillage serveur des récompenses d'écoute
- Le heartbeat des comptes auditeurs acceptait les booléens `playing` et `direct` fournis par le navigateur. Sans flux public configuré, un client pourrait appeler directement l'API et simuler une lecture.
- Sur une branche Val Town isolée `listener-rewards-safe-gate`, le serveur exige désormais le drapeau d'environnement `EBENE_LISTENER_REWARDS_ENABLED=true` avant de créditer du temps ou des points.
- En l'absence du drapeau, le serveur conserve le solde et le temps déjà acquis, remet seulement `lastPingAt` à zéro, renvoie `earnedThisPing: 0` et `rewardsEnabled: false`. Aucun point ni seconde supplémentaire n'est crédité.
- Le drapeau n'est pas configuré dans l'environnement actuel ; les récompenses restent donc volontairement désactivées. Ne l'activer qu'après installation et vérification d'un vrai flux. Même activé, ce garde-fou n'est pas une preuve anti-fraude complète : le heartbeat repose encore sur des déclarations du navigateur. La prochaine évolution devra utiliser des statistiques ou événements côté serveur média.
- La branche a été testée puis fusionnée dans `main`, version 190. Aucun compte, mot de passe, solde, achat ou historique n'a été modifié.
- La page publique `radio.html` affiche maintenant l'état `rewardsEnabled` renvoyé par le serveur et explique lorsque les récompenses sont désactivées côté serveur.

## Tests et vérifications du passage
- `listener-accounts.test.ts` sur la branche avant fusion : **PASS**. Cas couverts : hachage historique, migration PBKDF2 vers 600 000 itérations, rejet d'un mauvais mot de passe, rejet d'itérations invalides, drapeau de récompenses absent/inactif par défaut et activation explicite du helper, seuil de 300 secondes, conservation du reliquat et plafond de 35 secondes par heartbeat.
- Le test est un test de logique pure ; aucun compte réel n'a été utilisé et aucun POST de heartbeat authentifié n'a été simulé.
- Backend `GET /api/health` : HTTP 200, mode musique, 3 morceaux.
- `GET /api/content` : HTTP 200, 3 morceaux, 0 programme, 6 annonces au moment du contrôle.
- `GET /api/radio-state` : HTTP 200, mode musique, piste annoncée « hymne des ninjas — ninjantox ».
- `GET /api/account/me` sans session : HTTP 401.
- `GET /api/admin/stats` et `GET /api/admin/online` sans session : HTTP 403 `admin_required`. Le 403 confirme que ces routes existent et refusent les accès non authentifiés ; ce n'est pas un 404.
- `GET /admin` : HTTP 200 pour le document HTML, qui présente une connexion obligatoire avant d'afficher les données.
- `GET listener-accounts.ts/me` sans jeton : HTTP 401.
- `GET broadcast-control.ts/` : HTTP 200, `audioTransport: not-configured`. `GET broadcast-control.ts/status` : HTTP 200, session `off`. Le chemin `/state` renvoie 404 ; le bon chemin de contrôle est `/status`.
- La variable d'environnement dédiée aux réponses du chat existe et n'est pas vide, mais elle ne prouve pas une connexion réussie au compte administrateur. Sa valeur n'a pas été consultée. Aucun test de connexion réussi au vrai compte administrateur n'a été effectué.

## Site public et dépôt
- GitHub Pages a répondu HTTP 200 pour l'accueil, `radio.html`, `jeux.html` et `author-studio.html` via récupération publique.
- L'accueil est une page d'ouverture avec un lien vers `radio.html`; la page Radio affiche clairement que le flux permanent n'est pas configuré.
- `jeux.html` expose toujours les trois jeux : quiz ninja, mémoire et réflexes. Leur texte est présent sur la page publiée ; les interactions n'ont pas été testées dans un vrai navigateur mobile.
- `author-studio.html` précise que le micro est contrôlé localement et que le transport audio vers les auditeurs n'est pas encore raccordé.
- `radio-config.js` conserve `streamUrl: ""`. Aucun serveur média permanent n'est relié.
- Le commit GitHub qui met à jour le retour d'état des récompenses dans `radio.html` est `d2318b4df114e3a210a86edf898a6a897ce6dbc5`. Les contrôles combinés du commit d'audit précédent ne retournaient aucun status check ; cela ne signifie ni succès ni échec d'un workflow.

## État des données au moment du contrôle
- `users` : 4 comptes ; `user_sessions` : 2 sessions.
- `radio_live_messages` : 10 messages ; aucun message n'a été modifié.
- `radio_listener_sessions` : 9 sessions historiques ; `radio_listener_rewards` : 4 lignes ; `radio_author_listening` : 0 ligne.
- `author_submissions` : 3 dépôts ; `scheduled_announcements` : 0 ligne.
- La bibliothèque contient 3 morceaux, 0 programme et 6 annonces exposées par `/api/content`. Les sessions historiques ne sont pas un nombre d'auditeurs actuellement en direct.
- Ces chiffres proviennent de requêtes de comptage SQLite et des réponses API ; ils ne constituent pas une mesure d'audience temps réel.

## Priorités de reprise
1. **P0 — Flux permanent :** choisir/héberger un serveur média (Icecast/AzuraCast ou équivalent), obtenir une URL publique et vérifier une lecture audio depuis un réseau extérieur avant de renseigner `radio-config.js`.
2. **P1 — Récompenses vérifiables :** garder le drapeau des récompenses désactivé tant que le flux n'est pas vérifié ; ensuite remplacer les déclarations navigateur par des événements/statistiques du serveur média avant toute activation réelle.
3. **P1 — Statistiques d'audience :** collecter les démarrages, durées et auditeurs uniques pseudonymisés depuis le serveur média ; séparer les comptes connectés des auditeurs.
4. **P1 — Espace Auteur :** alimenter `radio_author_listening` avec des lectures confirmées et tester l'isolation des données par auteur.
5. **P1 — Connexion administrateur :** effectuer un test autorisé avec le vrai compte et une réponse de chat ; aucun mot de passe ne doit être lu ou changé pour ce diagnostic.
6. **P2 — Direct des auteurs :** raccorder le microphone au transport audio réel ; le contrôle de session seul ne transmet pas le son.
7. **P2 — Chat historique :** garder l'ancien stockage intact jusqu'à sauvegarde et comparaison ; ne pas supprimer les 10 messages du chat public.
8. **P2 — Programmes et animateur :** ajouter une programmation réelle et améliorer les annonces sans interrompre les musiques.
9. **P3 — Qualité :** tester les jeux, le lecteur et le Studio Auteur sur appareils réels ; examiner l'avertissement Node `punycode` avant toute mise à jour de dépendance.


# Passage de maintenance — 1er décembre 2026

## Amélioration livrée en préparation : mesure agrégée des pages vues
- Le tableau de bord administrateur ne disposait pas encore d'un compteur de visites du site.
- Ajout sur une branche Val Town isolée d'un endpoint public POST /api/visit qui accepte uniquement les chemins des pages publiques Ébénénews et l'origine GitHub Pages.
- Le compteur stocke seulement un total par date et par page. Il ne stocke ni cookie, ni identifiant visiteur, ni adresse IP dans sa table applicative. Les agrégats de plus de 90 jours sont purgés.
- Le tableau de bord expose les pages vues aujourd'hui, sur 7 jours et sur 30 jours. Ce sont des chargements de page, pas des visiteurs uniques ; les rechargements sont comptés.
- Le site public envoie uniquement le chemin de la page, sans query string, cookie, compte ou référent.
- Le changement est resté sur les branches visits-2026-12-01 (Val Town) et maintenance/visits-2026-12-01 (GitHub) pendant les tests ; aucune donnée de visite de production n'a été créée artificiellement.

## État observé avant fusion
- Dépôt GitHub : main au commit 7dc2b42aac606aa79ccea73d37da8e7e668ff5dc ; dernière CI observée, run 72, conclusion success.
- Pages publiques testées via récupération HTTP : accueil 200, radio.html 200, jeux.html 200. Le contenu de la page Jeux affiche bien quatre jeux.
- Val Town ninjantox/ebenenews-radio : main.ts version 187, listener-accounts.ts version 190, live-chat.ts version 158, broadcast-control.ts version 164.
- API /api/health 200 ; /api/content 200 avec 3 morceaux, 0 programme et 9 annonces RSS ; /api/radio-state 200, mode logique music.
- Contrôle direct /status 200, statut off ; le service Direct Express répond 200 à sa racine.
- Sans session : /api/account/me 401, /api/admin/stats 403, /api/author/stats 401, comptes auditeurs /me 401.
- Comptages SQLite : 4 comptes (2 admin, 2 auteur), 10 messages de chat, 9 sessions d'écoute historiques, 4 lignes de récompense, 0 ligne d'écoute auteur et 3 dépôts auteur.
- Aucun compte de test, message, point ou enregistrement d'écoute n'a été créé.

## Tests sur la branche Val Town
- visit-analytics-check.ts : PASS (liste blanche des pages, normalisation des chemins, fenêtres 7/30 jours et rétention 90 jours).
- /api/health sur la branche : HTTP 200.
- /api/admin/stats sans session sur la branche : HTTP 403.
- POST /api/visit avec un chemin invalide : HTTP 400 ; aucune insertion n'est effectuée avant la validation.
- Aucun POST valide n'a été envoyé afin de ne pas créer une page vue artificielle dans la base.

## Sécurité administrateur et diffusion
- La variable d'environnement EBENE_ADMIN_PASSWORD est présente et non vide dans les métadonnées Val Town, mais sa valeur n'a pas été lue. Elle est décrite comme secret des réponses administrateur du chat et ne prouve pas le fonctionnement du mot de passe du compte principal.
- Aucune connexion propriétaire réussie n'a été testée ; aucun mot de passe n'a été lu, deviné, réinitialisé ou modifié.
- radio-config.js conserve streamUrl vide et le transport du direct reste not-configured. Les récompenses restent désactivées.

## Priorités de reprise
1. P0 — Flux audio permanent : installer un serveur média réellement actif, puis tester le flux depuis un réseau extérieur.
2. P1 — Statistiques d'écoute : mesurer les auditeurs et durées depuis le serveur média ; ne pas confondre pages vues, comptes et auditeurs en direct.
3. P1 — Récompenses : garder le crédit verrouillé tant que la lecture n'est pas vérifiée côté serveur audio.
4. P1 — Espace Auteur : alimenter les statistiques par contenu et vérifier l'isolation entre deux auteurs.
5. P1 — Administration : tester une connexion propriétaire autorisée ; compléter ensuite titres populaires, programmes et activité du chat.
6. P2 — Direct des auteurs et animateur IA : raccorder un vrai transport audio avant de présenter une session comme audible.
7. P3 — Qualité : tester les quatre jeux, le lecteur et le Studio Auteur dans un vrai navigateur mobile et ordinateur.


## Mise à jour après fusion et déploiement — 1er décembre 2026
- PR #6 fusionnée : commit 077cba284a01e65cbda1da96ee13d51036e5a0af. Validation GitHub Actions run 74 : success. Déploiement GitHub Pages run 113 : success.
- Val Town main passe en version 191. Le nouveau endpoint /api/visit est actif ; une page hors liste blanche renvoie HTTP 400. La santé du backend reste HTTP 200 et les statistiques admin sans session restent HTTP 403.
- Les pages radio, jeux, Studio Auteur et le fichier visit-tracker.js répondent HTTP 200 sur GitHub Pages.
- La table radio_site_visits n'existe pas encore : aucun chargement réel n'a été compté par le compteur au moment du contrôle, et aucun événement de test valide n'a été injecté. Les pages vues seront agrégées par page et par jour après les premières visites réelles.
- Le tableau de bord indique des pages vues, pas des visiteurs uniques. Le compteur applicatif ne conserve ni cookie, ni identifiant visiteur, ni adresse IP ; les agrégats sont purgés au-delà de 90 jours.
- Le flux audio reste off/non configuré ; aucune récompense n'est réactivée. La prochaine priorité demeure le serveur audio permanent, puis les statistiques d'écoute réellement confirmées.


## Précision de rétention — 1er décembre 2026
- Revue de la fenêtre de purge : la borne a été ajustée de 90 à 89 jours en arrière afin de conserver exactement 90 dates calendaires, aujourd'hui inclus.
- visit-analytics.ts et visit-analytics-check.ts sont en version 192 ; le test de la fenêtre corrigée réussit sur main.
- La CI GitHub run 76 et le déploiement Pages run 115 ont réussi après la mise à jour des rapports.
