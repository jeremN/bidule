export const fossils=[
  {id:'triceratops',name:'Le tricératops',genus:'Triceratops',age:67,period:'Crétacé',size:9,
    clue:'Un crâne avec trois cornes',seen:'Deux longues cornes au-dessus des yeux, une petite sur le nez et une collerette en os.',
    imagined:'Le vert de sa peau est un choix de dessin. Les os ne donnent pas cette couleur.',
    hint:'Regarde au-dessus des yeux. Qui porte deux grandes cornes ?',
    life:'Il marchait sur quatre pattes en Amérique du Nord. Son bec et ses dents lui permettaient de manger des plantes.'},
  {id:'stegosaure',name:'Le stégosaure',genus:'Stegosaurus',age:150,period:'Jurassique',size:7,
    clue:'Une plaque en os',seen:'Les fossiles montrent de grandes plaques dressées sur le dos et des pointes au bout de la queue.',
    imagined:'Ici, les plaques sont orange. On ignore leur couleur exacte et leur rôle est encore discuté.',
    hint:'Cherche les grandes plaques qui dépassent du dos.',
    life:'Il mangeait des plantes. Ses plaques étaient prises dans la peau. On en a découvert de tailles et de formes différentes.'},
  {id:'trex',name:'Le T. rex',genus:'Tyrannosaurus rex',age:67,period:'Crétacé',size:12,
    clue:'Une grande dent',seen:'Les mâchoires du tyrannosaure portaient de grosses dents aux bords dentelés.',
    imagined:'Le dessin lui donne des rayures brunes. Une dent ne révèle pas les motifs de sa peau.',
    hint:'Cherche le grand dinosaure aux grosses dents et aux tout petits bras.',
    life:'Il se déplaçait sur ses deux pattes arrière. On a retrouvé sur des os des marques laissées par ses dents.'},
  {id:'diplodocus',name:'Le diplodocus',genus:'Diplodocus',age:150,period:'Jurassique',size:25,
    clue:'Des os du cou',seen:'Les os du cou, les vertèbres, étaient très allongés. Mis bout à bout, ils formaient un très long cou.',
    imagined:'Sur le dessin, il lève la tête vers des feuilles. La position exacte de son cou changeait quand il bougeait.',
    hint:'Qui peut atteindre les feuilles loin de ses pattes grâce à son long cou ?',
    life:'Il mangeait des plantes. Les vertèbres de son cou contenaient des espaces remplis d’air qui les rendaient plus légères.'},
  {id:'arch',name:'L’archéoptéryx',genus:'Archaeopteryx',age:150,period:'Jurassique',size:.5,
    clue:'Une empreinte de plume',seen:'On voit les traces de plumes autour des os des ailes et de la queue dans la roche.',
    imagined:'Le dessin lui donne un plumage orangé. On ne connaît pas toutes les couleurs de son corps.',
    hint:'Cherche les ailes couvertes de plumes.',
    life:'Ce proche parent des oiseaux avait aussi des dents et une longue queue osseuse. Des fossiles très fins ont été trouvés en Allemagne.'},
  {id:'ich',name:'L’ichtyosaure',genus:'Ichthyosaurus',age:195,period:'Jurassique',size:2,
    clue:'Les os d’une nageoire',seen:'De nombreux petits os côte à côte formaient une nageoire qui l’aidait à se diriger dans la mer.',
    imagined:'Le bleu de son dos est une proposition de l’illustrateur. Les petits os ne donnent pas cette couleur.',
    hint:'Qui nage sous l’eau avec des nageoires ?',
    life:'C’était un reptile marin. Il respirait de l’air et devait remonter à la surface. Les ichtyosaures appartiennent à un autre groupe que les dinosaures.'}
] as const;
export type Fossil=typeof fossils[number];
export function lengthText(a:Fossil){
  return a.size<1?a.size*100+' centimètres':a.size+' mètres';
}
function inSentence(animal:Fossil){
  return animal.name[0].toLowerCase()+animal.name.slice(1);
}
export function contrast(a:Fossil,b:Fossil){
  const [big,small]=a.size>b.size?[a,b]:[b,a];
  const [old,recent]=a.age>b.age?[a,b]:[b,a];
  const time=old.age===recent.age?'Ils vivaient à peu près à la même époque.':
    old.name+' vivait bien avant '+inSentence(recent)+'.';
  return big.name+' était plus long que '+inSentence(small)+'. '+time;
}
export function traceText(a:Fossil){
  return a.clue+'. '+a.hint;
}
export function uncover(removed:number[],cell:number){
  return cell<0||cell>=6||!Number.isInteger(cell)||removed.includes(cell)?removed:[...removed,cell];
}
