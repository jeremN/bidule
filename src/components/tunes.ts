import { read } from './progress';

export const notes = ['Do','Ré','Mi','Fa','Sol','La','Si','Do aigu'];
export const paint = ['#fa7363','#ff9e43','#ffda32','#8bdc6b','#5ce4c4','#70bdff','#ab96ff','#fa98cc'];
export const instruments=['Bois','Cloche','Flûte'];
export const tempos=['Lent','Modéré','Rapide'];
export const intervals=[700,440,280];
export type Tune = {id:string; keys:number[]; tempo?:number; instrument?:number};

export function tunes(): Tune[] {
  try {
    const data = JSON.parse(read('tunes') || '[]');
    return Array.isArray(data) ? data.filter(t=>typeof t?.id === 'string' && Array.isArray(t.keys) &&
      t.keys.length <= 24 && t.keys.every((k:number)=>Number.isInteger(k) && k>=0 && k<notes.length)) : [];
  } catch {return [];}
}
