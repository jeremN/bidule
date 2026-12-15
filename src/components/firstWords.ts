export const sounds=[
  ['chocolat','chat','ʃ'],
  ['moto','mouton','m'],
  ['volcan','vache','v'],
  ['cube','canard','k'],
  ['pomme','parapluie','p'],
  ['ballon','brosse à dents','b']
] as const;

export const pets=[
  ['chat','cat','chat'],['chien','dog','chien'],['canard','duck','canard'],
  ['cochon','pig','cochon'],['vache','cow','vache']
] as const;
const numbers=['','one','two','three','four'];
const french=['','un','deux','trois','quatre'];

export function groups(pet:number,count:number,hard:boolean){
  const describe=(index:number,n:number)=>{
    const [kind,en,fr]=pets[index];
    const plural=n>1?'s':'';
    const number=n===1 && kind==='vache'?'une':french[n];
    return {kind,count:n,label:numbers[n]+' '+en+plural,translation:number+' '+fr+plural};
  };
  const choices=[describe(pet,count),describe(pet,count%(hard?4:3)+1)];
  if(hard)choices.push(describe((pet+1)%pets.length,count));
  return choices;
}

type Stroke=[number,number][];
type Model={letter:string;strokes:Stroke[]};
export const capitals:Model[][]=[
  [
    {letter:'L',strokes:[[[148,44],[148,186],[272,186]]]},
    {letter:'V',strokes:[[[138,44],[210,186],[282,44]]]},
    {letter:'Z',strokes:[[[144,44],[276,44],[144,186],[276,186]]]}
  ],[
    {letter:'T',strokes:[[[136,44],[284,44]],[[210,44],[210,186]]]},
    {letter:'H',strokes:[[[144,44],[144,186]],[[276,44],[276,186]],[[144,115],[276,115]]]},
    {letter:'A',strokes:[[[136,186],[210,44]],[[210,44],[284,186]],[[167,126],[253,126]]]}
  ]
];

export function strokePoints(stroke:Stroke,last:number){
  const segments=stroke.length-1;
  return Array.from({length:last+1},(_,i)=>{
    const pos=i*segments/last;
    const k=Math.min(Math.floor(pos),segments-1);
    const [x,y]=stroke[k];
    const [endX,endY]=stroke[k+1];
    return {x:x+(endX-x)*(pos-k),y:y+(endY-y)*(pos-k)};
  });
}
