# Bidule grandit avec l’enfant

Bidule s’adresse d’abord à un enfant de 3 ou 4 ans accompagné par un adulte. Il doit pouvoir apprendre en explorant un monde, retrouver ce qu’il y a vu dans une activité puis l’essayer en dehors de l’écran. La progression visée va de la petite section au CM2. Les nombres d’activités restent indicatifs.

## Suivi de la maternelle

Chaque ligne correspond à un lot jouable. Les fonctionnalités déjà présentes sont à vérifier et à enrichir avant de créer une activité supplémentaire. Une case cochée indique une livraison vérifiée localement. Le déploiement est traçable dans [GitHub Actions](https://github.com/jeremN/bidule/actions).

- [x] 01 · Mélanges, semaine illustrée, construction de phrases.
- [x] 02 · Balance, germination, changements d’état de l’eau.
- [x] 03 · Tangram, symétrie, construction de cubes.
- [x] 04 · Petit marché, partage, mémorisation du cartable.
- [x] 05 · Approfondir le corps, découvrir les dents et l’alimentation.
- [x] 06 · Chaînes alimentaires, familles animales, habitats.
- [x] 07 · Compléter les 26 capitales, enrichir les activités phonologiques.
- [x] 08 · Anglais des vêtements, aliments, actions et émotions.
- [x] 09 · Labyrinthes, dominos, sudoku illustré.
- [x] 10 · Audit petite et moyenne section, équilibrage, illustrations et finition des interfaces.

### Bilan des dix lots

Le catalogue atteint 39 activités de petite section et 43 de moyenne section. Les dix jeux d’anglais et les neuf jeux de logique et d’observation restent accessibles depuis leurs propres menus. Les deux niveaux du tangram et du classement animal progressent par étapes. Les commandes du miroir et des dents ont été agrandies sur téléphone. Les cartes des deux sections ont des illustrations distinctes et le retour depuis un jeu ramène à sa carte.

Le [contrôle mobile](scripts/audit-maternelle.py) examine les écrans de départ. Il ne valide ni la prononciation des voix, ni le confort sur un appareil physique, ni les acquis d’un enfant. Les 164 cas du lot 10 correspondent à deux configurations pour chacune des 82 activités.

### Compléments de la phase 1

La plupart des activités actuelles invitent à reconnaître une image, choisir ou tracer. Les compléments viseront la parole spontanée, les gestes de la vie quotidienne et les manipulations avec un proche. Chaque séance doit être possible sans microphone ni notation.

- [x] Langage oral en duo. Décrire une scène, donner une consigne à un proche et raconter un événement avec un début et une fin.
- [x] Autonomie. S’habiller selon le temps, mettre la table et ordonner les gestes du lavage des mains.
- [x] Motricité et manipulation. Imiter un rythme avec le corps, suivre un trajet dans la pièce et refaire un modèle avec des objets disponibles à la maison.

### Bilan de la phase 1

Les neuf compléments portent le catalogue à 45 activités de petite section et 46 de moyenne section. Les jeux hors écran invitent l’enfant à essayer avec un proche. Le carnet garde la trace de la séance sans évaluer les gestes ni la parole. La cartographie de la phase 2 guidera les prochains ajouts en maternelle.

## Phase 2 · Programmes scolaires

- [x] [Cartographie 2026–2027](PROGRAMMES.md) des huit classes et des 110 activités du catalogue, priorités par niveau, sources et droits de réutilisation.
- [x] Repères dans l’espace parents avec jeux de découverte, entraînements et propositions hors écran. Les parcours dédiés de GS et d’élémentaire restent prévus aux phases 8, 14 et 15.

## Phase 3 · Illustrations et transitions

- [x] Les 110 activités disposent de vignettes distinctes, dont 25 scènes BD dédiées au geste ou au sujet du jeu. Le [contrôle des cartes](scripts/audit-cartes.py) couvre les menus de maternelle, de logique et d’anglais.
- [x] Entrée courte des titres et consignes, geste du piaf sur le bouton de reprise, retour à la bonne carte. Vérification avec et sans réduction des animations dans Chromium.

## Phase 4 · Dioramas

Les missions relient les animations de plusieurs postes. Chaque étape se déroule dans sa propre zone du diorama. L’enfant choisit un engin, observe la transformation puis passe à la question suivante. Le [contrôle WebGL](scripts/audit-missions.py) accélère le temps et vérifie aussi l’indice, la reprise et la sortie vers le jeu libre.

- [x] Ferme, chantier et port. Du grain au blé, préparation d’une route et transfert d’un conteneur du bateau au camion.
- [x] Transports et logistique. Ville, aéroport, rail, livraison, route et garage. Six parcours de trois étapes, repère tactile sur la maquette et quai du téléphérique détaillé.
- [x] Météo, cycle de l’eau et énergie. Trois missions, une scène du cycle naturel de l’eau et de courts sons de vent et de pluie.
- [x] Base spatiale, orbite, Lune et Mars. Trois missions, ateliers et équipements détaillés, verrou mobile du sas et gros plan sur le satellite libéré.
- [x] Dinosaures. Une île commune à 22 espèces. Repères mobiles pour compter deux ailes, trois cornes et quatre nageoires. Relief des membranes, cornes incurvées et mouvements de nage décalés.
- [x] Milieux et animaux. Six missions en forêt, montagne, mer, aquarium, au potager et chez le vétérinaire. Rouge-gorge, piste balisée, écho du sonar, crabe, transport du pollen et pesée du chaton.
- [x] Fabrication. Cinq missions pour trier les graviers, assembler une voiture, suivre les bouteilles recyclables, fabriquer un jouet et faire du pain. Comptage des roues et suivi de la couleur au montage.
- [x] Vie quotidienne et services. Linge et étendoir, notes et rythme, manèges, secours et exploration de la grotte sous la base.

Les 32 mondes proposent chacun une mission de trois étapes. Le test du catalogue compare les itinéraires de « J’explore » aux missions. Les essais dans Chromium couvrent le tactile simulé, le clavier et la souris. Le mode accéléré et silencieux ne permet pas de juger la fluidité sur une tablette physique ni la synchronisation avec la voix.

## Phase 5 · Garage interactif

La page « Les engins » contient déjà 18 modèles à faire pivoter et une commande par véhicule. Conserver cette exploration libre.

- [x] Pelleteuse et camion-benne. Manipuler les pièces et déplacer les véhicules pour charger, transporter et vider de la terre.
- [x] Rendre les missions accessibles sans lecture avec des consignes vocales, des cibles visibles et des commandes au toucher, à la souris et au clavier.
- [x] Vérifier les 18 engins, les changements de modèle, le retour au jeu libre et la fluidité sur tablette dans les conditions disponibles.

« Au chantier ! » enchaîne cinq gestes. Avancer la pelleteuse, ramasser la terre, remplir le camion, le conduire puis lever la benne. L’enfant peut agir dans la scène, utiliser le curseur ou déclencher le mouvement avec un bouton. Le réglage de la voix et la réduction des animations sont respectés.

Le script `scripts/audit-engins.py` contrôle la compilation avec Chromium en 320 × 650 et 1 024 × 768. Le rendu logiciel et le toucher simulé permettent de vérifier les gestes et le cadrage. La fluidité sur tablette physique et la restitution sonore restent à apprécier sur appareil réel.

## Phase 6 · Le laboratoire

Depuis « J’apprends », réunir les manipulations scientifiques pour qu’un enfant puisse retrouver un phénomène par son illustration. Pour chaque expérience, lui proposer de faire une prédiction, d’agir, puis de regarder et d’écouter ce qui s’est passé. Accepter toutes les hypothèses, sans attribuer de note à la prédiction.

- [x] Relier les activités déjà disponibles sur la flottaison, les mélanges, les changements d’état, les aimants, la balance et la pousse des haricots. Vérifier la distinction entre la prédiction et l’observation.
- [x] Air et lumière. Faire tourner un moulin avec du vent, puis explorer comment une ombre grandit quand on rapproche un objet d’une lampe.
- [x] Couleurs et son. Mélanger deux peintures, comparer des vibrations graves et aiguës avec un repère visible et le son facultatif.
- [x] Mécanique et énergie. Faire rouler une voiture sur une pente et alimenter une lampe avec un panneau solaire.
- [x] Terre. Tourner un globe devant le Soleil pour retrouver le jour et la nuit au même endroit.
- [x] Adapter les questions aux niveaux de l’enfant, de l’observation simple à la comparaison de deux essais. Vérifier consignes vocales, réglages, retour au laboratoire et reprise.

Les sept nouvelles expériences proposent deux essais chacune. Le mode défi rappelle la première observation avant la deuxième prédiction et compare les deux résultats. En mode automatique, cette variante se déclenche après une première expérience complète sur le même sujet. L’enfant peut réinitialiser chaque parcours. Seules les sept nouveautés reprennent à la dernière étape. Les six activités de classe conservent leurs propres règles de progression.

Le script `scripts/audit-lab.py` vérifie les cartes, les deux essais, les commandes, la reprise et la navigation dans Chromium. Il intercepte les demandes de synthèse vocale pour contrôler les textes et le mode silencieux. La qualité sonore et le toucher physique ne sont pas mesurés.

## Phase 7 · Le piaf

- [x] Décliner le piaf BD avec des tenues adaptées aux activités et des gestes pour montrer, écouter et encourager.
- [x] Articuler la tête, les ailes et le bec de la mascotte 3D en conservant un coût réduit dans les huit mondes qui l’accueillent.
- [x] Vérifier les silhouettes, les mouvements, les consignes et le mode animations réduites sur petit et grand écran.

Le piaf BD montre le détail à choisir puis écoute le récit au pique-nique. Il indique le tour de jeu aux tambours et encourage l’enfant quand l’observation est terminée. Les accessoires distinguent le jardin, la musique, l’eau et le goûter. Dans les mondes 3D, la tenue est liée à la scène. Les gestes sont conservés en pose fixe si l’appareil réduit les animations.

Le script `scripts/audit-pilot.py` teste le toucher et le clavier, puis les huit apparitions 3D. Il vérifie les positions des pièces et le passage du mode animé au mode fixe. Les gros plans isolent le piaf de son décor pour vérifier la silhouette. Ils ne mesurent pas la fluidité du monde complet sur tablette.

## Phase 8 · Grande section

- [x] Ouvrir la grande section dans « J’apprends », les suggestions du carnet et le guide parents. Conserver les données de petite et de moyenne section.
- [x] Langage et premières lectures. Repérer un son dans un mot, assembler les syllabes, raconter une histoire illustrée et relier les trois écritures.
- [x] Écriture. Composer de petits mots avec des lettres mobiles, avec ou sans modèle, et observer le tracé de huit minuscules cursives.
- [x] Préparer les gestes de l’écriture par le tracé au doigt sur l’écran et de courtes activités sur feuille.
- [x] Quantités et problèmes. Chercher la partie cachée jusqu’à dix, représenter un ajout ou un retrait, expliquer son raisonnement avec du matériel puis un dessin.
- [x] Formes et repérage. Reproduire un assemblage, suivre un plan, expliquer le trajet et le jouer avec un proche.
- [x] Sciences. Distinguer une prédiction d’une observation, comparer des objets qui roulent et garder une trace des essais. Relier le laboratoire aux activités.
- [x] Vérifier les liens avec le programme et proposer aux familles des prolongements de mouvement, d’expression artistique et d’éveil aux langues.

Le premier lot de grande section comprend cinq jeux. « Où est le son ? » localise une voyelle dans un mot de deux puis trois syllabes. Le train et les lettres mobiles utilisent neuf illustrations originales. Pour le récit, l’enfant ordonne trois images, raconte et invente une suite avec un proche, sans enregistrement ni analyse de sa voix. « Trois écritures » relie huit capitales aux minuscules en script et en cursive. Les lettres tracées sont des modèles à observer et à reproduire, sans évaluation automatique.

Le script `scripts/audit-upper-words.py` joue les parcours de découverte et de défi, vérifie le retour à la bonne rubrique, la conservation de compteurs PS et MS, une suggestion de révision et les liens du guide parents. Les gestes sont simulés dans Chromium. La qualité de prononciation reste dépendante de la voix locale.

Le deuxième lot ajoute un cahier de huit lettres, une recherche de partie cachée avec des lapins et des problèmes d’ajout et de retrait avec un bus. La découverte utilise jusqu’à six cases, le défi jusqu’à dix. Le doigt peut quitter le tracé puis reprendre à la flèche. Le bouton « Un petit pas » et le clavier permettent d’avancer avec de l’aide. Le suivi indique les parties terminées et ne juge pas la qualité de l’écriture.

Les deux fiches A4 sont accessibles depuis l’espace parents. Le script `scripts/audit-upper-practice.py` essaie les tracés, les problèmes et l’impression en PDF dans Chromium. Les essais physiques sur tablette et sur papier restent à faire en famille.

Le troisième lot porte la grande section à onze jeux. L’enfant tourne quatre ou neuf carreaux pour refaire un vitrail, suit le plan du parc et explique le trajet. Sur la pente, il prédit puis observe le mouvement de la balle, du cube et du même rouleau posé de deux façons. Le carnet garde localement la dernière série, y compris les prédictions contredites. Le guide parents propose de refaire les essais et de comparer les résultats avec le laboratoire.

Le script `scripts/audit-upper-discovery.py` vérifie les deux niveaux, la navigation au clavier, le toucher simulé, la réduction des animations et le carnet après rechargement. Le récit du parcours se fait avec un proche, sans enregistrement.

## Phase 9 · Bibliothèque et langues

- [x] Proposer des aventures à choix avec marque-page et narration synchronisée par phrase.
- [x] Ajouter des documentaires illustrés reliés aux mondes et des premières lectures courtes avec suivi de la voix.
- [x] Permettre d’inventer et de relire une histoire à partir de scènes et de personnages.
- [x] Proposer des moments d’immersion en anglais dans les dioramas avec écoute, recherche et réemploi du vocabulaire.

Les trois premières lectures racontent les aventures de Mimi, Lulu et Lila. Chaque mot peut être écouté à part si la voix est activée. Trois documentaires montrent la germination du haricot, le cycle de l’eau et le lancement d’un satellite. Les six albums comprennent chacun quatre illustrations originales, un marque-page, la narration par phrase, un lien vers un diorama et une entrée dans le carnet après lecture.

Le script `scripts/audit-albums.py` contrôle les 24 pages au toucher simulé et au clavier, la reprise, la désactivation de la voix, les changements de mot et une aventure à choix. La simulation vérifie la synchronisation, la prononciation reste celle de l’appareil.

« J’invente une histoire » propose quatre choix illustrés et sonorisés. Le personnage, le décor, la surprise et le dénouement donnent 81 combinaisons de quatre pages à lire ou à raconter librement. L’enfant peut revenir sur un choix et changer la fin sans perdre le premier livre. Seuls les choix et la progression sont enregistrés dans le navigateur. Les inventions apparaissent dans la bibliothèque et le carnet.

Les tests vérifient les 81 combinaisons. Le script `scripts/audit-tales.py` contrôle les trois décors, les changements de fin, la reprise, la voix simulée et le cas où le navigateur refuse l’écriture.

Huit mondes proposent un parcours en anglais depuis « Je parle anglais » ou leur écran de départ. Le vétérinaire, le potager, la météo, la musique, l’aquarium, la maison, la ville et la ferme apportent 24 mots. L’enfant écoute, trouve l’image, lance l’action et reprend une courte phrase. Un indice en français montre la bonne carte. Le bouton de réécoute conserve la langue de la dernière phrase. La répétition se fait librement, sans micro.

Les tests vérifient les liens entre les mots et les actions. Les scripts `scripts/audit-missions.py --english` et `scripts/audit-english-menu.py` contrôlent les parcours dans Chromium avec une synthèse vocale simulée pour les missions et un rendu logiciel. Le rendu sonore et la fluidité sur une tablette physique restent à apprécier en famille.

## Phase 10 · Carnet et accompagnement

- [x] Conserver les visites, les activités, les dessins, les mélodies, les histoires et les essais sur la pente dans le carnet local.
- [x] Ajouter des profils locaux en préservant les données déjà présentes sur l’appareil.
- [x] Permettre aux parents de sauvegarder, exporter et restaurer le carnet.
- [x] Personnaliser les révisions selon le profil, les centres d’intérêt et les activités récentes.
- [x] Relier les découvertes à des jeux physiques et à des fiches familiales utilisables hors écran.
- [x] Rendre le contenu disponible hors connexion et vérifier les mises à jour.

Le premier lot de la phase 10 propose six personnages dans l’espace parents. Le piaf conserve les données des versions précédentes sans déplacer les clés. Les nouveaux carnets sont vides et indépendants. À partir du deuxième profil, l’accueil propose de choisir qui joue. Un onglet ouvert conserve son joueur jusqu’au prochain choix ou rechargement. Les profils sont accessibles à toute la famille sur le même navigateur.

Le script `scripts/audit-profiles.py` teste le passage d’un carnet à l’autre au toucher simulé et au clavier, la reprise des anciennes données, les changements dans deux onglets et le refus d’écriture. Il contrôle aussi les visites et les bulles d’un diorama avec un rendu WebGL logiciel.

Le deuxième lot ajoute un export JSON par profil depuis l’espace parents. Le fichier contient les réglages, les activités, les échéances, les visites, les lectures et les créations, y compris les brouillons. La restauration affiche un aperçu et demande une confirmation. Le navigateur prépare la copie avant de changer de carnet. Une seule version précédente est conservée localement et peut être rétablie. Un autre onglet ouvert sur le même carnet invite à recharger la page.

Les tests couvrent les fichiers incompatibles, les interruptions d’écriture et la séparation des profils. `scripts/audit-backups.py` reproduit le transfert entre deux contextes Chromium indépendants, l’annulation, le retour arrière et la reprise après rechargement. La sauvegarde reste un fichier privé à conserver par la famille.

Le troisième lot ajoute six thèmes illustrés dans le carnet. « On réessaie ? » reprend une activité arrivée à échéance par rubrique. Les plus anciennes passent en premier, puis, pour un même nombre de jours de retard, celles jouées avec aide ou erreur et les thèmes préférés. Le menu de chaque rubrique indique le même choix. Les intervalles restent de 1, 3 ou 7 jours.

« À découvrir » propose un jeu inédit de la dernière section de maternelle jouée ou de la section choisie dans l’espace parents. Le dernier cœur sélectionné est prioritaire. Sans favoris, le carnet s’appuie sur les visites et activités des sept derniers jours. Les dates de jeu sont déduites des échéances existantes. Les thèmes et le choix de section sont propres à chaque profil et inclus dans le fichier de sauvegarde.

Les scripts `scripts/audit-revisions.py` et `scripts/audit-backups.py` contrôlent au toucher simulé et au clavier les sélections, l’accès aux jeux, les réglages, la persistance, le transfert et le refus d’écriture.

Le quatrième lot relie les six thèmes du carnet aux fiches « En famille ». Les jeux de déplacement, de transport, d’observation du vent, de rythme, d’assemblage et de tri se pratiquent avec un adulte et du matériel courant. Chaque fiche présente trois variantes, un objectif, une question pour discuter et une zone à compléter au crayon. La première proposition suit le profil. Le choix du niveau sur la fiche est temporaire. On peut écouter la consigne, imprimer une fiche ou le livret et retrouver un jeu de la même section.

Le script `scripts/audit-family.py` vérifie les 18 variantes au toucher simulé et au clavier, le choix du carnet, les liens, les consignes avec une voix simulée et la programmation des quatre sons du rythme. Les PDF produits dans Chromium comptent une page A4 par fiche. L’essai des jeux en famille, la restitution sonore et l’impression sur papier restent à apprécier sur place.

Le dernier lot de la phase 10 rend le téléchargement facultatif dans l’espace parents. Le site, les illustrations et les polices sont copiés pour tous les profils du navigateur. Les liens externes et certaines voix peuvent nécessiter Internet. La copie du site et la sauvegarde des carnets ont des usages distincts. Le navigateur peut libérer son stockage.

La compilation produit un service worker avec une liste versionnée des fichiers. Les octets de chaque ressource sont vérifiés pendant le téléchargement. La copie précédente reste disponible si la mise à jour est interrompue. Le script `scripts/audit-offline.py` utilise un serveur temporaire et un contexte Chromium isolé pour essayer une ouverture sans réseau, la 3D, la lecture, les mises à jour et la réparation de la copie. Il reste à observer les politiques de conservation du navigateur sur les appareils de la famille.

## Phase 11 · Nouveaux mondes

- [x] École et hôpital. Reconnaître les lieux, les gestes et les personnes qui accompagnent l’enfant.
- [x] Commerces et métiers. Suivre les produits et les échanges du quotidien.
- [x] Milieux naturels. Observer les habitants et les transformations d’un milieu complémentaire des scènes existantes.
- [x] Industrie et transports. Montrer les étapes d’une fabrication et leurs liens avec le transport.
- [x] Histoire et civilisations. Découvrir des scènes de vie quotidienne situées dans le temps et dans l’espace.

Pour chaque lot, vérifier les illustrations, les missions, l’accès tactile, la lisibilité des éléments 3D et le coût de la scène. Garder les nouvelles routes accessibles aux carnets et au téléchargement hors connexion.

**École et hôpital.** Deux cartes BD rejoignent J’explore, le carnet et le téléchargement hors connexion. À l’école, accrocher le cartable, compter trois boules et dessiner une maison, puis retrouver le triangle en musique. À l’hôpital, accompagner Doudou à l’accueil, écouter son cœur et régler son lit, puis découvrir le repas. À essayer ensemble hors écran, retrouver un triangle dans la pièce ou sentir son cœur battre en posant la main sur sa poitrine.

Contrôles du lot avec 150 tests, analyse statique, compilation et vérification des cartes à 390 px. Les deux missions et les objets libres ont été exercés dans Chromium avec toucher simulé, souris et clavier, en 320 × 650 puis 960 × 750. En vue d’ensemble, la passe de rendu de la scène compte 61 appels et 44 562 triangles pour l’école, 67 appels et 62 822 triangles pour l’hôpital. Ces mesures ne donnent pas la fluidité sur tablette. Son coupé pendant le parcours automatisé.

**Le marché et la mare.** Le marchand prépare deux pommes, la balance indique la différence de masse et la caissière rend un ticket. La fleuriste compose un bouquet en exploration libre. À la mare, suivre l’éclosion, la pousse des pattes et le raccourcissement de la queue avant le saut de la grenouille. La libellule invite à compter ses ailes. Hors écran, jouer au marchand avec un panier et deux fruits ou remettre dans l’ordre les dessins de l’œuf, du têtard et de la grenouille.

Les deux cartes BD, le carnet et le paquet hors connexion intègrent ces mondes. Vérifications du lot avec 152 tests, analyse statique, compilation, cartes à 390 px, deux missions et deux scènes libres dans Chromium à 320 × 650 et 960 × 750. En vue d’ensemble, 83 appels de rendu et 72 654 triangles au marché, 78 appels et 78 414 triangles à la mare après allègement du décor. Toucher simulé et son coupé, sans mesure de fluidité sur appareil réel.

**La laiterie et la Gaule romaine.** Le lait pasteurisé passe de la cuve à la bouteille, puis au fourgon réfrigéré. Une baratte illustre la transformation de la crème en beurre. Dans une ville de Gaule romaine imaginée il y a près de deux millénaires, le potier façonne une cruche, l’eau suit le canal d’un aqueduc et la cruche se remplit à la fontaine. En exploration libre, un motif de tesselles apparaît sur le sol. À faire ensemble, chercher où ranger le lait pasteurisé en rentrant des courses, ou reproduire le losange de la mosaïque avec des carrés de papier.

Les deux cartes et les deux missions portent le catalogue à 38 mondes. Contrôles sur la compilation GitHub Pages avec 154 tests, lint, typage, cartes à 390 px, huit animations en WebGL (110 appels et 48 426 triangles pour la vue d’ensemble de la laiterie, 54 appels et 39 146 triangles pour la Gaule) et vérification des routes dans le paquet hors connexion. Toucher simulé à 320 × 650 et 960 × 750, souris et clavier, son coupé.

## Phase 12 · Encyclopédies

- [x] Le corps humain. Explorer une silhouette par le toucher, écouter le nom et le rôle des organes et les relier aux gestes du quotidien.
- [x] Les animaux. Comparer les milieux, les façons de se déplacer, les régimes alimentaires et les petits.
- [x] Les fossiles et la préhistoire. Distinguer traces observées et reconstitutions, comparer des espèces et retrouver le diorama.
- [x] Le ciel et l’espace. Distinguer étoiles, planètes et satellites, relier les observations aux trois mondes spatiaux.
- [x] Les grandes questions. Partir d’une question d’enfant, proposer une réponse courte à écouter et une observation à essayer ensemble.

Relier les fiches aux mondes et aux activités existantes, garder les entrées illustrées accessibles sans lecture et proposer un approfondissement facultatif avec des références pour les adultes.

**Le corps humain.** « Mon encyclopédie » est accessible depuis les trois sections de maternelle et « Je lis ». La silhouette et six boutons illustrés permettent d’écouter le rôle du cerveau, des poumons, des muscles, du cœur, de l’estomac et de l’intestin grêle. Chaque fiche propose un geste, un complément avec un repère de lecture pour l’adulte, un jeu existant et l’hôpital. Les six devinettes arrivent dans un ordre aléatoire avec un indice en cas d’erreur. Aucun score ni enregistrement de voix.

Contrôles du lot avec 156 tests, lint, typage, compilation et présence des deux routes dans le paquet hors connexion. Le script `python scripts/audit-anatomy.py` vérifie les accès, les six fiches, les erreurs, les indices et la sortie des devinettes en 320 × 650 et 960 × 750. Toucher simulé, clavier et souris. Les phrases envoyées au navigateur et le réglage sans voix sont contrôlés, sans écoute du rendu sonore.

**Les animaux.** Neuf portraits BD avec des explications à écouter, quatre thèmes de comparaison et une observation à faire avec un adulte. « Qui suis-je ? » utilise les deux espèces choisies et alterne les réponses quand on rejoue avec la même paire. Des liens prolongent chaque fiche vers les activités et les mondes concernés. Le nom scientifique permet de retrouver chaque espèce dans l’Inventaire national du patrimoine naturel.

Les 158 tests couvrent notamment les 36 paires. Contrôles de compilation, typage et lint, puis parcours des neuf fiches et des quatre thèmes avec `python scripts/audit-fauna.py`. Comparaison, erreur, indice, nouvelle devinette, changement de partenaire et retour au chapitre du corps testés dans Chromium. Toucher simulé à 320 × 650, clavier à 960 × 750, contrôle des phrases envoyées au navigateur sans écoute réelle.

**Les fossiles et la préhistoire.** Six fouilles illustrées pour découvrir un crâne, une plaque osseuse, une dent, des vertèbres, une empreinte de plume et les os d’une nageoire. Chaque fiche distingue les indices observables des choix de reconstitution. Les comparaisons portent sur des longueurs et des époques approximatives. Le lien vers l’île cadre l’animal après « Jouer ». À la maison, imprimer une feuille dans de la pâte à modeler puis la retirer. Quelles traces restent visibles ?

Contrôles avec 161 tests dont les quinze comparaisons, lint, typage et compilation. Le script `python scripts/audit-fossils.py` exerce chaque fouille, les indices et les six accès à l’île. Retour aux 24 stations et parcours complet de la mission de comptage vérifiés avec `python scripts/audit-missions.py dinosaures`. Toucher simulé, souris et clavier dans Chromium, contrôle des phrases sans écoute réelle.

**Le ciel et l’espace.** Onze fiches à écouter, les huit planètes numérotées à partir du Soleil et des devinettes avec indices. Le modèle d’orbite distingue le trajet d’une planète autour du Soleil de celui de la Lune et d’un satellite artificiel autour de la Terre. Pour faciliter la manipulation, les orbites sont circulaires et les tailles et distances sont simplifiées. Cinq accès permettent de retrouver la fusée, le satellite, le télescope, l’habitat lunaire et le rover après « Jouer ». À refaire ensemble, tourner autour d’un adulte qui représente le Soleil puis faire tourner une balle autour d’un globe.

Vérifications avec 165 tests, lint, typage et compilation. Le script `python scripts/audit-sky.py` contrôle les onze fiches, les déplacements, les indices, les réponses et les cinq cadrages 3D. Les neuf étapes des trois missions spatiales ont été rejouées avec `scripts/audit-missions.py`. Toucher simulé à 320 × 650, souris et clavier à 960 × 750, contrôle des phrases sans écoute réelle.

**Les grandes questions.** Neuf scènes BD sur la pluie, l’arc-en-ciel, le vent, les ombres, la voix, la flottaison, les abeilles, la germination et les étoiles. Une réponse courte à écouter et trois images à parcourir à son rythme. Chaque question mène à une observation avec un adulte, un complément avec référence, une expérience et un diorama.

Les 167 tests passent, ainsi que le typage, le lint et la compilation. Route incluse dans le paquet hors connexion. Le script `python scripts/audit-questions.py` vérifie les 27 étapes, les liens, la relecture et les réglages de voix à 320 × 650 et 960 × 750. Toucher simulé, clavier et souris dans Chromium. Phrases vérifiées sans écoute réelle.

## Phase 13 · Ateliers

- [x] Dessin et musique. Regrouper les ateliers, enrichir les outils et vérifier la reprise des créations du carnet.
- [x] Construction libre en 3D. Assembler, tourner, observer sous plusieurs angles et retrouver ses constructions.
- [x] Circuits. Tracer un trajet, faire circuler un véhicule et corriger le parcours.
- [x] Programmation par blocs. Préparer une suite d’actions, suivre son exécution pas à pas et la modifier.
- [x] Logique et mémoire. Varier les défis avec des niveaux progressifs, des indices et du jeu libre.

**Dessin et musique.** « Je crée » mène à la page illustrée des ateliers. Dans le dessin, poser un rond, un carré ou un triangle puis essayer à nouveau en faisant glisser le doigt pour modifier la taille. Les formes sont conservées comme des tracés ordinaires. Au clavier, déplacer le repère avec les flèches et poser une marque avec espace. « Nouvelle feuille » ne masque plus un dessin du carnet avec un brouillon vide. En musique, écouter les mêmes notes avec trois timbres et trois vitesses. Le carnet et les sauvegardes conservent les réglages et acceptent les anciennes créations.

Contrôles du lot avec 169 tests, lint, typage, compilation et présence des ateliers dans le paquet hors connexion. Le script `python scripts/audit-workshops.py` vérifie les gestes, les boutons, le téléchargement SVG, les anciens dessins et mélodies, la séquence des notes et la reprise des réglages dans Chromium à 320 × 650 et 960 × 750. Toucher simulé, clavier et souris. Fréquences et horaires des oscillateurs observés sans écoute sur appareil réel.

**Construction libre.** Un plateau de seize cases et quatre niveaux, six couleurs et cinq choix de pièces, dont deux orientations de toit. Toucher une colonne pour ajouter ou retirer sa dernière pièce. Les volumes sont dessinés en projection axonométrique SVG. Quatre vues par quarts de tour et un plan numéroté par hauteur permettent de modifier les piles même quand elles sont masquées. « Annuler » et « Refaire » fonctionnent aussi après « Tout retirer ». Chaque modèle a son brouillon local et sa vignette dans le carnet après « Garder ».

Contrôles du lot avec 172 tests, lint, typage, compilation et présence dans le paquet hors connexion. Le script `python scripts/audit-building.py` construit un château, teste les limites des tours et des toits, les rotations, les corrections, le rechargement et la modification depuis le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, avec toucher simulé, souris et clavier.

**Circuits.** Tracer au doigt, à la souris ou case par case sur une grille de cinq par cinq. Les « + » indiquent les prolongements possibles. Un chemin ouvert suffit pour rouler. Revenir au départ permet de fermer une boucle. La voiture, le bus et le tracteur suivent les virages, par étapes si la réduction des mouvements est activée. Le tracé se corrige même après rechargement. Chaque circuit enregistré a sa vignette dans le carnet, son brouillon et une place dans la sauvegarde du profil.

Contrôles du lot avec 175 tests, lint, typage, compilation et présence dans le paquet hors connexion. Le script `python scripts/audit-roads.py` vérifie le tracé continu et les gestes rapides, le refus des sauts, les corrections, le départ, l’arrêt, l’arrivée et la reprise depuis le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750. Toucher simulé, souris et clavier.

**Programmation par blocs.** Dans six jardins, préparer jusqu’à dix instructions pour ramasser les cerises puis rejoindre le panier. Les flèches indiquent des directions à l’écran. « ×2 » répète la flèche sélectionnée, ou la dernière ajoutée. Le dernier jardin nécessite des répétitions. Suivre le bloc en cours, mettre en pause ou avancer d’un seul pas, y compris au milieu d’un bloc double. Une erreur laisse le piaf sur la dernière case accessible. L’indice tient compte des fruits restants et des emplacements disponibles. Chaque programme se retrouve dans le carnet du profil et sa sauvegarde.

Contrôles du lot avec 180 tests, lint, typage, compilation et présence dans le paquet hors connexion. Le script `python scripts/audit-code.py` vérifie les six parcours à 320 × 650 et 960 × 750, la pause, les collisions, les corrections, les indices et la reprise depuis le carnet. Toucher simulé, souris et clavier dans Chromium. Déclenchement et désactivation de la synthèse vocale contrôlés sans écoute réelle.

**Logique et mémoire.** Dans « Les lucioles », croiser deux dessins pour trouver la bonne case ou mémoriser deux à quatre positions. Trois tailles de grille, indices visuels et consignes à écouter. L’enfant choisit quand cacher et revoir le modèle, sans perdre les positions retrouvées. En mode libre, inventer un défi pour un proche. Le carnet et la sauvegarde du profil conservent une grille par taille.

Contrôles du lot avec 183 tests, lint, typage, compilation et présence dans le paquet hors connexion. Le script `python scripts/audit-fireflies.py` vérifie les neuf combinaisons de taille et de mode, la correction, l’indice, le renouvellement des grilles et la reprise depuis le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750. Toucher simulé, souris et clavier, déclenchement de la synthèse vocale contrôlé sans écoute réelle.

## Phase 14 · CP, CE1 et CE2

Suivre les [repères par classe](PROGRAMMES.md) et ouvrir progressivement les parcours depuis « J’apprends ». Conserver les accès de maternelle et les créations de chaque profil.

- [x] CP · Lecture, écriture et langue. Assembler des sons et des lettres, lire une phrase, écrire puis se relire.
- [x] CP · Mathématiques. Échanger dix unités contre une dizaine, calculer et représenter de petits problèmes jusqu’à 100.
- [x] CP · Découverte du monde. Suivre un plan, situer des événements et observer les saisons, le vivant et la température. Comprendre des consignes en anglais et jouer ensemble.
- [x] CE1 · Lecture, écriture et langue. Comprendre un récit, produire et corriger des phrases.
- [x] CE1 · Mathématiques. Composer des nombres jusqu’à 1 000, calculer, résoudre des problèmes et partager en parts égales.
- [x] CE1 · Découverte du monde. Comparer des observations datées, explorer la matière, le vivant et les lieux. Échanger en anglais et créer en duo.
- [x] CE2 · Lecture, écriture et langue. Identifier les personnages désignés par les pronoms, rédiger et réviser les accords.
- [x] CE2 · Mathématiques. Nombres jusqu’à 10 000, calcul et problèmes en deux étapes, mesures et constructions géométriques.
- [x] CE2 · Découverte du monde. Comparer les paysages, relier les changements à une chronologie et observer les milieux. Préparer un bulletin en anglais et partager les rôles.

**CP · Français.** Six leçons et cinq étapes par leçon. Compléter une première syllabe, assembler un mot, lire deux phrases pour distinguer les actions des personnages, trouver le verbe en comparant avec le passé, écrire un mot puis une phrase avec modèle masquable. Les étiquettes et le clavier permettent de travailler les accents, les espaces, la majuscule et le point. Une proposition sur papier invite à personnaliser la phrase. Le carnet et le fichier de sauvegarde conservent la progression par leçon, sans les réponses saisies. Les correspondances à l’étude sont à choisir avec un adulte selon la progression de la classe.

Contrôles du lot avec 186 tests, lint, typage et compilation. Routes du CP incluses dans le paquet hors connexion. Le script `python scripts/audit-cp-french.py` vérifie les accès de maternelle, les six leçons, les erreurs, les aides, le rechargement et le carnet dans Chromium à 320 × 650 et 960 × 750. Toucher simulé, clavier, souris et contrôle du déclenchement de la synthèse vocale sans écoute réelle.

**CP · Mathématiques.** Quatre ateliers de cinq exercices. Une caisse contient dix pommes visibles, rangées par cinq. L’enfant groupe et dégroupe les pommes, compose des nombres, additionne et soustrait jusqu’à 100. Au verger, il choisit l’opération adaptée à cinq situations de réunion, de retrait, de complément ou de comparaison. Il peut annuler une action, demander un indice ou reprendre un exercice depuis le carnet. Le profil conserve la dernière étape validée dans chaque atelier.

Les 189 tests vérifient notamment que les échanges conservent le total et que les indices conduisent à la solution depuis chaque position accessible. Lint, typage, compilation et présence dans le paquet hors connexion contrôlés. Le script `python scripts/audit-cp-maths.py` parcourt les vingt exercices, les erreurs, les aides et la reprise depuis le carnet à 320 × 650 et 960 × 750. Toucher simulé, clavier et souris dans Chromium. Déclenchement de la voix vérifié sans écoute réelle.

**CP · Découverte du monde et anglais.** Six thèmes en quatre étapes. Suivre les rues d’un plan et faire le trajet inverse, situer des événements de la journée à plusieurs décennies, observer un pommier au fil des saisons, lire et régler un thermomètre, distinguer masse et volume puis exécuter des consignes en anglais. Chaque thème se termine par une activité en famille. Les consignes en anglais utilisent la langue britannique du navigateur si elle est disponible. Les aides restent en français. Le carnet garde la progression par thème.

Les 194 tests couvrent notamment les trajets, les quatre chronologies distinctes, les graduations et les consignes répétées. Lint, typage, compilation et présence dans le paquet hors connexion contrôlés. Le script `python scripts/audit-cp-world.py` vérifie les 24 étapes, les erreurs, les indices et la reprise depuis le carnet dans Chromium à 320 × 650 et 960 × 750. Toucher simulé, clavier et souris. Vérification du texte et du code de langue envoyés au navigateur, sans écoute sur appareil réel.

**CE1 · Français.** Six récits originaux illustrés avec les images BD de « Grandes questions ». Cinq étapes par récit pour retrouver une information explicite, faire une déduction en revenant au texte, ordonner trois événements, réviser les accords et écrire une suite. Les étiquettes sont facultatives pour écrire. Le contrôle du texte libre se limite à la présence de mots, à la majuscule initiale et à la ponctuation finale. La relecture du sens et des accords se fait avec un proche. Le carnet garde l’étape atteinte. Seul un téléchargement volontaire permet de garder la rédaction en fichier texte.

Contrôles du lot avec 198 tests, lint, typage, compilation et présence des deux routes dans le paquet hors connexion. Le script `python scripts/audit-ce1-french.py` vérifie les 30 étapes, les passages surlignés, les corrections, les fichiers téléchargés et la reprise depuis le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle.

**CE1 · Mathématiques.** Quatre ateliers de six exercices. Le boulier permet de composer des nombres jusqu’à 1 000, puis de suivre les additions et les soustractions en échangeant des boules entre colonnes. Trois problèmes demandent de choisir l’opération. Les assiettes de biscuits servent à représenter les groupes égaux et les partages. Enfin, l’enfant partage une tablette en parts égales, colorie des parts puis écrit la fraction. Les aides distinguent le nombre de parts coloriées et le nombre total de parts. Le carnet garde la progression dans chaque atelier.

Les 202 tests vérifient notamment les échanges de 0 à 1 000, les calculs avec retenues et les fractions. Lint, typage, compilation et présence dans le paquet hors connexion contrôlés. Le script `python scripts/audit-ce1-maths.py` vérifie les 24 exercices, la correction d’un partage inégal, les erreurs de numérateur et de dénominateur, le rechargement et la reprise depuis le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750. Toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle.

**CE1 · Découverte du monde et anglais.** Cinq thèmes de quatre étapes. Trois séries de dessins datés à ordonner, agrandir et comparer pour observer la germination, comprendre la fusion et repérer les transformations d’un village. Quatre dialogues en anglais avec échange des rôles et aide en français. Quatre motifs à créer puis reproduire en duo. Chaque thème se prolonge par une activité en famille. Le carnet permet de reprendre les étapes. La sauvegarde inclut les quatre dernières frises, une par motif.

Les 206 tests couvrent notamment les dessins et les réponses en anglais, les chronologies, les 504 combinaisons de frises et leur format de sauvegarde. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-ce1-world.py` parcourt les vingt étapes, les indices, les erreurs, les agrandissements, la reprise et la consultation des frises. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Langue et texte de la synthèse contrôlés sans écoute réelle.

**CE2 · Français.** Six récits illustrés réemploient les images de « Grandes questions ». Chaque lecture propose cinq étapes. Identifier un pronom dans un récit ou un dialogue, choisir une phrase qui justifie une réponse, mettre un sujet au pluriel et réviser les accords, rédiger au moins deux phrases et relire le texte avec trois questions. Les amorces complètent la saisie au clavier. Le contrôle automatique porte sur la longueur minimale, les majuscules et la ponctuation finale de phrases simples. Le sens, la grammaire et l’orthographe de la rédaction sont à revoir avec un proche. Le brouillon reste en mémoire sur la page, avec téléchargement volontaire en texte brut. Le carnet et le fichier de sauvegarde gardent la progression seule.

Les 210 tests vérifient notamment les pronoms, les transformations, les aides à la rédaction et la validation des sauvegardes. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-ce2-french.py` parcourt les trente étapes, les erreurs, les indices, la reprise, la modification et le téléchargement. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle.

**CE2 · Mathématiques.** Quatre ateliers de six exercices. Le compteur permet de franchir les dizaines, centaines et milliers dans les deux sens jusqu’à 10 000. Dans les problèmes, chaque étape demande de choisir l’opération et de calculer. Le premier résultat sert au second calcul. Sur la règle dessinée, l’enfant aligne le zéro puis mesure en centimètres et millimètres. Les graduations représentent les unités de l’exercice, indépendamment de la taille de l’écran. Sur le géoplan de 25 points, l’enfant trace carrés, rectangles et triangles rectangles avec choix libre du premier sommet et du sens du tracé.

Les 215 tests couvrent notamment les valeurs intermédiaires, les unités de mesure, les translations et rotations des figures et les tracés incorrects. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-ce2-maths.py` vérifie les 24 exercices, les aides en cas d’erreur, l’annulation des tracés, la reprise et le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle.

**CE2 · Découverte du monde et anglais.** Cinq thèmes de quatre étapes. Trois vues d’une baie fictive et quatre événements du journal local permettent de distinguer la période visible sur deux dessins de la date attestée par un texte dans ce récit. Les quatre chaînes alimentaires des haies introduisent les relations entre espèces et l’effet possible de la raréfaction d’une ressource. L’enfant prépare un bulletin de trois jours en anglais, pose une question et peut réécouter un modèle. Radio Bidule propose quatre émissions à préparer à deux ou trois, en répartissant dessin, présentation et interview. L’application mémorise les étapes, sans identités ni enregistrement des voix. Les partenaires apprécient ensemble la présentation.

Les 220 tests couvrent notamment les dates, les espèces, le bulletin et la répartition des rôles. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-ce2-world.py` vérifie les vingt étapes, les erreurs, les changements de vue, les rôles, la reprise et le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Texte et langue envoyés à la synthèse contrôlés sans écoute réelle.

## Phase 15 · CM1 et CM2

S’appuyer sur les [repères par classe](PROGRAMMES.md). Garder les parcours précédents accessibles, les progrès par profil et les supports consultables en mode silencieux.

- [x] CM1 · Français. Interpréter le point de vue d’un personnage, choisir deux indices, rédiger et réviser un paragraphe.
- [x] CM1 · Mathématiques. Manipuler fractions et décimaux, calculer, mesurer et construire une figure à partir de consignes.
- [x] CM1 · Histoire, géographie et arts. Lire une source médiévale, comparer des modes de vie et replacer deux œuvres dans leur contexte.
- [x] CM1 · Sciences, citoyenneté et anglais. Décrire des mouvements, expliquer un réseau alimentaire, débattre d’une règle et interagir en anglais à partir d’une description.
- [x] CM2 · Français. Confronter deux textes, citer des indices et rédiger un avis argumenté.
- [x] CM2 · Mathématiques. Résoudre des problèmes de proportionnalité, calculer avec des fractions et des décimaux, vérifier une construction et expliquer sa méthode.
- [x] CM2 · Histoire, géographie et sciences. Relier industrie, transports et territoires. Tester une hypothèse, analyser des mesures et expliquer les limites d’une expérience.
- [x] CM2 · Citoyenneté, arts, anglais et autonomie. Vérifier une information, concevoir une exposition, présenter un projet en anglais et répondre aux questions. Préparer le passage au collège.

**CM1 · Français.** Six récits originaux avec les illustrations de l’école, du marché, de la mare, du potager, du vétérinaire et de l’hôpital. Les cinq étapes invitent à interpréter une intention ou un sentiment, justifier sa lecture par deux passages, transposer une phrase à la première personne, rédiger au moins trois phrases et les réviser. L’enfant peut consulter les indices pendant la rédaction et comparer sa version révisée au premier jet. Les deux textes restent en mémoire sur la page. Seule la version affichée est téléchargée à la demande. Le carnet et le fichier de sauvegarde conservent les étapes. L’aide automatique vérifie le nombre de phrases simples, les majuscules et la ponctuation finale. Discuter des interprétations possibles, du sens et des accords avec un proche.

Les 224 tests couvrent notamment les combinaisons de passages, les six transpositions, la forme du paragraphe et la sauvegarde. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-cm1-french.py` vérifie les trente étapes, les erreurs, les aides, la comparaison, le téléchargement, la reprise et le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle.

**CM1 · Mathématiques.** Quatre ateliers de six exercices. Sur des carrés de cent cases, l’enfant représente une fraction puis écrit sa valeur décimale, y compris au-delà de l’unité. La papeterie fait choisir l’une des quatre opérations puis calculer en euros et centimes. Les jardins reprennent les mêmes parcelles pour distinguer la longueur de la clôture en mètres et la surface à planter en mètres carrés. Sur une grille de 25 points, six programmes de construction guident le tracé sommet par sommet jusqu’à la symétrie axiale. La progression rejoint le carnet et la sauvegarde du profil.

Les 229 tests vérifient notamment les conversions en centièmes, les calculs, les mesures et la position des sommets. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-cm1-maths.py` parcourt les 24 exercices, les erreurs, les annulations, la reprise et le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle.

**CM1 · Histoire, géographie et arts.** Quatre thèmes de quatre étapes. Le lexique et la traduction du chapitre 70 du *Capitulaire de villis* permettent de distinguer consigne et pratique réelle. Deux trajets scolaires fictifs comparent contraintes de transport, temps et distance. Les reproductions de Hokusai et Winslow Homer disposent chacune de trois agrandissements et d’une notice pour comparer techniques et contextes. Dans le musée, l’enfant associe les étiquettes, distingue information et interprétation, puis classe quatre documents sur une frise. [Sources et droits](PROGRAMMES.md) consignés pour les deux images et le texte.

Les 233 tests vérifient notamment le lexique, les durées, les détails, les étiquettes, la chronologie et les sauvegardes. Lint, typage, compilation et présence des deux images dans le paquet hors connexion contrôlés. Le script `python scripts/audit-cm1-culture.py` vérifie les seize étapes, le zoom, les erreurs, la reprise et le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle.

**CM1 · Sciences, citoyenneté et anglais.** Quatre thèmes de quatre étapes. Le chariot montre des positions à intervalles réguliers sur une droite ou un arc de cercle pour décrire la trajectoire puis comparer les vitesses. Cinq flèches relient les aliments aux consommateurs du pré. Les questions distinguent concurrence, effet indirect possible et prévision certaine. Au conseil de classe, les deux partenaires reformulent deux avis, choisissent une règle et son argument puis discutent d’une difficulté. Les devinettes en anglais combinent description, questions au choix, réponses lues ou écoutées et changement de rôle. Les activités orales se pratiquent avec un proche, sans enregistrement ni évaluation automatique.

Les 238 tests vérifient notamment les trajectoires, les relations alimentaires et les descriptions. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-cm1-science.py` parcourt les seize étapes, les erreurs, les deux règles de chaque débat, les questions anglaises, la reprise et le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Langue et texte de la synthèse contrôlés sans écoute réelle.

**CM2 · Français.** Six dossiers illustrés reprennent les vignettes de la fête, de la forêt, de la musique, du rail, du port et du recyclage. Chaque dossier contient deux textes fictifs originaux. Les cinq étapes invitent à repérer un fait commun, comparer les points de vue, sélectionner deux passages, écrire un avis argumenté et réviser son texte. Les citations sont intégrées avec leurs auteurs. L’élève peut comparer le premier jet au texte révisé et télécharger le résultat. Les brouillons restent en mémoire sur la page. Seules les étapes rejoignent le carnet et les sauvegardes. Le contrôle automatique porte sur la présence d’une phrase simple par champ, la majuscule initiale et la ponctuation finale. La pertinence de l’argumentation et les accords sont à discuter avec un proche.

Les 242 tests couvrent notamment les dossiers, les citations attribuées, l’aide à la relecture et la sauvegarde. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-cm2-french.py` vérifie les trente étapes, les erreurs, le retour au champ à corriger, le premier jet, le fichier téléchargé et la reprise depuis le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle. Le sélecteur des huit classes est contrôlé à onze largeurs de 320 à 1 280 pixels dans « J’apprends » et « Mon CM2 » par `python scripts/audit-school-nav.py`.

**CM2 · Mathématiques.** Quatre ateliers de six exercices. Pour une situation de proportionnalité, l’enfant choisit le passage à l’unité ou le calcul de la moitié de la quantité de départ, complète le tableau et identifie l’explication de sa méthode. Les rubans se repartagent selon un dénominateur commun pour additionner et soustraire des fractions. Les calculs décimaux jusqu’aux millièmes commencent par une estimation. Sur le quadrillage, l’enfant repère un sommet mal placé, le déplace et choisit la propriété géométrique qui justifie la correction.

Les 247 tests contrôlent notamment l’équivalence des deux méthodes, la valeur des fractions, les millièmes et chaque position de correction. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-cm2-maths.py` vérifie les 24 exercices, les deux méthodes, les erreurs, les explications, la reprise et le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle. Contrôle du centrage des 25 points et des cibles tactiles du CE2 au CM2. Les titres restent génériques pendant le chargement statique puis affichent la leçon demandée. Le script `python scripts/audit-school-links.py` contrôle les liens directs vers la deuxième activité des quinze parcours du CP au CM2.

**CM2 · Histoire, géographie et sciences.** Quatre enquêtes de quatre étapes. À Val-des-Prés, les vues de 1830, 1870 et 1890 racontent l’installation d’une filature, l’arrivée du chemin de fer et l’évolution de l’habitat. Aujourd’hui, l’élève compare le car, le train et le vélo selon le temps, le coût et la desserte. Le village et les trajets sont fictifs. Deux expériences invitent à isoler une variable, comparer trois essais par condition et discuter des limites des résultats. Les mesures de fonte et de roulement sont simulées.

Les 251 tests couvrent notamment les durées, le budget, les variables, les mesures et la sauvegarde. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-cm2-science.py` vérifie les 16 étapes, les erreurs, les aides et la reprise depuis le carnet. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Déclenchement de la synthèse vocale contrôlé sans écoute réelle. Les liens directs sont contrôlés sur les seize parcours du CP au CM2.

**CM2 · Mon projet au collège.** Quatre séries de quatre étapes. Une rumeur d’annulation invite à comparer les auteurs, les dates et le contenu de quatre annonces fictives. Deux œuvres du Met en CC0 donnent lieu à 54 visites possibles selon le titre, l’ordre et les deux détails retenus. Les notices se téléchargent en texte. La présentation en anglais et les questions reprennent l’ordre choisi. L’élève prépare ensuite les tâches de la semaine, son cartable et ses déplacements. Les quatre choix et les étapes restent dans le profil et font partie de la sauvegarde. Aucun son du micro n’est recueilli.

Les 255 tests vérifient notamment les 54 visites, les crédits, l’ordre des phrases, le matériel et la sauvegarde. Lint, typage, compilation et paquet hors connexion contrôlés. Le script `python scripts/audit-cm2-project.py` vérifie les 16 étapes, la reprise, les deux ordres, les indices, les erreurs, le téléchargement et la langue de synthèse demandée. Captures vérifiées dans Chromium à 320 × 650 et 960 × 750, toucher simulé, clavier et souris. Les scripts `audit-school-links.py` et `audit-school-nav.py` contrôlent les liens directs des 17 parcours élémentaires et le sélecteur des huit classes à onze largeurs.

## Bilan des quinze phases

Les dix lots prioritaires de maternelle et les quinze phases sont livrés. Les 87 cases décrivent les travaux vérifiés. Les nombres d’activités restent indicatifs. L’accueil réunit 38 mondes. Le catalogue de maternelle comprend 45 activités de petite section, 46 de moyenne section et 11 de grande section. Les cinq classes élémentaires ont chacune un parcours de français, de mathématiques et de découverte, avec des projets complémentaires au cours moyen.

Le [guide des programmes](PROGRAMMES.md) précise la sélection pédagogique. Les essais dans le navigateur ne mesurent ni le confort sur une tablette physique, ni la qualité sonore des voix installées, ni les acquis d’un enfant. Les activités orales, physiques et les créations gagnent à être reprises avec un proche.

## Plan de référence

1. **Petite et moyenne section.** Compléter les lots ci-dessus, puis combler les besoins de langage, manipulation, motricité et autonomie. Viser environ 60 propositions par niveau si elles présentent des objectifs distincts.
2. **Programmes.** Cartographier les compétences et les manques avec les programmes français en vigueur par classe. Dater les sources, distinguer sensibilisation et apprentissage et vérifier les droits des ressources utilisées. S’inspirer de la progression concret, image, abstraction et de l’apprentissage par l’observation.
3. **Illustrations.** Donner à chaque activité une vignette reconnaissable et soigner les scènes BD, les gestes du piaf et les transitions. Conserver des animations courtes et respecter la réduction des mouvements.
4. **Dioramas.** Réviser les 32 mondes, enrichir décors, sons, animaux et missions. Priorité aux chaînes d’actions de la ferme, du chantier, du port, des transports, de la météo et aux modèles spatiaux et préhistoriques.
5. **Garage.** Explorer les véhicules à 360°, manipuler leurs pièces, piloter et accomplir une mission. Commencer par une pelleteuse et un camion. Vérifier les performances sur tablette.
6. **Laboratoire.** Relier prédiction, manipulation, observation et explication autour de l’eau, l’air, la lumière, les couleurs, le son, les aimants, la mécanique, l’énergie, le vivant et la Terre. Adapter les questions au niveau.
7. **Mascotte.** Décliner le piaf original en BD et en 3D articulée, avec des tenues et des gestes utiles aux consignes.
8. **Grande section.** Préparer le CP avec le langage, la préparation à la lecture et à l’écriture, les quantités, les problèmes concrets, les formes, le repérage et les sciences.
9. **Bibliothèque et langues.** Aventures à choix, documentaires, récits inventés, premières lectures, synchronisation vocale et immersion en anglais dans les dioramas.
10. **Carnet et accompagnement.** Conserver créations et découvertes, personnaliser les révisions, proposer des activités physiques et hors écran. Prévoir profils locaux, export, sauvegarde, mode hors connexion et fiches familles.
11. **Nouveaux mondes.** École, hôpital, commerces et métiers, milieux naturels, industrie et transports, puis histoire et civilisations. Choisir les scènes selon leur apport pédagogique et le coût sur tablette.
12. **Encyclopédies.** Anatomie interactive, animaux, fossiles et espèces préhistoriques, astronomie, grandes questions et liens vers les mondes.
13. **Ateliers.** Dessin, musique, construction libre en 3D, circuits, programmation par blocs, logique et mémoire.
14. **CP, CE1, CE2.** Développer lecture, écriture, langue, nombres, calcul et résolution de problèmes avec des outils manipulables. Situer les événements, explorer la matière, le vivant et l’espace.
15. **CM1, CM2.** Approfondir compréhension, rédaction, fractions, décimaux, géométrie, sciences, histoire, géographie, citoyenneté et langues. Préparer l’autonomie au collège.

## Vérification d’un lot

- Tester les consignes, le toucher, la souris, le clavier, les aides et la reprise. En maternelle, privilégier les scènes illustrées et les consignes réécoutables. Laisser le temps d’observer, sans chronomètre ni pression.
- Respecter les réglages, les données locales et les progrès existants. Éviter publicité, collecte de voix et diagnostic scolaire.
- Vérifier le catalogue et les parcours, lancer les tests, compiler avec le chemin GitHub Pages et examiner les écrans. Signaler les limites des simulations.
- Publier sur main par lots cohérents, vérifier GitHub Pages, puis poursuivre le prochain lot. Les décisions importantes et le résultat des contrôles restent consultables dans l’historique.
