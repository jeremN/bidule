// Short, regular words. Each group represents one spoken syllable.
export const words={
  vélo:['vé','lo'], tuba:['tu','ba'], képi:['ké','pi'], lama:['la','ma'],
  tipi:['ti','pi'], moto:['mo','to'], domino:['do','mi','no'], kimono:['ki','mo','no'], canapé:['ca','na','pé']
} as const;
export type Word=keyof typeof words;
export const wordList=Object.keys(words) as Word[];
export const sounds=[
  ['vélo','é'],['tuba','a'],['képi','i'],['vélo','o'],['tuba','u'],['képi','é'],
  ['domino','i'],['kimono','i'],['canapé','é']
] as const;
export type WordGame='soundHunt'|'joinParts'|'movable';
export function pool(game:WordGame,hard:boolean){
  if(game==='soundHunt')return sounds.map((_,i)=>i).filter(i=>words[sounds[i][0]].length===(hard?3:2));
  return wordList.map((_,i)=>i).filter(i=>game==='movable'?i<(hard?7:6):words[wordList[i]].length===(hard?3:2));
}
export function task(game:WordGame,index:number){
  const word=game==='soundHunt'?sounds[index][0]:wordList[index];
  const sound=game==='soundHunt'?sounds[index][1]:'';
  const units=game==='movable'?[...word]:[...words[word]];
  const position=sound?units.findIndex(unit=>unit.includes(sound)):-1;
  return {word,sound,units,position};
}
export function matches(units:readonly string[],tiles:string[],picks:number[]){
  return units.length===picks.length && new Set(picks).size===picks.length &&
    picks.every((n,i)=>tiles[n]===units[i]);
}

// A single pen path per letter, in writing order, with the baseline at y=69.
export const pen={
  a:'M61 39C28 19 18 78 47 68Q60 64 61 36L59 59Q58 76 77 61',
  i:'M22 65Q37 58 45 37L43 59Q43 79 71 59M47 22l.1 .1',
  l:'M19 66C44 46 69 10 55 8C40 6 36 54 44 64Q52 75 74 59',
  m:'M9 49Q24 20 24 48L23 68Q28 35 41 36Q49 36 47 52L46 68Q51 35 65 36Q73 36 71 54Q68 80 89 59',
  o:'M61 38C36 22 17 64 40 69C63 73 70 33 54 35Q49 44 76 43',
  u:'M15 59Q27 50 32 36L30 59Q29 84 54 58L60 36L58 60Q57 77 78 60',
  e:'M18 60C72 40 57 23 40 39C22 61 42 84 76 58',
  t:'M19 64Q44 41 51 18L47 56Q44 82 75 58M31 38H69'
} as const;
export type Letter=keyof typeof pen;
export const letters=Object.keys(pen) as Letter[];
