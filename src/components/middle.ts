export type MiddleGame='ordinal'|'harvest'|'beats';
export const ranks=['premier','deuxième','troisième','quatrième','cinquième','sixième'];
export const quantities=['zéro','un','deux','trois','quatre','cinq','six'];
export const beatWords=[
  ['chat',1],['chien',1],['mouton',2],['canard',2],['cochon',2],['parapluie',3],['arrosoir',3]
] as const;

export function targets(game:MiddleGame,hard:boolean){
  if(game==='ordinal') return hard?[2,4,6]:[1,2,3];
  if(game==='harvest') return hard?[4,5,6]:[2,3,4];
  return hard?[1,2,3]:[1,2,2];
}
