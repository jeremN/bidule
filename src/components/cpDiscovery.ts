export type Challenge={
  prompt:string;choices:string[];path:number[];hint:string;result:string;
  temperatures?:number[];adjust?:number;lang?:'en-GB'
};
export type Trail={title:string;family:string;tasks:Challenge[]};
export const landmarks=['Maison','Sapin','École','Tente','Moulin','Bateau'];
const seasons=['Printemps','Été','Automne','Hiver'];
const shapes=['Soleil','Lune','Étoile','Nuage'];
const walk=(prompt:string,path:number[],hint:string,result:string):Challenge=>({prompt,path,hint,result,choices:landmarks});
const english=(prompt:string,path:number[],hint:string,result:string):Challenge=>({prompt,path,hint,result,lang:'en-GB',choices:shapes});
export const trails:Trail[]=[
  {title:'Le chemin de l’école',family:'Dessine ton trajet avec un adulte. Place deux repères puis raconte le chemin du retour.',tasks:[
    walk('Pars de la maison. Passe par le sapin puis rejoins l’école.',[0,1,2],'Commence en haut à gauche. Suis la ligne du haut.','Le sapin se trouve entre la maison et l’école.'),
    walk('Pars de la tente. Va au moulin, puis au sapin et à l’école.',[3,4,1,2],'Après le moulin, monte d’une case.','Tu as changé de direction au moulin et au sapin.'),
    walk('Pars de la maison. Descends, va deux fois à droite puis remonte.',[0,3,4,5,2],'Passe par la tente, le moulin et le bateau.','Tu arrives à la même école par un chemin plus long.'),
    walk('Retour à la maison ! Pars de l’école. Passe par le bateau, le moulin et la tente.',[2,5,4,3,0],'Reprends le trajet précédent en sens inverse.','Le chemin du retour passe par les mêmes lieux dans l’ordre inverse.')
  ]},
  {title:'Le fil du temps',family:'Choisissez trois photos de famille. Rangez-les de la plus ancienne à la plus récente et racontez un changement.',tasks:[
    {prompt:'Range ces moments du matin au soir.',choices:['Dîner','Petit déjeuner','Déjeuner'],path:[1,2,0],hint:'Le premier repas se prend le matin.',result:'Le petit déjeuner précède le déjeuner, puis vient le dîner.'},
    {prompt:'Aujourd’hui, nous sommes mercredi. Touche hier, aujourd’hui puis demain.',choices:['Mercredi','Mardi','Jeudi'],path:[1,0,2],hint:'Quel jour vient juste avant mercredi ?',result:'Hier, mardi. Aujourd’hui, mercredi. Demain, jeudi.'},
    {prompt:'Remets les événements de la classe dans l’ordre, du plus ancien au plus récent.',choices:['12 juin · Sortie','8 juin · Première pousse','5 juin · Semis'],path:[2,1,0],hint:'Les trois dates sont en juin. Compare les numéros des jours.',result:'Le semis a précédé la première pousse de trois jours.'},
    {prompt:'Range les événements de cette école du passé au présent.',choices:['2010 · Nouvelle cour','2026 · Potager','1980 · Ouverture'],path:[2,0,1],hint:'Compare les années. 1980 vient avant 2000.',result:'La cour puis le potager ont été ajoutés après l’ouverture de cette école imaginaire.'}
  ]},
  {title:'Une année au verger',family:'Choisis un arbre près de chez toi. Dessine la même branche à deux dates et note ce qui a changé.',tasks:[
    {prompt:'En France métropolitaine, à quelle saison ce pommier ouvre-t-il ses fleurs ?',choices:seasons,path:[0],hint:'Repère les pétales roses et blancs.',result:'Au printemps, les fleurs du pommier attirent les insectes pollinisateurs.'},
    {prompt:'Observe les branches. Quand les jeunes pommes grossissent-elles parmi les feuilles vertes ?',choices:seasons,path:[1],hint:'Cherche les fruits après la floraison.',result:'En été, certaines fleurs fécondées ont donné des pommes qui grossissent.'},
    {prompt:'Quand les feuilles de cet arbre changent-elles de couleur et tombent-elles ?',choices:seasons,path:[2],hint:'Observe les feuilles orange sur le sol.',result:'En automne, ce pommier perd ses feuilles. Il reste vivant.'},
    {prompt:'Commence par les branches nues et suis le cycle des saisons sur une année.',choices:seasons,path:[3,0,1,2],hint:'Après l’hiver, les bourgeons s’ouvrent. Les fleurs précèdent les fruits.',result:'En hiver, le pommier vit au ralenti. Un nouveau cycle commence ensuite.'}
  ]},
  {title:'La température',family:'Avec un adulte, lis un thermomètre extérieur à l’ombre le matin et l’après-midi. Note les heures et les températures, puis compare.',tasks:[
    {prompt:'À quelle température s’arrête la colonne rouge ?',temperatures:[10],choices:['5 °C','10 °C','20 °C'],path:[1],hint:'Regarde le grand trait au niveau du haut de la colonne.',result:'La température se lit au sommet de la colonne rouge.'},
    {prompt:'Chaque petit trait vaut un degré. Lis la température.',temperatures:[18],choices:['16 °C','20 °C','18 °C'],path:[2],hint:'Pars de 15 et compte les petits traits vers le haut.',result:'Trois degrés au-dessus de 15 °C, cela fait 18 °C.'},
    {prompt:'À quel moment a-t-on relevé la température la plus élevée ?',temperatures:[12,23],choices:['À 8 h','À 15 h','Même température'],path:[1],hint:'Compare la hauteur des deux colonnes sur la même échelle.',result:'Ici, il faisait 12 °C à 8 h et 23 °C à 15 h. Demain, les mesures pourront être différentes.'},
    {prompt:'Le matin il fait 15 °C. La température monte de 4 degrés. Règle le thermomètre.',temperatures:[15],adjust:19,choices:[],path:[],hint:'Monte de quatre petits traits à partir de 15.',result:'15 + 4 = 19. Il fait maintenant 19 °C.'}
  ]},
  {title:'Masse et volume',family:'Avec un adulte, remplis deux pots identiques jusqu’au même trait, l’un de coton et l’autre de riz. Compare leurs masses sur une balance.',tasks:[
    {prompt:'Quel pot contient le plus grand volume de matière ?',choices:['Le coton','Le riz','Même volume'],path:[2],hint:'Les pots sont identiques. Compare les niveaux de remplissage.',result:'Les deux matières occupent le même volume dans ces pots.'},
    {prompt:'Les balances indiquent la masse du contenu seul. Quel contenu est le plus lourd ?',choices:['Le coton','Le riz','Même masse'],path:[1],hint:'Compare les nombres de grammes.',result:'À volume égal dans ces pots, le riz est plus lourd que le coton.'},
    {prompt:'Cette fois, quel contenu a la plus grande masse ?',choices:['Le coton','Le riz','Même masse'],path:[2],hint:'Lis les deux balances. Le niveau du contenu ne suffit pas.',result:'On a pesé 10 g de chaque matière. Les masses sont égales.'},
    {prompt:'Pour ces deux masses égales, quelle matière occupe le plus de place ?',choices:['Le coton','Le riz','Même volume'],path:[0],hint:'Compare les hauteurs dans ces deux pots de même forme.',result:'Ici, 10 g de coton prennent plus de place que 10 g de riz.'}
  ]},
  {title:'Listen and play',family:'À deux, choisissez une règle juste. Chacun donne une consigne puis mime celle de l’autre. Inversez les rôles et laissez à chacun le temps d’essayer.',tasks:[
    english('Touch the moon.',[1],'Moon veut dire lune.','Tu as touché la lune.'),
    english('Point to the sun, then the cloud.',[0,3],'Montre le soleil, puis le nuage.','Then indique ce qui vient ensuite.'),
    english('Touch the star twice.',[2,2],'Twice veut dire deux fois. Cherche l’étoile.','Tu as touché deux fois la même étoile.'),
    english('First touch the cloud, then the moon, then the sun.',[3,1,0],'D’abord le nuage, puis la lune, puis le soleil.','First annonce la première action. À toi de donner une consigne !')
  ]}
];
export function trailProgress(raw:string|null){return raw&&/^[1-4]$/.test(raw)?Number(raw):0;}
export function checkPick(task:Challenge,count:number,choice:number){
  return count>=0&&count<task.path.length&&task.path[count]===choice;
}
