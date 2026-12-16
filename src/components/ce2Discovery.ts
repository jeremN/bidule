import type {Picture} from './wildlife';

export const subjects=['La baie du phare','Le journal du port','La vie des haies','Weather report','Radio Bidule'];
export const years=[1970,2000,2025];
export const descriptions=[
  'Un phare sur le rocher. Une maison près des dunes. Une barque au large.',
  'Le phare, trois maisons et un ponton en bois avec une barque.',
  'Le phare, trois maisons, un ponton avec une barque et une passerelle sur les dunes.'
];
export type Question={ask:string;answers:string[];key:number;hint:string;why:string};
export const coast:Question[]=[
  {ask:'Quel bâtiment sert de repère sur les trois vues ?',answers:['La gare','Le phare','Le moulin'],key:1,hint:'Regarde le rocher à gauche.',why:'Le phare garde sa position. Il aide à comparer les vues du même lieu.'},
  {ask:'Entre 1970 et 2000, combien de maisons ont été ajoutées ?',answers:['Deux','Trois','Une'],key:0,hint:'Compte les toits rouges en laissant le phare de côté.',why:'Il y avait une maison, il y en a trois, soit deux de plus.'},
  {ask:'En 2000, comment rejoint-on la barque depuis la plage ?',answers:['Par un tunnel','Par une route','Par un ponton'],key:2,hint:'Cherche la construction en bois qui avance dans la mer.',why:'Le ponton permet de monter à bord sans marcher dans l’eau.'},
  {ask:'En 2025, quel aménagement permet de traverser les dunes sans piétiner les plantes ?',answers:['Le ponton','La passerelle','Le phare'],key:1,hint:'Observe le passage au premier plan sur le sable.',why:'Une passerelle canalise les pas. Les plantes aident à retenir le sable.'}
];
export const events=[
  {year:1962,text:'Le phare est allumé.'},
  {year:1984,text:'Deux maisons sont construites.'},
  {year:1996,text:'Le ponton est installé.'},
  {year:2018,text:'La passerelle ouvre.'}
];
export const history:Question[]=[
  {ask:'Quel événement a lieu entre 1984 et 2000 ?',answers:['L’ouverture de la passerelle','L’installation du ponton','Le premier éclairage du phare'],key:1,hint:'Cherche une date après 1984 et avant 2000.',why:'Le ponton date de 1996. Il est donc visible sur le dessin de 2000.'},
  {ask:'Combien de temps sépare le ponton de la passerelle ?',answers:['22 ans','12 ans','34 ans'],key:0,hint:'De 1996 à 2000 il y a quatre ans. Ajoute les années après 2000.',why:'De 1996 à 2018, il s’est écoulé 4 + 18 = 22 ans.'},
  {ask:'Pourquoi les deux dessins de 2000 et 2025 ne suffisent-ils pas pour dater précisément la passerelle ?',answers:['Ils montrent deux pays.','Les dunes ont disparu.','Il manque les années entre les deux vues.'],key:2,hint:'Quelle source indique précisément 2018 ?',why:'Les vues encadrent la construction dans le temps. Le journal donne l’année d’ouverture.'}
];
export const chains:{links:Picture[];place:string;fact:string;question:Question}[]=[
  {links:['grass','rabbit','fox'],place:'Au bord du pré',fact:'Le lapin mange de l’herbe. Le renard peut manger le lapin.',
    question:{ask:'Si l’herbe du pré sèche, qui perd directement cette nourriture ?',answers:['Le renard','Le lapin','La chouette'],key:1,hint:'Suis la flèche qui part de l’herbe.',why:'Le lapin peut devoir chercher de l’herbe ailleurs. Le renard peut aussi trouver moins de lapins.'}},
  {links:['leaf','caterpillar','tit'],place:'Dans les branches',fact:'Certaines chenilles mangent les feuilles. Les mésanges peuvent manger ces chenilles.',
    question:{ask:'Si les chenilles deviennent rares, qui risque de trouver moins de nourriture dans ces branches ?',answers:['La mésange','La feuille','La chenille'],key:0,hint:'Quel oiseau chasse ces chenilles ?',why:'La mésange peut aussi chercher d’autres insectes. Une chaîne ne montre qu’une partie de son menu.'}},
  {links:['seed','mouse','owl'],place:'Au pied de la haie',fact:'La souris mange des graines et la chouette peut capturer la souris.',
    question:{ask:'Quelle ressource la haie peut-elle offrir à la souris en plus des graines ?',answers:['Des vagues','Du sel marin','Un abri parmi les branches'],key:2,hint:'Où la souris pourrait-elle se cacher ?',why:'Les branches et les racines créent des cachettes près des lieux où elle se nourrit.'}},
  {links:['seed','mouse','fox'],place:'La haie et le pré',fact:'Le renard peut aussi manger des souris.',
    question:{ask:'La chouette mange aussi des souris. Que montre cet exemple ?',answers:['La chouette mange le renard.','Plusieurs prédateurs peuvent partager une proie.','La souris mange les deux prédateurs.'],key:1,hint:'Qui peut capturer la souris dans ces deux chaînes ?',why:'Les chaînes se rejoignent autour de la souris. Ensemble, elles forment une partie d’un réseau alimentaire.'}}
];
export const days=['Monday','Tuesday','Wednesday'];
export const skies=['sunny','rainy','cloudy'];
export const french=['ensoleillé','pluvieux','nuageux'];
export const degrees=[18,12,15];
export const temperatures=['eighteen','twelve','fifteen'];
export function report(day:number){
  return 'On '+days[day]+', it’s '+skies[day]+'. It’s '+temperatures[day]+' degrees.';
}
export const forecasts=[
  {ask:'What’s the weather like on Monday?',hint:'Lundi, le ciel est ensoleillé.'},
  {ask:'What’s the weather like on Tuesday?',hint:'Mardi, il pleut.'},
  {ask:'What’s the weather like on Wednesday?',hint:'Mercredi, le ciel est nuageux.'},
  {ask:'Which day is rainy?',hint:'Quel jour pleut-il ? Demande la météo de ce jour.'}
];
export const roles=['Dessin','Présentation','Interview'];
export const news=[
  ['Dessine le phare et le ponton.','Présente la baie telle qu’elle était en 2000.','Demande ce qui a changé depuis 1970.'],
  ['Trace les quatre dates du journal.','Raconte les changements du plus ancien au plus récent.','Demande combien de temps sépare les deux derniers événements.'],
  ['Dessine la souris et ses deux prédateurs.','Explique à quoi servent les flèches.','Demande où la souris peut se cacher.'],
  ['Dessine les trois jours de météo.','Présente les trois journées en anglais.','Pose la question « What’s the weather like on Tuesday? ».']
];
export function rolePlan(order:number[],step:number){
  return order.length===3&&new Set(order).size===3&&order.every(i=>Number.isInteger(i)&&i>=0&&i<3)&&news[step]
    ?order.map((id,i)=>({player:i+1,role:roles[id],task:news[step][id]})):[];
}
