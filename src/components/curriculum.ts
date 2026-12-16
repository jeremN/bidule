import type { Game } from './progress';

export const sources = [
  'https://eduscol.education.fr/83/j-enseigne-au-cycle-1',
  'https://eduscol.education.fr/4347/enseigner-au-cycle-2',
  'https://eduscol.education.fr/4356/enseigner-au-cycle-3'
];

type Topic = {
  title:string;
  goal:string;
  idea:string;
  games:Game[];
  practice:boolean;
};

function topic(title:string,goal:string,idea:string,games:Game[]=[],practice=false):Topic{
  return {title,goal,idea,games,practice};
}

type Grade = {name:string;cycle:1|2|3;topics:Topic[]};
export const grades:Record<string,Grade>={
  PS:{name:'Petite section',cycle:1,topics:[
    topic('Langage oral et écrit','Nommer, décrire et raconter un moment vécu.','Après le goûter, demandez « Qu’as-tu mangé ? » Reprenez sa réponse dans une phrase complète.',['describe','remember','objects'],true),
    topic('Premiers outils mathématiques','Préparer une petite quantité et comparer deux collections.','Alignez trois chaussettes, puis écartez-les. Y en a-t-il toujours autant ? Dessinez un point pour chacune.',['basket','compare','snack'],true),
    topic('Activité physique','Imiter un geste et s’arrêter à un signal.','Assis face à face, frappez deux fois dans les mains. Quand vous ouvrez les bras, faites silence. Inversez les rôles.',['pulse']),
    topic('Activités artistiques','Explorer les traces et les sons.','Dessinez une pluie fine puis une grosse averse. Faites entendre la différence en tapotant la table.',['guided','echo'],true),
    topic('Temps et espace','Situer un objet et retrouver un moment de la journée.','Cachez une peluche sous une chaise. Où était-elle ? Rejouez la scène après le repas.',['moments','position','copyMat'],true),
    topic('Vivant, matière et objets','Observer un objet et prévoir ce qui va flotter.','Avec un adulte, posez une cuillère et un gobelet vide dans un fond d’eau. Devinez puis observez.',['living','water'],true),
    topic('Éveil aux langues','Prêter attention à une autre sonorité.','Choisissez un animal. Dites son nom dans une langue de la famille puis écoutez son nom en anglais.',['farmWords'])
  ]},
  MS:{name:'Moyenne section',cycle:1,topics:[
    topic('Langage oral et écrit','Donner une consigne précise et entendre les syllabes.','Demandez à votre enfant de vous guider pour placer un jouet. Inversez les rôles et reformulez ensemble.',['guide','beats','phrase'],true),
    topic('Premiers outils mathématiques','Décomposer une collection et comparer des masses.','Partagez quatre fruits entre deux assiettes de plusieurs façons. Dessinez chaque partage et recomptez le total.',['split','share','balance'],true),
    topic('Activité physique','Enchaîner des déplacements entre des repères.','Dans un espace dégagé, marchez ensemble vers deux repères. Au retour, laissez votre enfant guider.',['roomWalk'],true),
    topic('Activités artistiques','Écouter et inventer un motif sonore.','Fredonnez trois notes. Laissez votre enfant inventer une réponse plus grave ou plus aiguë.',['melody']),
    topic('Temps et espace','Ordonner des événements et décrire un parcours.','Dessinez trois moments de la journée sur des feuilles séparées. Mélangez-les puis racontez la journée.',['week','nest'],true),
    topic('Vivant, matière et objets','Observer les changements du vivant et de la matière.','Mettez une graine à germer avec un adulte. Faites un dessin dès que quelque chose change.',['beans','changes','butterfly'],true),
    topic('Éveil aux langues','Associer une action à un mot entendu en anglais.','Mimez une action du jeu à tour de rôle. Les mots d’une autre langue de la famille sont aussi les bienvenus.',['actionWords','petCount'])
  ]},
  GS:{name:'Grande section',cycle:1,topics:[
    topic('Langage oral et écrit','Repérer des sons, relier les écritures et commencer à encoder un mot.','Prononcez « vélo » lentement. Cherchez une lettre pour le premier son puis écrivez le mot ensemble.',['soundHunt','joinParts','retell','scripts','movable','cursive'],true),
    topic('Premiers outils mathématiques','Chercher une partie cachée et représenter un ajout ou un retrait dans une collection allant jusqu’à dix.','Comptez sept cubes. Cachez-en quelques-uns. Dessinez ceux qui restent et cherchez combien manquent.',['burrow','busStop'],true),
    topic('Activité physique','Adapter un trajet à une consigne qui change.','Dans un espace dégagé, marchez de repère en repère. Au signal, revenez tranquillement au départ.',['parkMap','roomWalk']),
    topic('Activités artistiques','Créer un motif et expliquer ses choix.','Découpez ensemble quatre carrés de papier. Coloriez la moitié de chaque carré le long de la diagonale. Tournez-les pour inventer un vitrail puis faites-le reproduire.',['stainedGlass','tell','melody']),
    topic('Temps et espace','Passer du trajet vécu à sa représentation.','Parcourez la pièce, dessinez le chemin vu du dessus et donnez le plan à un proche.',['parkMap','stainedGlass'],true),
    topic('Vivant, matière et objets','Décrire comment un objet fonctionne et garder une trace des essais.','Sur un carton légèrement incliné, comparez un rouleau en carton couché puis debout. Dessinez les deux essais. Le matériau peut changer le résultat.',['rolling'],true),
    topic('Éveil aux langues','Jouer avec les sonorités de plusieurs langues.','Faites écouter une comptine dans une langue de la famille. Repérez un son qui revient, puis mimez en anglais « walk » et « stop » avec un proche.',['actionWords','rhymes'])
  ]},
  CP:{name:'Cours préparatoire',cycle:2,topics:[
    topic('Français','Relier lettres et sons, lire une phrase et écrire un mot.','Avec les lettres étudiées en classe, composez une syllabe puis un mot. Lisez-le et cachez-le pour le réécrire.',['initial','cases']),
    topic('Mathématiques','Grouper par dizaines et calculer jusqu’à 100.','Faites deux paquets de dix crayons et ajoutez trois crayons. Dessinez les paquets puis écrivez 23.',['wagon']),
    topic('Histoire et géographie','Situer des événements et se repérer autour de l’école.','Dessinez le chemin de l’école. Placez deux repères et racontez dans quel ordre vous les rencontrez.',['week','nest']),
    topic('Sciences et technologie','Distinguer masse et volume et observer le vivant proche.','Remplissez deux pots identiques de coton et de riz. Lequel est le plus lourd ? Vérifiez sur une balance.',['balance']),
    topic('Anglais','Comprendre et exécuter une consigne familière.','Dites « Touch something blue ». Cherchez ensemble un objet bleu puis changez de couleur.',['rainbow','actionWords'])
  ]},
  CE1:{name:'Cours élémentaire 1',cycle:2,topics:[
    topic('Français','Lire à voix haute, comprendre et rédiger quelques phrases.','Après une page, cachez le texte. Écrivez qui agit et ce qui arrive. Relisez pour vérifier.'),
    topic('Mathématiques','Composer des nombres jusqu’à 1 000 et découvrir les fractions.','Pliez une bande en quatre parts égales. Coloriez-en trois puis écrivez 3/4. Comparez avec une demi-bande.',['share']),
    topic('Questionner le monde','Repérer des changements d’état et les situer dans le temps.','Dessinez un glaçon au départ, puis dix minutes après. Où est passée la glace ?',['changes']),
    topic('Anglais','Échanger quelques mots sur la vie quotidienne.','Demandez « How are you? » Répondez en mimant une émotion puis échangez vos rôles.',['feelingWords'])
  ]},
  CE2:{name:'Cours élémentaire 2',cycle:2,topics:[
    topic('Français','Comprendre les liens entre les phrases et revoir les accords.','Remplacez « le chat » par « les chats » dans un court texte. Justifiez les autres changements.'),
    topic('Mathématiques','Explorer les nombres jusqu’à 10 000 et résoudre un problème en plusieurs étapes.','Trois caisses contiennent chacune 24 pommes. On en vend 17. Dessinez les caisses puis écrivez les calculs.'),
    topic('Questionner le monde','Relier les êtres vivants à leur milieu et comparer des paysages.','Observez deux lieux proches. Dessinez les plantes et cherchez quels animaux pourraient y trouver de la nourriture.',['habitats','foodChain']),
    topic('Anglais','Décrire le temps et demander une information.','Tenez un bulletin météo oral pendant trois jours. Demandez « Is it sunny today? » puis comparez les journées.',['weather'])
  ]},
  CM1:{name:'Cours moyen 1',cycle:3,topics:[
    topic('Français','Interpréter un récit et justifier une réponse avec le texte.','Choisissez un personnage. Quel sentiment cache-t-il ? Trouvez deux indices et écrivez une explication.'),
    topic('Mathématiques','Relier fractions et décimaux, mesurer et construire des figures.','Tracez un segment de dix centimètres. Marquez sept dixièmes, puis écrivez la fraction et le nombre décimal correspondant.'),
    topic('Histoire et géographie','Étudier la vie au Moyen Âge et comparer des modes de vie dans le monde.','À partir de deux documents datés sur les repas, distinguez ce que vous voyez de ce que vous supposez.'),
    topic('Sciences et technologie','Décrire des mouvements et des relations dans un écosystème.','Dessinez un réseau alimentaire du jardin. Que pourrait-il se passer si les chenilles se raréfiaient ?',['foodChain']),
    topic('Anglais','Comprendre une courte description et interagir.','Décrivez un objet en anglais sans le nommer. L’autre pose une question puis essaie de le trouver.')
  ]},
  CM2:{name:'Cours moyen 2',cycle:3,topics:[
    topic('Français','Comparer deux textes et rédiger un avis argumenté.','Lisez deux récits du même événement. Notez un accord, une différence et la preuve de chacun.'),
    topic('Mathématiques','Résoudre un problème de proportionnalité et expliquer sa méthode.','Une recette pour quatre demande 250 g de farine. Faites un tableau pour deux puis six personnes. Comparez deux méthodes.'),
    topic('Histoire et géographie','Relier industrialisation, transports et transformations des territoires.','Comparez deux cartes datées de votre ville. Où une ligne de transport a-t-elle changé les déplacements ?'),
    topic('Sciences et technologie','Tester une hypothèse et interpréter des mesures.','Comparez la fonte de deux glaçons identiques dans des lieux différents. Notez les durées et discutez des limites du test.',['changes']),
    topic('Anglais','Présenter un projet et répondre à une question.','Préparez une visite guidée de la maison en anglais. Décrivez deux pièces et répondez à une question du visiteur.')
  ]}
};
