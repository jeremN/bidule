import {words,type Word} from './upperWords.ts';

export const stages=['Les syllabes','Je lis','Le verbe','J’écris le mot','Je relis ma phrase'];
type Lesson={word:Word;other:Word;line:string;second:string;question:string;verb:string;past:string;cue:string;bank:string[]};
export const readings:Lesson[]=[
  {word:'lama',other:'moto',line:'Lila a un lama.',second:'Milo a une moto.',question:'Qu’a Lila ?',verb:'a',past:'Hier, Lila avait un lama.',cue:'Au début de lama, on entend la, comme dans lapin.',bank:['la','mo','ma','to']},
  {word:'moto',other:'lama',line:'Milo lave la moto.',second:'Lila lave le lama.',question:'Que lave Milo ?',verb:'lave',past:'Hier, Milo lavait la moto.',cue:'Au début de moto, on entend mo, comme dans mot.',bank:['to','la','ma','mo']},
  {word:'vélo',other:'tipi',line:'Léo répare le vélo.',second:'Lila répare le tipi.',question:'Que répare Léo ?',verb:'répare',past:'Hier, Léo réparait le vélo.',cue:'Au début de vélo, on entend vé, comme dans vérité. Il faut un accent sur le é.',bank:['lo','pi','vé','ti']},
  {word:'tipi',other:'vélo',line:'Mila dessine un tipi.',second:'Léo dessine un vélo.',question:'Que dessine Mila ?',verb:'dessine',past:'Hier, Mila dessinait un tipi.',cue:'Au début de tipi, on entend ti, comme dans tigre.',bank:['pi','vé','ti','lo']},
  {word:'tuba',other:'domino',line:'Noé pose le tuba.',second:'Mila pose le domino.',question:'Que pose Noé ?',verb:'pose',past:'Hier, Noé posait le tuba.',cue:'Au début de tuba, on entend tu, comme dans tulipe.',bank:['ba','do','tu','mi','no']},
  {word:'domino',other:'tuba',line:'Lila cache le domino.',second:'Noé cache le tuba.',question:'Que cache Lila ?',verb:'cache',past:'Hier, Lila cachait le domino.',cue:'Au début de domino, on entend do, comme dans dos.',bank:['mi','ba','no','tu','do']}
];
export function units(word:Word){return words[word] as readonly string[];}
export function textFor(i:number){
  const {line,second}=readings[i];
  return i%3===0?[line,second]:[second,line];
}
export function normalize(input:string){return input.normalize('NFC').trim().replace(/\s+/gu,' ').replace(/ +\.$/u,'.');}
export function review(input:string,target:string){
  const answer=normalize(input);
  if(answer===target)return '';
  if(!answer)return 'Essaie d’abord une lettre.';
  if(answer.toLowerCase()===target.toLowerCase())return target.endsWith('.')?'Vérifie la majuscule du prénom et les minuscules.':'Écris ce mot en minuscules.';
  if(target.endsWith('.')&&answer===target.slice(0,-1))return 'Il manque le point à la fin.';
  if(answer.normalize('NFD').replace(/\p{M}/gu,'')===target.normalize('NFD').replace(/\p{M}/gu,''))return 'Regarde bien les accents.';
  if(answer.replaceAll(' ','')===target.replaceAll(' ',''))return 'Regarde les espaces entre les mots.';
  if(target.endsWith('.')){
    const parts=answer.split(' ');
    const pos=target.split(' ').findIndex((w,i)=>w!==parts[i]);
    return pos===-1?'Il y a quelque chose après le point.':'Relis le mot numéro '+(pos+1)+'.';
  }
  const pos=[...target].findIndex((l,i)=>answer[i]!==l);
  return pos===-1?'Une lettre en trop à la fin ?':'Regarde la lettre numéro '+(pos+1)+'.';
}
export function addTile(input:string,tile:string,sentence:boolean){
  if(!sentence)return input+tile;
  return input.trimEnd()+(input.trim()&&tile!=='.'?' ':'')+tile;
}
export function frenchStep(raw:string|null){return raw&&/^[0-5]$/.test(raw)?Number(raw):0;}
