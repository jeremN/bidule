export const shapes=['triangle','rectangle','demi-disque'];
export const puzzles=[
  {title:'la maison',piece:0,turn:0,x:160,y:58},
  {title:'le train',piece:1,turn:1,x:220,y:101},
  {title:'le bateau',piece:2,turn:2,x:160,y:135}
];

export function fits(scene:number,piece:number,turn:number){
  const target=puzzles[scene];
  return target.piece===piece && turn%(piece===1?2:4)===target.turn;
}

export const specimens=[
  ['Le trombone en acier',true,'Il contient du fer.'],
  ['Le bouchon en liège',false,'Le liège vient de l’écorce d’un arbre.'],
  ['La vis en fer',true,'Le fer est attiré par l’aimant.'],
  ['Le cube en bois',false,'Le bois reste en place.'],
  ['La rondelle en fer',true,'Même avec un trou au milieu, le fer est attiré.'],
  ['La feuille d’aluminium',false,'L’aluminium est un métal, mais cet aimant ne le soulève pas.']
] as const;

export const paths=[
  {name:'Ça monte',notes:[0,1,2]},
  {name:'Ça descend',notes:[2,1,0]},
  {name:'Ça monte puis ça descend',notes:[0,2,0]},
  {name:'Ça descend puis ça monte',notes:[2,0,2]}
];
export const pitches=[392,493.88,587.33];
