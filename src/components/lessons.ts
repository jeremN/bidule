import type { Game } from './progress';

export const groups: [string,Game[]][] = [
  ['J’écoute et je parle',['animals','actions','transport','words','syllables','rhymes','echo','episodes','describe','remember','letters']],
  ['Ma journée',['objects','moments','dress','setTable']],
  ['Mon corps et mes émotions',['emotions','senses','body','pulse']],
  ['Je compte et je compare',['count','compare','basket','add','snack','height']],
  ['Formes et modèles',['shapes','colors','pattern','build','train','copyMat','rows','socks','sort']],
  ['Je me repère et je trace',['position','trace','arches','loops','guided']],
  ['Je découvre la nature',['babies','living','sequence','water','bulletin','seasons']]
];

export const middleGroups: [string,Game[]][] = [
  ['Je compte et je mesure',['wagon','measure','balance','harvest','split','market','share','ordinal']],
  ['Je me repère',['days','week','satchel','nest','roomWalk','motif','mosaic','mirror','tangram','cubes']],
  ['J’écoute et je raconte',['orders','guide','riddles','beats','firstBeat','initial','phrase','tell','melody','petCount']],
  ['Les lettres et les tracés',['cases','zigzag','capitals']],
  ['Mon corps et les autres',['friends','organs','digestion','teeth','wash','foods','crossing']],
  ['Je découvre le monde',['butterfly','habitats','animalGroups','foodChain','magnet','mix','beans','changes']]
];

export const upperGroups: [string,Game[]][] = [
  ['J’écoute et je raconte',['soundHunt','joinParts','retell']],
  ['Je découvre l’écrit',['scripts','movable','cursive']],
  ['Je cherche et je compte',['burrow','busStop']],
  ['Formes et chemins',['stainedGlass','parkMap']],
  ['Mes expériences',['rolling']]
];
