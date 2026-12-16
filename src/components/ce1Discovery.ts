import type {Theme} from './english';

export const subjects=['La graine de haricot','Le glaçon oublié','Le village change','Let’s talk','La frise à deux'];
export const families=[
  'Fais germer une graine sur du coton humide. Dessine-la à trois dates. Note ce que tu vois, même si rien ne semble avoir changé.',
  'Pose un glaçon dans une coupelle. Note l’heure et dessine le glaçon, puis observe-le à nouveau dix minutes plus tard.',
  'Avec un proche, cherche une ancienne photo de ta commune. Repère un bâtiment resté en place et un changement.',
  'À deux, choisissez une question. Chacun la pose à son tour et écoute la réponse de l’autre. Vous pouvez inventer vos propres réponses.',
  'Sur une feuille, chacun propose une forme. Écoutez les deux propositions, choisissez ensemble un rythme puis dessinez la frise à tour de rôle.'
];
type Probe={ask:string;answers:string[];key:number;hint:string;why:string};
type Series={dates:string[];notes:string[];shuffle:number[];probes:Probe[]};
export const series:Series[]=[
  {dates:['2 avril','5 avril','11 avril'],shuffle:[2,0,1],
    notes:['Graine dans le coton humide.','Une racine est visible.','Une tige porte deux feuilles vertes.'],
    probes:[
      {ask:'Quelle partie est visible le 5 avril, avant les feuilles ?',answers:['Une fleur','Une racine','Une pomme'],key:1,hint:'Regarde ce qui sort de la graine vers le bas.',why:'La première racine est visible sur le deuxième dessin.'},
      {ask:'Combien de jours séparent les deux derniers dessins ?',answers:['3 jours','9 jours','6 jours'],key:2,hint:'Compte les jours du 5 au 11 avril, sans compter le jour de départ.',why:'Du 5 au 11 avril, six jours se sont écoulés.'},
      {ask:'Peut-on dire que les feuilles sont apparues exactement le 11 avril ?',answers:['Non, il manque les jours entre les deux dessins.','Oui, le dessin le prouve.','Oui, toutes les graines poussent le même jour.'],key:0,hint:'A-t-on observé le haricot le 10 avril ?',why:'Les feuilles sont visibles le 11. Elles étaient peut-être déjà là la veille.'}
    ]},
  {dates:['9 h 00','9 h 10','9 h 25'],shuffle:[1,2,0],
    notes:['Un glaçon dans la coupelle.','Un petit glaçon entouré d’eau.','De l’eau liquide dans la coupelle.'],
    probes:[
      {ask:'Quand y a-t-il à la fois de la glace et de l’eau liquide ?',answers:['À 9 h 25','À 9 h 00','À 9 h 10'],key:2,hint:'Cherche un morceau de glace au milieu d’une flaque.',why:'Sur le dessin de 9 h 10, deux états de l’eau sont visibles.'},
      {ask:'Quelle transformation observe-t-on ?',answers:['La glace fond.','L’eau gèle.','Toute l’eau s’évapore.'],key:0,hint:'Le solide devient liquide.',why:'Ce passage de l’état solide à l’état liquide s’appelle la fusion.'},
      {ask:'On met cette eau au congélateur. Que se passe-t-il après plusieurs heures ?',answers:['Elle devient du sable.','Elle se solidifie.','Elle disparaît.'],key:1,hint:'Pense à la fabrication des glaçons.',why:'Dans un congélateur assez froid, l’eau liquide devient de la glace. C’est la solidification.'}
    ]},
  {dates:['1985','2005','2025'],shuffle:[2,1,0],
    notes:['Une maison, un arbre et la rivière.','Un pont et une école en plus.','Deux nouvelles maisons et un chemin vers le pont.'],
    probes:[
      {ask:'Quel repère traverse les trois plans du village ?',answers:['La rivière','La voie ferrée','Une autoroute'],key:0,hint:'Suis le trait bleu sur chaque plan.',why:'La rivière garde le même tracé sur les trois plans.'},
      {ask:'Sur le plan de 2005, comment rejoint-on l’école ?',answers:['Par un tunnel','Par un pont','En barque'],key:1,hint:'Regarde comment le chemin franchit la rivière.',why:'Le pont relie les deux rives dès le plan de 2005.'},
      {ask:'Combien de maisons ont été ajoutées entre 2005 et 2025 ?',answers:['Une','Trois','Deux'],key:2,hint:'Compte les toits des maisons sans compter l’école.',why:'Il y avait une maison en 2005 et trois en 2025. Deux ont été ajoutées.'}
    ]}
];

type Chat={game:Theme;index:number;ask:string;replies:string[];correct:number;translation:string};
export const chats:Chat[]=[
  {game:'feelingWords',index:0,ask:'How are you?',replies:['I’m sad.','I’m happy.','I’m angry.'],correct:1,translation:'Comment vas-tu ? Le personnage est content.'},
  {game:'foodWords',index:1,ask:'What would you like?',replies:['An apple, please.','Some bread, please.','A pear, please.'],correct:2,translation:'Que voudrais-tu ? Demande une poire, s’il te plaît.'},
  {game:'clothesWords',index:4,ask:'What are you wearing?',replies:['I’m wearing boots.','I’m wearing a hat.','I’m wearing a scarf.'],correct:0,translation:'Que portes-tu ? Regarde les bottes.'},
  {game:'actionWords',index:4,ask:'What are you doing?',replies:['I’m eating.','I’m reading.','I’m swimming.'],correct:1,translation:'Que fais-tu ? Le personnage lit.'}
];
export const rules=[[0,1],[0,0,1],[0,1,2],[0,1,1,0]];
export const motifs=['Soleil','Lune','Étoile','Nuage','Fleur','Champignon','Feuille','Cerise'];
export function needed(stage:number){return new Set(rules[stage]).size;}
export function repeatStrip(stage:number,palette:number[]){
  const group=rules[stage].map(i=>palette[i]);
  return [...group,...group];
}
export function validStrip(stage:number,raw:string){
  return !!rules[stage]&&/^[0-7]+$/.test(raw)&&raw.length===needed(stage)&&new Set(raw).size===raw.length;
}
export function discoveryStep(raw:string|null){return raw&&/^[1-4]$/.test(raw)?Number(raw):0;}
