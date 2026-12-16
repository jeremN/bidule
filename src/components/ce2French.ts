import type {Question} from './questions';

export const stages=['Qui est-ce ?','Je justifie','Je transforme','Je rédige','Je révise'];
export type Story={
  title:string;art:Question['id'];lines:string[];at:number;pronoun:string;people:string[];key:number;why:string;
  find:string;proof:number;reason:string;single:string;plural:[string,string][];rule:string;
  prompt:string;starters:string[];check:string
};
export const stories:Story[]=[
  {title:'Un dragon sur le mur',art:'shadow',lines:[
    'Dans la chambre, Nino allume sa lampe pour lire.',
    'Sa sœur Inès découpe une silhouette dans du carton et se glisse derrière le fauteuil.',
    'Elle la place entre la lampe et le mur.',
    'Une tête de dragon apparaît juste au-dessus du livre de Nino.',
    'Un petit rire monte de derrière le fauteuil.',
    'Nino sourit et découpe à son tour une couronne.'],
    at:2,pronoun:'Elle',people:['La lampe','Inès','La tête de dragon'],key:1,why:'Inès a découpé la silhouette. C’est elle qui la place devant la lampe.',
    find:'Quelle phrase indique que l’animal est une ombre créée avec la lumière ?',proof:2,
    reason:'Le carton placé sur le trajet de la lumière projette son ombre sur le mur.',
    single:'La grande ombre danse.',plural:[['Les','La'],['grandes','grande'],['ombres','ombre'],['dansent.','danse.']],
    rule:'« Les » entraîne le pluriel de « grandes ombres ». Le verbe « dansent » se termine par « ent ».',
    prompt:'Raconte comment Nino utilise la couronne et comment Inès réagit.',starters:['Nino','Inès','Soudain','Le dragon'],check:'Comprend-on qui porte la couronne ?'},
  {title:'La boîte à graines',art:'plant',lines:[
    'Pour la fête de l’école, les élèves préparent des sachets de graines.',
    'Sami confie à Zoé la boîte verte et garde le panier bleu.',
    '« Je vais chercher les étiquettes », annonce Zoé.',
    'En revenant, elle découvre une file de petites graines jusqu’au bureau.',
    'Sous la boîte verte, un coin du carton est déchiré.',
    'Sami apporte un rouleau de ruban adhésif.'],
    at:2,pronoun:'Je',people:['Sami','Les élèves','Zoé'],key:2,why:'Après les paroles entre guillemets, « annonce Zoé » précise qui dit « Je ».',
    find:'Quelle phrase explique comment les graines ont pu tomber de la boîte ?',proof:4,reason:'Le coin déchiré laisse une ouverture par laquelle les graines peuvent passer.',
    single:'Le petit sachet reste ouvert.',plural:[['Les','Le'],['petits','petit'],['sachets','sachet'],['restent','reste'],['ouverts.','ouvert.']],
    rule:'Les deux adjectifs « petits » et « ouverts » se rapportent aux sachets. Le verbe « restent » prend « ent ».',
    prompt:'Écris la réparation de la boîte puis le moyen de vérifier qu’elle tient.',starters:['Zoé','Sami','Ensuite','La boîte'],check:'As-tu expliqué comment tester la réparation ?'},
  {title:'La piste du pollen',art:'bee',lines:[
    'Au jardin, Lila et Nour observent une abeille sur un coquelicot.',
    'Elles la suivent des yeux jusqu’à un autre coquelicot.',
    'Avec la loupe, leur grand-père leur montre une photo prise de très près.',
    'De minuscules grains jaunes restent accrochés aux poils de l’abeille.',
    'Lila dessine une flèche entre les fleurs dans son carnet.',
    'Nour ajoute quelques points jaunes sur la flèche.'],
    at:1,pronoun:'la',people:['L’abeille','Lila et Nour','La loupe'],key:0,why:'Qui est suivi des yeux par les deux enfants ? L’abeille. « la » remplace ici un nom placé avant.',
    find:'Quelle phrase montre comment du pollen peut voyager sur un insecte ?',proof:3,reason:'Les grains de pollen accrochés aux poils peuvent passer d’une fleur à une autre.',
    single:'Une abeille rayée transporte du pollen.',plural:[['Des','Une'],['abeilles','abeille'],['rayées','rayée'],['transportent','transporte'],['du pollen.','du pollens.']],
    rule:'Le sujet « Des abeilles rayées » passe au pluriel avec son verbe. On garde « du pollen » pour cette même matière.',
    prompt:'Explique la flèche à un camarade puis précise ce que représentent les points.',starters:['La flèche','Les points','Le pollen','Il'],check:'Ton lecteur peut-il comprendre le dessin sans le voir ?'},
  {title:'Le message du quai',art:'boat',lines:[
    'À la sortie du port, le brouillard cache les bateaux.',
    'Lina reste sur le quai avec ses deux cousins, Paul et Milo.',
    'Les garçons ont emporté leurs jumelles.',
    'Ils scrutent la mer en silence.',
    'Trois notes de trompette résonnent au loin, le signal que leur tante joue à chaque retour.',
    'Lina agite son écharpe alors que la voile est encore invisible.'],
    at:3,pronoun:'Ils',people:['Les bateaux','Paul et Milo','Lina et sa tante'],key:1,why:'« Ils » désigne les garçons qui regardent la mer avec leurs jumelles.',
    find:'Quelle phrase permet de comprendre pourquoi Lina salue sa tante sans la voir ?',proof:4,reason:'Lina reconnaît les trois notes habituelles de sa tante avant de voir la voile.',
    single:'La voile blanche apparaît.',plural:[['Les','La'],['voiles','voile'],['blanches','blanche'],['apparaissent.','apparaît.']],
    rule:'« Voiles » et « blanches » prennent un « s ». Avec « elles », « apparaît » devient « apparaissent ».',
    prompt:'Raconte l’arrivée au port du point de vue de la tante. Utilise « je ».',starters:['Je','J’aperçois','Enfin','Sur le quai'],check:'Dans tes deux phrases, est-ce bien la tante qui raconte ?'},
  {title:'Le refrain mystérieux',art:'song',lines:[
    'Le piaf répète une chanson dans le préau vide.',
    'Deux élèves, Iris et Maïa, préparent la scène derrière un grand rideau.',
    'Au dernier mot du refrain, deux voix plus aiguës lui répondent.',
    '« Nous connaissons aussi la suite ! » crient les filles en écartant le tissu.',
    'Le piaf regarde les trois micros sur la table.',
    'Il en tend un à chaque chanteuse et garde le dernier.'],
    at:3,pronoun:'Nous',people:['Iris et Maïa','Le piaf et Iris','Les trois artistes'],key:0,why:'Les filles parlent ensemble. Ici, « Nous » désigne les deux élèves derrière le rideau.',
    find:'Quelle phrase permet de savoir que chaque artiste aura son propre micro ?',proof:5,reason:'Deux micros vont aux chanteuses. Le dernier reste au piaf.',
    single:'La chanteuse timide prend le micro.',plural:[['Les','La'],['chanteuses','chanteuse'],['timides','timide'],['prennent','prend'],['le micro.','le micros.']],
    rule:'Le sujet devient « Les chanteuses timides ». On écrit « elles prennent ». Garde le complément « le micro ».',
    prompt:'Imagine le début du concert puis la réaction du public.',starters:['Les chanteuses','Le piaf','Les spectateurs','Puis'],check:'Le lecteur sait-il qui chante et qui écoute ?'},
  {title:'Après l’averse',art:'rainbow',lines:[
    'Sur la colline, le piaf range son carnet à l’abri de la pluie.',
    'Les jumelles Ana et Lou arrivent avec leur père.',
    'Le soleil éclaire à nouveau le pré, mais la pluie tombe encore au loin.',
    'Le piaf montre un arc coloré aux deux sœurs et propose de le dessiner.',
    'Elles ouvrent aussitôt leurs boîtes de crayons.',
    'Ana choisit le rouge pour le bord extérieur et Lou commence par le violet à l’intérieur.'],
    at:4,pronoun:'Elles',people:['Les boîtes','Ana et son père','Ana et Lou'],key:2,why:'« Elles » reprend « les deux sœurs ». Ce sont Ana et Lou qui ouvrent leurs boîtes.',
    find:'Quelle phrase réunit les deux conditions météo qui permettent de voir cet arc ?',proof:2,reason:'Le soleil est revenu et des gouttes de pluie sont encore présentes au loin.',
    single:'Le dessin coloré sèche.',plural:[['Les','Le'],['dessins','dessin'],['colorés','coloré'],['sèchent.','sèche.']],
    rule:'« Les dessins colorés » est au masculin pluriel. Avec « ils », le verbe « sèchent » prend « ent ».',
    prompt:'Décris le dessin terminé puis imagine où les deux sœurs vont l’exposer.',starters:['Le dessin','Les sœurs','Elles','Enfin'],check:'Lorsque tu utilises un pronom, sait-on de qui tu parles ?'}
];

export function writingHint(raw:string){
  const sentences=raw.normalize('NFC').trim().match(/[^.!?…]+[.!?…]*/gu)?.map(s=>s.trim()).filter(Boolean)??[];
  for(const sentence of sentences){
    if(!/^\p{Lu}/u.test(sentence))return 'Commence chaque phrase par une majuscule.';
    if(!/[.!?…]$/u.test(sentence))return 'Ajoute un point à la fin de chaque phrase.';
    if((sentence.match(/\p{L}+/gu)||[]).length<2)return 'Développe ton idée avec plusieurs mots.';
  }
  return sentences.length<2?'Écris au moins deux phrases.':'';
}
export const reviewItems=(s:Story)=>[s.check,'Ai-je vérifié les accords des noms et des adjectifs ?','Chaque verbe est-il accordé avec son sujet ?'];
