export const topics=[
  {id:'home',label:'Maison',question:'Où vivent-ils ?',game:'habitats'},
  {id:'move',label:'Bouger',question:'Comment se déplacent-ils ?',game:'animalGroups'},
  {id:'food',label:'Repas',question:'Que mangent-ils ?',game:'foodChain'},
  {id:'young',label:'Petits',question:'Comment grandissent les petits ?',game:'babies'}
] as const;
export type Topic=typeof topics[number]['id'];
export const families={
  mammal:{name:'Mammifère',common:'Ces deux mammifères ont des poils. Leurs petits boivent le lait de leur mère.',trait:'a des poils'},
  bird:{name:'Oiseau',common:'Ces deux oiseaux ont des plumes et un bec. Leurs petits sortent d’un œuf.',trait:'a des plumes'},
  insect:{name:'Insecte',common:'Ces deux insectes ont six pattes et deux antennes à l’âge adulte.',trait:'a six pattes'}
} as const;
export type Family=keyof typeof families;
export const worlds={foret:'La forêt',ferme:'La ferme',mare:'La mare',potager:'Le potager'} as const;

export const animals=[
  {id:'rabbit',name:'Le lapin',species:'Lapin de garenne',latin:'Oryctolagus cuniculus',group:'mammal',world:'ferme',
    home:'Il creuse un terrier dans le sol, près des prés et des haies.',
    move:'Il bondit en poussant sur ses deux grandes pattes arrière.',
    food:'Il broute de l’herbe et grignote de jeunes pousses.',
    young:'Le lapereau naît sans poils, les yeux fermés. Sa mère lui donne du lait.',
    clue:'Qui a de longues oreilles et un petit pompon blanc sous la queue ?',
    observe:'Regarde les pattes arrière du lapin. Plie les genoux et mime un petit bond.',
    more:'Plusieurs familles peuvent partager un réseau de terriers, la garenne. Le lapin se réfugie sous terre quand il se sent en danger.'},
  {id:'fox',name:'Le renard',species:'Renard roux',latin:'Vulpes vulpes',group:'mammal',world:'foret',
    home:'Il vit près des bois, dans les champs et même en ville.',
    move:'Il trotte sur quatre pattes et peut bondir sur une proie.',
    food:'Il chasse de petits animaux comme les souris. Il mange aussi des fruits.',
    young:'Le renardeau boit le lait de sa mère. Plus tard, les adultes lui apportent de la nourriture.',
    clue:'Qui a un museau pointu et une grande queue rousse très touffue ?',
    observe:'Regarde le bout de sa queue. De quelle couleur est-il sur le dessin ?',
    more:'Le renard roux a une ouïe très fine. Il peut repérer au bruit un petit rongeur caché dans les herbes.'},
  {id:'mouse',name:'La souris',species:'Souris grise',latin:'Mus musculus',group:'mammal',world:'ferme',
    home:'Elle peut faire un nid bien caché dans une grange ou une maison.',
    move:'Elle court sur ses petites pattes. Elle sait aussi grimper.',
    food:'Elle grignote des graines et mange parfois des insectes.',
    young:'Le souriceau naît tout nu. Il tète sa mère dans le nid.',
    clue:'Qui a deux oreilles rondes et une longue queue fine et presque nue ?',
    observe:'Mime avec tes doigts les petits pas rapides de la souris.',
    more:'Ses longues moustaches, les vibrisses, lui permettent de sentir ce qui se trouve près de son museau, même dans le noir.'},
  {id:'duck',name:'Le canard',species:'Canard colvert',latin:'Anas platyrhynchos',group:'bird',world:'mare',
    home:'Il fréquente les mares, les étangs et les rivières.',
    move:'Il nage avec ses pattes palmées. Il marche et vole aussi.',
    food:'Il trouve des plantes, des graines et de petits animaux dans l’eau.',
    young:'Le caneton sort d’un œuf. Très vite, il suit sa mère sur l’eau.',
    clue:'Qui avance sur la mare avec un bec plat et des pattes palmées ?',
    observe:'Écarte les doigts. Imagine une peau entre eux pour pousser l’eau.',
    more:'Le mâle porte souvent une tête verte, comme sur le dessin. La femelle, appelée cane, a un plumage brun qui la cache près du nid.'},
  {id:'owl',name:'La chouette',species:'Chouette hulotte',latin:'Strix aluco',group:'bird',world:'foret',
    home:'Elle vit dans les bois et les parcs. Elle peut nicher dans un trou d’arbre.',
    move:'Elle vole souvent la nuit. Ses plumes étouffent le bruit de ses ailes.',
    food:'Elle chasse de petits animaux, par exemple des souris.',
    young:'À la sortie de l’œuf, le petit est couvert de duvet. Les adultes lui apportent des proies.',
    clue:'Qui a un grand visage rond et vole presque sans bruit la nuit ?',
    observe:'Fais deux grands ronds avec tes mains devant tes yeux. Regarde autour de toi.',
    more:'Elle avale parfois sa proie entière. Elle rejette ensuite les poils et les os non digérés dans une petite boule appelée pelote de réjection.'},
  {id:'tit',name:'La mésange',species:'Mésange bleue',latin:'Cyanistes caeruleus',group:'bird',world:'foret',
    home:'Elle vit dans les arbres des jardins et des bois. Elle peut utiliser un nichoir.',
    move:'Elle vole de branche en branche et s’accroche parfois la tête en bas.',
    food:'Elle mange des insectes, des chenilles et aussi des graines.',
    young:'Le petit sort de l’œuf presque nu. Ses parents lui apportent des chenilles au nid.',
    clue:'Qui a des plumes bleues sur la tête et un ventre jaune ?',
    observe:'Cherche du bleu, du jaune et du blanc dans ses plumes.',
    more:'Elle garnit souvent le fond du nid de mousse et de poils. Son bec fin lui permet de saisir de petites chenilles.'},
  {id:'bee',name:'L’abeille',species:'Abeille domestique',latin:'Apis mellifera',group:'insect',world:'potager',
    home:'Elle vit avec beaucoup d’autres abeilles dans une ruche ou un abri creux.',
    move:'Elle vole de fleur en fleur avec ses quatre ailes.',
    food:'Elle récolte le nectar sucré et le pollen des fleurs.',
    young:'Une larve sort de l’œuf dans une petite case. Les ouvrières la nourrissent.',
    clue:'Qui rapporte du nectar à la ruche pour fabriquer du miel ?',
    observe:'Cherche les petites pelotes de pollen sur ses pattes arrière.',
    more:'Les petites cases des rayons ont six côtés. Dans la colonie, certaines ouvrières nourrissent les larves et d’autres partent récolter le nectar.'},
  {id:'butterfly',name:'Le papillon',species:'Belle-Dame',latin:'Vanessa cardui',group:'insect',world:'potager',
    home:'Il visite les prairies et les jardins fleuris.',
    move:'Il vole avec quatre grandes ailes colorées.',
    food:'Il boit le nectar avec sa trompe. Sa chenille mange des feuilles.',
    young:'Une chenille sort de l’œuf. Elle devient une chrysalide, puis un papillon adulte.',
    clue:'Qui a de grandes ailes orange et noires et était une chenille ?',
    observe:'Rapproche tes poignets et ouvre tes mains comme les ailes du papillon.',
    more:'La Belle-Dame est un papillon migrateur. Plusieurs générations se relaient pour faire le voyage entre l’Afrique et l’Europe.'},
  {id:'ladybird',name:'La coccinelle',species:'Coccinelle à sept points',latin:'Coccinella septempunctata',group:'insect',world:'potager',
    home:'Elle se promène sur les plantes des jardins et des champs.',
    move:'Elle marche et déploie ses ailes sous ses deux petites coques rouges pour voler.',
    food:'Elle dévore de minuscules insectes appelés pucerons.',
    young:'Une larve allongée sort de l’œuf. Elle mange déjà des pucerons avant de se transformer.',
    clue:'Qui cache ses ailes sous deux coques rouges à points noirs ?',
    observe:'Cherche les pucerons verts sur la feuille, près de la coccinelle.',
    more:'Les deux coques, appelées élytres, protègent ses ailes fines. Le nombre de points dépend de l’espèce et ne dit pas son âge.'}
] as const satisfies readonly (Record<Topic,string>&{
  id:string;name:string;species:string;latin:string;world:keyof typeof worlds;group:Family;clue:string;observe:string;more:string
})[];

export type Animal=typeof animals[number];
export function compare(a:Animal,b:Animal){
  if(a.group===b.group)return families[a.group].common;
  return a.name+' '+families[a.group].trait+' et '+b.name.toLowerCase()+' '+families[b.group].trait+'.';
}
export function describe(animal:Animal,topic:Topic){
  return animal.name+'. '+animal[topic];
}
