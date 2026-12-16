// Each scene shows a different part of the process. The child chooses the next machine.
export const missions = {
  laiterie:{
    title:'Du lait pour le magasin',
    steps:[
      ['cuve','Où chauffe-t-on le lait de la ferme ?','Le lait a été chauffé puis refroidi. On dit qu’il est pasteurisé.'],
      ['bouteille','Que remplit-on avant de mettre un bouchon ?','La bouteille est fermée. Il faut garder le lait au froid.'],
      ['fourgon','Quel véhicule livre les bouteilles au magasin ?','Bravo ! Les bouteilles voyagent au frais dans le fourgon.']
    ]
  },
  gaule:{
    title:'Une cruche pour la maison',
    steps:[
      ['potier','Qui fabrique une cruche en argile ?','Après le séchage et la cuisson, la cruche est prête. Allons chercher de l’eau !'],
      ['aqueduc','Qui transporte l’eau au-dessus des arches ?','L’eau coule dans le canal jusqu’à la ville.'],
      ['fontaine','Où peut-on remplir la cruche dans le quartier ?','Bravo ! Tu peux rapporter l’eau à la maison.']
    ]
  },
  marche:{
    title:'Deux pommes, s’il vous plaît !',
    steps:[
      ['etal','Où sont les pommes du marchand ?','Une, deux ! Le marchand a mis deux pommes rouges dans le panier.'],
      ['balance','Qui peut peser les pommes ?','L’aiguille a tourné davantage avec deux pommes.'],
      ['caisse','Où donne-t-on la pièce pour payer ?','Merci pour les pommes ! Au revoir !']
    ]
  },
  mare:{
    title:'De l’œuf à la grenouille',
    steps:[
      ['oeufs','Dans quelles petites boules les bébés grandissent-ils ?','Deux têtards sont sortis des œufs.'],
      ['tetard','Qui nage avec sa longue queue ?','Quatre pattes ont poussé et la queue a presque disparu.'],
      ['grenouille','Qui peut sauter d’une feuille à l’autre ?','Bravo ! La grenouille peut sauter et nager.']
    ]
  },
  ecole:{
    title:'Ma matinée en classe',
    steps:[
      ['cartable','Quel sac accroche-t-on en arrivant à l’école ?','Le cartable est rangé. Allons compter avec la maîtresse !'],
      ['boulier','Où peut-on faire glisser des boules ?','Une, deux, trois ! Montre trois doigts.'],
      ['tableau','Où dessine-t-on à la craie ?','Bravo ! Un carré et un triangle forment la maison.']
    ]
  },
  hopital:{
    title:'Une visite avec Doudou',
    steps:[
      ['accueil','Où peut-on sonner en arrivant ?','Le piaf nous indique la salle avec un cœur.'],
      ['coeur','Qui fait boum boum dans la poitrine de Doudou ?','Le médecin écoute avec son stéthoscope.'],
      ['lit','Où Doudou peut-il se reposer dans sa chambre ?','Bravo ! Le lit est redescendu. Bonne sieste, Doudou !']
    ]
  },
  maison:{
    title:'Un brin de toilette',
    steps:[
      ['lavabo','Où peut-on se laver les mains ?','On ferme le robinet pour économiser l’eau.'],
      ['linge','Qui lave les chaussettes en les faisant tourner ?','Après le lavage, le tambour tourne plus vite pour essorer le linge.'],
      ['etendoir','Où accroche-t-on le linge avec des pinces ?','Bravo ! Les vêtements sèchent à l’air.']
    ]
  },
  musique:{
    title:'Le petit concert',
    steps:[
      ['tambour','Quel instrument fait boum avec deux baguettes ?','Tu peux refaire le rythme en tapant dans tes mains.'],
      ['xylophone','Qui a des lames de toutes les couleurs ?','De la grande lame à la petite, le son devient plus aigu.'],
      ['piano','Qui a des touches blanches et noires ?','Bravo ! Tu peux fredonner Au clair de la lune.']
    ]
  },
  fete:{
    title:'Un tour à la fête',
    steps:[
      ['carrousel','Où tournent les chevaux de bois ?','Les chevaux montent et descendent en tournant.'],
      ['roue','Qui nous emmène tout en haut dans une nacelle ?','De là-haut, on voit toute la fête.'],
      ['barbapapa','Qui transforme le sucre en nuage rose ?','Bravo ! Les fils de sucre se sont enroulés sur le bâton.']
    ]
  },
  secours:{
    title:'Qui vient aider ?',
    steps:[
      ['police','Qui aide les enfants à traverser la rue ?','Pour traverser, donne la main à un adulte.'],
      ['bateau','Qui peut aller chercher le ballon sur la rivière ?','Le ballon est revenu. Toi, reste loin du bord et appelle un adulte.'],
      ['echelle','Qui peut monter chercher le chat dans l’arbre ?','Bravo ! Le petit chat a retrouvé son amie.']
    ]
  },
  militaire:{
    title:'Sous la terre',
    steps:[
      ['goutte','Qui tombe du plafond de la grotte et fait ploc ?','Une goutte tombe et des ronds se forment dans l’eau.'],
      ['cristaux','Quelles pierres brillent sous la lumière ?','Les faces des cristaux renvoient la lumière.'],
      ['salamandre','Qui se cache sous un rocher avec ses taches jaunes ?','Bravo ! La salamandre aime les endroits frais et humides.']
    ]
  },
  carriere:{
    title:'Du rocher au sable',
    steps:[
      ['tombereau','Qui transporte les rochers dans sa grande benne ?','Le tombereau a vidé sa benne dans la trémie.'],
      ['concasseur','Qui écrase les cailloux entre ses mâchoires ?','Les petits morceaux avancent sur le tapis.'],
      ['crible','Qui trie les cailloux avec des grilles à trous ?','Bravo ! Le sable et les graviers sont rangés par taille.']
    ]
  },
  usine:{
    title:'Ma première voiture',
    steps:[
      ['soudeurs','Qui assemble la voiture avec de grands bras orange ?','Les robots ont soudé le toit à la voiture.'],
      ['peinture','Où la voiture grise va-t-elle changer de couleur ?','La peinture a séché. Regarde comme elle brille !'],
      ['montage','Où installe-t-on le moteur et les roues ?','Bravo ! La voiture roule sur ses quatre roues.']
    ]
  },
  recyclage:{
    title:'Le voyage des bouteilles',
    steps:[
      ['tri','Où sépare-t-on les bouteilles des papiers ?','Les bouteilles en plastique sont dans leur case.'],
      ['presse','Qui serre les bouteilles pour en faire un gros cube ?','Ce paquet de bouteilles écrasées s’appelle une balle.'],
      ['chariot','Qui soulève les balles avec deux fourches ?','Bravo ! Le camion part vers l’usine de recyclage.']
    ]
  },
  jouets:{
    title:'Un cadeau à fabriquer',
    steps:[
      ['roues','Que faut-il ajouter pour que la voiture roule ?','Les quatre roues sont en place.'],
      ['robot','Qui va peindre la petite voiture en bleu ?','Le robot a peint la voiture. Elle est bleue !'],
      ['cadeau','Où ranger la voiture pour faire une surprise ?','Bravo ! Sous le ruban se cache la petite voiture bleue.']
    ]
  },
  boulangerie:{
    title:'Du blé au pain',
    steps:[
      ['moulin','Qui transforme les grains de blé en farine ?','La farine est tombée dans le tonneau.'],
      ['petrin','Qui mélange la pâte avec un crochet ?','Après le pétrissage, la pâte a reposé et gonflé.'],
      ['four','Où la pâte devient-elle du pain doré ?','Bravo ! Le pain est cuit. Laissons-le refroidir.']
    ]
  },
  foret:{
    title:'Du tronc à la planche',
    steps:[
      ['grumier','Quel camion emporte les troncs vers la scierie ?','Le grumier transporte les troncs sur la route.'],
      ['scierie','Où découpe-t-on les troncs en planches ?','Avec ces planches, on peut fabriquer une table.'],
      ['planteur','Qui replante de petits arbres dans la forêt ?','Bravo ! Les jeunes arbres vont grandir au fil des années.']
    ]
  },
  montagne:{
    title:'En haut de la piste',
    steps:[
      ['canon','Qui souffle de la neige sur la piste ?','Quand il fait très froid, les gouttes d’eau gèlent.'],
      ['dameuse','Qui lisse la neige avec sa grande lame ?','La dameuse a effacé les bosses.'],
      ['telesiege','Qui fait monter les skieurs sur des sièges ?','Bravo ! Les skieurs ont pu redescendre sur la piste.']
    ]
  },
  mer:{
    title:'Mission sous la mer',
    steps:[
      ['navire','Quel bateau étudie la mer avec son laboratoire ?','Les bouteilles ont rapporté de l’eau des profondeurs.'],
      ['rov','Qui filme le fond avec sa caméra au bout d’un câble ?','Le robot a aussi ramassé un caillou avec sa pince.'],
      ['nautile','Quel engin jaune emmène des gens sous l’eau ?','Bravo ! Le sous-marin de recherche est remonté avec une pierre.']
    ]
  },
  aquarium:{
    title:'La chasse au trésor',
    steps:[
      ['poissons','Qui vient manger les petits grains dans l’eau ?','Les poissons avancent en remuant la queue.'],
      ['sousmarin','Qui peut plonger avec une hélice et un périscope ?','Le sous-marin a exploré le fond.'],
      ['epave','Où se cache le coffre du bateau qui a coulé ?','Bravo ! Le petit poisson t’a montré le trésor de l’épave.']
    ]
  },
  potager:{
    title:'Au-dessus et en dessous',
    steps:[
      ['abeille','Qui vole de fleur en fleur ?','L’abeille a déposé du pollen sur une autre fleur.'],
      ['ver','Qui creuse des galeries sous la terre ?','Dans les galeries du ver, l’air et l’eau peuvent passer.'],
      ['carotte','Quelle racine orange se cache sous les feuilles ?','Bravo ! Tu as récolté la carotte en tirant sur ses feuilles.']
    ]
  },
  veterinaire:{
    title:'Les petits patients',
    steps:[
      ['chien','De quel petit chien va-t-on écouter le cœur ?','Boum, boum ! Le cœur du chiot bat.'],
      ['chat','Qui saute sur la balance avec ses moustaches ?','L’aiguille a bougé sous le poids du chaton.'],
      ['lapin','Qui a de longues oreilles et une patte à soigner ?','Bravo ! Le bandage protège la patte du lapin.']
    ]
  },
  dinosaures:{
    title:'Compte sur l’île',
    steps:[
      ['ptera','Qui vole avec deux grandes ailes ?','Le ptéranodon avait deux ailes de peau tendue.'],
      ['triceratops','Quel dinosaure porte trois cornes ?','Une sur le nez et deux au-dessus des yeux. Ça fait trois !'],
      ['plesio','Qui nage avec quatre grandes nageoires ?','Bravo ! Deux devant et deux derrière, ça fait quatre nageoires.']
    ]
  },
  espace:{
    title:'Prêt au décollage',
    steps:[
      ['atelier','Qui soulève le haut de la fusée pour l’assembler ?','Les deux étages sont emboîtés.'],
      ['transporteur','Qui transporte la fusée sur ses chenilles ?','La fusée est arrivée au pas de tir.'],
      ['fusee','Qui va décoller vers l’espace ?','Bravo ! La fusée a emporté le satellite.']
    ]
  },
  orbite:{
    title:'Au-dessus de la Terre',
    steps:[
      ['station','Où les astronautes peuvent-ils habiter dans l’espace ?','La capsule a rejoint la station.'],
      ['satellite','Qui envoie un message avec sa grande antenne ?','Les ondes radio voyagent jusqu’à la Terre.'],
      ['telescope','Qui regarde les étoiles avec ses miroirs dorés ?','Bravo ! Les miroirs ont guidé la lumière jusqu’à la caméra.']
    ]
  },
  'lune-mars':{
    title:'Un jardin sur Mars',
    steps:[
      ['habitat','Sur la Lune, de quelle maison sort l’astronaute ?','Le sas permettrait de sortir en combinaison.'],
      ['rover','Sur Mars, qui roule sur les cailloux avec six roues ?','Le rover a étudié le sol de Mars.'],
      ['serre','Où pourrait-on faire pousser des tomates sur Mars ?','Bravo ! Dans la serre, les plantes auraient de l’eau et de la lumière.']
    ]
  },
  meteo:{
    title:'Les secrets du ciel',
    steps:[
      ['pluie','Qu’est-ce qui tombe en gouttes et arrose les fleurs ?','La pluie a arrosé le jardin.'],
      ['couleurs','Quand le soleil revient, quel arc coloré peut apparaître ?','La lumière traverse les gouttes et révèle les couleurs.'],
      ['neige','Quand il fait froid, que peut-on attraper en flocons ?','Bravo ! Avec la neige, on a fait un bonhomme.']
    ]
  },
  eau:{
    title:'Le voyage de l’eau',
    steps:[
      ['cycle','Où voit-on l’eau du lac monter vers un nuage ?','La pluie alimente le ruisseau.'],
      ['barrage','Qui garde de l’eau derrière un grand mur ?','Les vannes laissent passer l’eau puis se referment.'],
      ['roue','Où la rivière fait-elle tourner une grande roue ?','Bravo ! Le courant fait tourner la roue du moulin.']
    ]
  },
  energie:{
    title:'Du vent à la lumière',
    steps:[
      ['eolienne','Qui tourne avec le vent pour fabriquer de l’électricité ?','L’éolienne transforme le vent en électricité.'],
      ['ligne','Qui porte les câbles au-dessus des champs ?','Les câbles amènent l’électricité vers le village.'],
      ['maison','Où l’électricité allume-t-elle la veilleuse ?','Bravo ! Du vent jusqu’à la veilleuse, tu as suivi l’électricité.']
    ]
  },
  ville:{
    title:'En balade en ville',
    steps:[
      ['tram','Qui roule sur des rails au milieu des rues ?','Le tramway a transporté ses passagers.'],
      ['bateau','Qui peut nous emmener sur la rivière ?','Le bateau-bus repart sur l’eau.'],
      ['telepherique','Quelle cabine voyage sur un câble ?','Bravo ! Tu as voyagé sur les rails, sur l’eau et dans les airs.']
    ]
  },
  aeroport:{
    title:'Prêt à décoller',
    steps:[
      ['bagages','Qui fait monter les valises dans l’avion ?','Les valises sont dans la soute.'],
      ['pushback','Quel petit tracteur fait reculer l’avion ?','L’avion peut rouler vers la piste.'],
      ['avion','Qui décolle avec les voyageurs ?','Bravo ! L’avion a quitté la piste. Bon voyage !']
    ]
  },
  rail:{
    title:'Sur les rails',
    steps:[
      ['aiguillage','Qui aide un wagon à changer de voie ?','Le wagon a rejoint les autres.'],
      ['pn','Où les barrières se baissent-elles pour laisser passer le train ?','Le train est passé. Les voitures peuvent repartir.'],
      ['tgv','Quel train emmène les voyageurs très vite ?','Bravo ! Les voyageurs sont arrivés en gare.']
    ]
  },
  livraison:{
    title:'Le cadeau de Léo',
    steps:[
      ['robots','Qui apporte les étagères pour trouver le cadeau ?','Le cadeau de Léo est prêt.'],
      ['trieuse','Qui trie les colis sur un tapis roulant ?','Chaque colis est dans le bon chariot.'],
      ['livreur','Quel petit robot roule sur le trottoir jusqu’à Léo ?','Bravo ! Léo a reçu son cadeau.']
    ]
  },
  travaux:{
    title:'Une route toute neuve',
    steps:[
      ['finisseur','Qui étale le goudron tout chaud ?','La nouvelle couche recouvre la route.'],
      ['tandem','Qui tasse la route avec deux rouleaux ?','La chaussée est bien tassée.'],
      ['traceuse','Qui peint les lignes blanches ?','Bravo ! Les lignes montrent le chemin aux conducteurs.']
    ]
  },
  garage:{
    title:'Un pneu crevé',
    steps:[
      ['depanneuse','Qui vient chercher la voiture en panne ?','La voiture part au garage.'],
      ['pont','Qui soulève la voiture pour regarder dessous ?','Le mécanicien a pu regarder sous la voiture.'],
      ['pneus','Où le mécanicien change-t-il le pneu crevé ?','Bravo ! La roue est réparée et bien équilibrée.']
    ]
  },
  ferme: {
    title:'Du grain au blé',
    steps:[
      ['tracteur','Qui retourne la terre avec sa charrue ?','La terre est prête.'],
      ['semoir','Qui dépose les graines en ligne ?','Les graines germent.'],
      ['moissonneuse','Des mois plus tard, qui récolte le blé ?','Bravo ! Les grains sont récoltés. On pourra en faire de la farine.']
    ]
  },
  chantier:{
    title:'Construis la route',
    steps:[
      ['bulldozer','Qui pousse la terre pour dégager le chemin ?','Le chemin est dégagé.'],
      ['niveleuse','Qui étale les cailloux avec sa longue lame ?','Les cailloux sont étalés.'],
      ['rouleau','Qui tasse les cailloux avec son gros cylindre ?','Bravo ! La base de la route est solide. On pourra poser le revêtement.']
    ]
  },
  port:{
    title:'Du bateau au camion',
    steps:[
      ['portique','Qui soulève le conteneur pour le sortir du bateau ?','Le conteneur est sur le quai.'],
      ['cavalier','Qui passe au-dessus du conteneur pour le porter à la pile ?','Le conteneur est rangé.'],
      ['chariot','Qui prend le conteneur sur la pile pour charger le camion ?','Bravo ! Le camion est chargé. Il peut partir en livraison.']
    ]
  }
};

export function journey(plan){
  let index=0,phase='choose';
  return {
    get index(){return index;},
    get phase(){return phase;},
    get target(){return plan.steps[index][0];},
    get question(){return plan.steps[index][1];},
    get result(){return plan.steps[index][2];},
    choose(id){
      if(phase!=='choose'||id!==this.target)return false;
      phase='ready';
      return true;
    },
    finish(id){
      if(phase!=='ready'||id!==this.target)return;
      phase=index===plan.steps.length-1?'done':'next';
    },
    next(){
      if(phase!=='next' && phase!=='done')return;
      index=phase==='done'?0:index+1;
      phase='choose';
    }
  };
}
