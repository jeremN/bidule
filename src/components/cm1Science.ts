import type {Picture} from './wildlife';

export const subjects=['Sur la piste','Le réseau du pré','Le conseil de classe','Guess the animal'];
type Quiz={ask:string;answers:string[];key:number;hint:string;why:string};
type Track=Quiz&{dots:[number,number][];description:string};
export const tracks:Track[]=[
  {dots:[[30,78],[95,78],[160,78],[225,78],[290,78]],description:'Les cinq positions sont alignées et régulièrement espacées.',
    ask:'Quelle est la trajectoire du chariot par rapport au sol ?',answers:['Un cercle','Une ligne droite','Une ligne brisée'],key:1,hint:'Suis le chemin entre le départ et l’arrivée.',why:'Les cinq positions sont alignées sur une piste droite. La trajectoire est rectiligne.'},
  {dots:[[80,98],[103,41],[160,18],[217,41],[240,98]],description:'Les positions suivent un demi-cercle autour du point central.',
    ask:'Quelle forme la trajectoire suit-elle ?',answers:['Un arc de cercle','Une ligne droite','Un zigzag'],key:0,hint:'Observe le centre de la piste et les rayons en pointillé.',why:'La distance au centre reste la même. La trajectoire suit un arc de cercle.'},
  {dots:[[30,78],[56,78],[108,78],[186,78],[290,78]],description:'Le chariot parcourt une, deux, trois puis quatre dalles par seconde.',
    ask:'Comment évolue la vitesse du chariot ?',answers:['Elle reste constante.','Elle diminue.','Elle augmente.'],key:2,hint:'Compare la distance parcourue pendant chaque seconde.',why:'Pour une même durée, la distance augmente. Le chariot accélère.'},
  {dots:[[30,78],[134,78],[212,78],[264,78],[290,78]],description:'Le chariot parcourt quatre, trois, deux puis une dalle par seconde.',
    ask:'Pendant quelle seconde le chariot parcourt-il la plus grande distance ?',answers:['De 3 à 4 secondes','De 0 à 1 seconde','De 2 à 3 secondes'],key:1,hint:'Compare les écarts entre deux marques successives.',why:'Le premier écart couvre quatre dalles. Les suivants en couvrent trois, deux puis une. Le chariot ralentit.'}
];

export const species:Picture[]=['grass','seed','rabbit','mouse','fox','owl'];
export const links=[[0,2],[1,3],[2,4],[3,4],[3,5]];
export const web: (Quiz&{first:number;end:number;note:string})[]=[
  {first:0,end:2,note:'Dans ce pré, le lapin broute l’herbe et la souris mange des graines.',
    ask:'Que représentent l’herbe et les graines dans ce dessin ?',answers:['Des aliments d’origine végétale','Des prédateurs','Des abris'],key:0,hint:'Observe le départ des deux flèches.',why:'Les végétaux produisent de la matière dont se nourrissent ces animaux.'},
  {first:2,end:4,note:'Un renard capture parfois un lapin et parfois une souris.',
    ask:'Si les lapins deviennent rares, que pourrait faire le renard ?',answers:['Cesser de manger','Chasser davantage de souris','Faire pousser des graines'],key:1,hint:'Cherche une autre flèche qui mène au renard.',why:'Le renard dispose de plusieurs proies possibles. Le dessin ne permet pas de prévoir son comportement avec certitude.'},
  {first:4,end:5,note:'La chouette capture aussi des souris dans le pré.',
    ask:'Quels animaux pourraient se retrouver en concurrence pour les souris ?',answers:['La souris et le lapin','Le renard et le lapin','La chouette et le renard'],key:2,hint:'Repère les deux flèches qui partent de la souris.',why:'Les deux prédateurs partagent une ressource. Si elle devient rare, la concurrence peut augmenter.'},
  {first:5,end:5,note:'Cette année, les plantes du pré produisent beaucoup moins de graines.',
    ask:'Quelle conséquence indirecte est possible pour la chouette ?',answers:['Elle pourrait trouver moins de souris.','Elle va forcément disparaître.','Elle se mettra à manger de l’herbe.'],key:0,hint:'Suis les flèches depuis la graine en passant par la souris.',why:'Moins de graines peut limiter les ressources des souris. La chouette peut alors trouver moins de proies. Il faudrait observer le pré pour le vérifier.'}
];
export function edgeIndex(a:number,b:number){return links.findIndex(([from,to])=>a===from&&b===to);}

export const debates=[
  {topic:'Le ballon dans la cour',voices:['Je voudrais une partie assez longue pour finir le match.','J’aimerais jouer même quand je ne connais pas les équipes.'],
    rules:['Changer les équipes toutes les dix minutes.','Prévoir une zone de match et une zone de jeu libre.'],
    reasons:['Un changement régulier permet à de nouveaux joueurs de participer.','Deux espaces permettent de choisir son jeu.'],
    limits:['Comment terminer un match avant le changement ?','Comment garder assez de place pour les autres jeux ?']},
  {topic:'La parole en classe',voices:['J’ai besoin de temps pour préparer ma réponse.','Si j’attends longtemps, j’oublie mon idée.'],
    rules:['Prévoir une minute de réflexion avant les réponses.','Donner un papier à chacun pour noter ses idées avant le tour de parole.'],
    reasons:['Un temps calme aide à préparer sa réponse.','Une note permet de conserver son idée pendant l’attente.'],
    limits:['Comment garder une idée en mémoire pendant la minute ?','Que proposer aux élèves qui écrivent lentement ?']},
  {topic:'Les livres très demandés',voices:['Je lis lentement et je voudrais finir le roman.','J’attends ce livre depuis plusieurs semaines.'],
    rules:['Limiter chaque emprunt à une semaine.','Créer une liste d’attente et permettre de prolonger si personne ne réserve.'],
    reasons:['Une durée courte accélère le passage du livre au lecteur suivant.','La réservation indique au lecteur si une prolongation est possible.'],
    limits:['Comment aider ceux qui lisent lentement ?','Comment savoir facilement quand son tour arrive ?']},
  {topic:'La musique à l’atelier',voices:['J’aime dessiner en écoutant de la musique.','Pour me concentrer, j’ai besoin de calme.'],
    rules:['Alterner des moments de musique et de silence.','Réserver une salle calme et une salle avec musique.'],
    reasons:['Chaque ambiance dispose de son propre créneau.','Chacun peut choisir son ambiance au même moment.'],
    limits:['Comment annoncer les changements d’ambiance ?','Comment faire si une seule salle est disponible ?']}
];
export const animals=['a rabbit','an owl','a duck','a fox'];
export const portraits:Picture[]=['rabbit','owl','duck','fox'];
export const questions=['Does it have feathers?','Does it have long ears?','Can it swim with webbed feet?'];
export const properties=[[false,true,false],[true,false,false],[true,false,true],[false,false,false]];
export const riddles=[
  {id:1,clue:'I am a bird. I often hunt at night.',hint:'Je suis un oiseau qui chasse souvent la nuit.'},
  {id:3,clue:'I have fur and a bushy tail.',hint:'J’ai de la fourrure et une queue touffue.'},
  {id:0,clue:'I have fur. I hop and eat grass.',hint:'J’ai de la fourrure. Je bondis et je mange de l’herbe.'},
  {id:2,clue:'I am a bird. I like ponds.',hint:'Je suis un oiseau qui aime les mares.'}
];
export function reply(id:number,q:number){
  const yes=properties[id][q];
  return q===2?(yes?'Yes, it can.':'No, it can’t.'):(yes?'Yes, it does.':'No, it doesn’t.');
}
