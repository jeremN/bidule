export const subjects=['Le jardin du roi','Deux chemins vers l’école','Face aux vagues','Mon petit musée'];
export const latin='Uolumus quod in horto omnes herbas habeant · id est Lilium · Rosas Fenigrecum Costum Saluiam […]';
export const translation='Nous voulons qu’ils aient dans le jardin toutes les plantes suivantes, à savoir le lis, les roses, le fenugrec, le costus, la sauge […]';
export const glossary=[
  ['Uolumus','Nous voulons'],['in horto','dans le jardin'],['Lilium','le lis'],['Rosas','les roses'],['Saluiam','la sauge']
];
export const works=[
  {artist:'Katsushika Hokusai',title:'La Grande Vague de Kanagawa',date:'Vers 1830–1832',technique:'Estampe sur bois, encre et couleurs sur papier',
    context:'Au Japon, Hokusai compose une série consacrée au mont Fuji. Des planches de bois gravées permettent d’imprimer plusieurs exemplaires.',
    alt:'Une grande vague bleue se recourbe au-dessus de longues barques. Un petit sommet blanc se détache au loin.',
    credit:'The Met · JP1847 · CC0',details:[['Le mont Fuji',64,69],['La crête',38,25],['Une barque',61,87]]},
  {artist:'Winslow Homer',title:'The Gulf Stream',date:'1899, retravaillé jusqu’en 1906',technique:'Peinture à l’huile sur toile',
    context:'Après des voyages aux Bahamas, le peintre américain imagine une scène en mer. Il reprend cette toile plusieurs années après sa première version.',
    alt:'Un homme sur un bateau au mât brisé, entouré de requins. Une trombe marine se dessine à droite, au loin.',
    credit:'The Met · 06.1234 · CC0',details:[['Le marin',59,47],['Les requins',44,81],['La trombe',82,15]]}
] as const;
export const trips=[
  {name:'Ana · Une île',steps:['Marche','Bateau','Marche'],minutes:[5,15,5],note:'La famille d’Ana habite une île. Le bateau dessert le bourg trois fois par jour. Par grand vent, les traversées sont suspendues.'},
  {name:'Noé · Une ville',steps:['Marche','Tramway','Marche'],minutes:[8,10,7],note:'Noé vit dans un quartier urbain. Le tramway circule toutes les dix minutes. Une piste cyclable relie aussi son quartier à l’école.'}
];
export type Inquiry={ask:string;answers:string[];key:number;hint:string;why:string};
export const quizzes:Inquiry[][]=[
  [
    {ask:'Quels mots latins situent les plantes dans le jardin ?',answers:['Rosas','in horto','Uolumus'],key:1,hint:'Touche les mots sous le texte pour découvrir leur sens.',why:'« In horto » situe les cultures dans le jardin.'},
    {ask:'Quel couple de plantes est cité dans cet extrait ?',answers:['Le lis et les roses','La sauge et le maïs','Le blé et le riz'],key:0,hint:'Lis les premiers noms après « id est ».',why:'« Lilium » et « Rosas » ouvrent la liste de plantes.'},
    {ask:'Quelle est la fonction de ce passage ?',answers:['Raconter une promenade','Vendre un bouquet','Donner une consigne aux responsables des domaines'],key:2,hint:'Quel ton donne « Nous voulons » au texte ?',why:'Le pouvoir royal indique aux responsables des domaines ce qu’ils doivent faire cultiver.'},
    {ask:'Peut-on en conclure que tous les jardins du royaume contenaient ces plantes ?',answers:['Oui, le roi le demande.','Non, le texte indique une intention.','Oui, on connaît chaque jardin.'],key:1,hint:'Un ordre prouve-t-il que tout le monde l’a suivi ?',why:'Pour connaître les cultures réelles, on pourrait chercher des comptes de récoltes ou des restes de graines.'}
  ],[
    {ask:'Quelle contrainte oblige Ana à organiser son départ autrement que Noé ?',answers:['Une montagne à franchir','La fermeture du tramway','Les rares traversées en bateau'],key:2,hint:'Compare la fréquence des deux transports.',why:'Ana dépend de trois passages par jour. Noé dispose de plusieurs tramways par heure.'},
    {ask:'Qui passe le plus de temps en déplacement, sans compter l’attente ?',answers:['Les deux durées sont égales.','Ana','Noé'],key:0,hint:'Pour chaque trajet, additionne les trois durées.',why:'Ana met 5 + 15 + 5 minutes et Noé 8 + 10 + 7 minutes. Les deux trajets durent 25 minutes.'},
    {ask:'Que pourrait faire Noé si le tramway s’arrête ?',answers:['Prendre le bateau d’Ana','Utiliser la piste cyclable avec un adulte','Traverser à la nage'],key:1,hint:'Cherche un autre aménagement dans son quartier.',why:'La piste cyclable offre une autre possibilité pour rejoindre l’école.'},
    {ask:'Que sait-on de la distance parcourue ?',answers:['Les deux distances sont identiques.','Ana va forcément plus loin.','Il manque les distances ou les vitesses.'],key:2,hint:'Les dessins sont des schémas sans échelle.',why:'Deux trajets de même durée peuvent couvrir des distances différentes. Il faut plus de données pour les comparer.'}
  ],[
    {ask:'Quel détail relie la vague au sujet de la série de Hokusai ?',answers:['Le petit sommet blanc au loin','Un requin','La trombe marine'],key:0,hint:'Dans l’estampe, agrandis le détail du mont Fuji.',why:'Le Fuji paraît minuscule derrière la vague. La série montre la montagne depuis différents lieux.'},
    {ask:'Quels détails suggèrent un danger chez Homer ?',answers:['Un pont et une gare','Les requins et la trombe marine','Des fleurs et un jardin'],key:1,hint:'Regarde devant le bateau puis près de l’horizon à droite.',why:'Les requins entourent le bateau. Au loin, une colonne tourbillonnante relie le ciel à la mer.'},
    {ask:'Quelle technique permet de tirer plusieurs exemplaires sur papier ?',answers:['La peinture à l’huile de Winslow Homer','La sculpture du bateau','L’impression sur bois de Hokusai'],key:2,hint:'Compare les supports indiqués dans les deux notices.',why:'Le papier reçoit l’encre des planches gravées. Homer, lui, applique de la peinture sur une toile.'},
    {ask:'Quel rapprochement est soutenu par les deux images ?',answers:['Les deux montrent des humains face à une mer agitée.','Les deux montrent le même bateau.','Les artistes ont travaillé ensemble.'],key:0,hint:'Compare la taille des personnes et la place occupée par la mer.',why:'Les scènes partagent un thème. Les lieux, les dates et les techniques diffèrent.'}
  ]
];
export const labels=[
  {source:0,line:'Le texte demande de cultiver des roses.',kind:0,why:'Le mot « Rosas » figure dans la liste demandée.'},
  {source:1,line:'Ana pourrait manquer la classe un jour de grand vent.',kind:1,why:'Le bateau peut être suspendu. Le récit ne dit pas si Ana a déjà manqué la classe.'},
  {source:2,line:'La vague de Hokusai me semble immense à côté du mont Fuji.',kind:1,why:'C’est une impression que la composition peut donner. Une autre personne pourrait décrire son ressenti autrement.'},
  {source:3,line:'Homer a utilisé de la peinture à l’huile sur une toile.',kind:0,why:'Cette technique est précisée sur la notice du musée.'}
];
export const captions=['Information du document','Interprétation possible'];
export const exhibits=['Le capitulaire','Le trajet d’Ana','La Grande Vague','The Gulf Stream'];
export function timeline(order:number[]){
  const expected=[0,2,3,1];
  return order.length===4&&expected.every((v,i)=>order[i]===v);
}
