export const sounds=[
  ['chocolat','chat','ʃ'],
  ['moto','mouton','m'],
  ['volcan','vache','v'],
  ['cube','canard','k'],
  ['pomme','parapluie','p'],
  ['ballon','brosse à dents','b'],
  ['soleil','souris','s'],
  ['lune','lapin','l'],
  ['roue','renard','ʁ'],
  ['fée','feuille','f'],
  ['gâteau','graine','ɡ'],
  ['avion','abeille','a']
] as const;

export const syllablePairs=[
  ['cabane','canard','ka'],
  ['moulin','mouton','mu'],
  ['lavabo','lapin','la'],
  ['sourire','souris','su'],
  ['papier','papillon','pa'],
  ['château','chat','ʃa'],
  ['colline','cochon','kɔ'],
  ['métro','mésange','me']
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
function arc(cx:number,cy:number,rx:number,ry:number,start:number,end:number):Stroke{
  const steps=Math.ceil(Math.abs(end-start)/12);
  return Array.from({length:steps+1},(_,i)=>{
    const angle=(start+(end-start)*i/steps)*Math.PI/180;
    return [Math.round(cx+rx*Math.cos(angle)),Math.round(cy+ry*Math.sin(angle))];
  });
}
const oval=arc(210,115,65,71,-90,-450);
const stem:Stroke=[[151,44],[151,186]];
const top:Stroke=[[151,44],[269,44]];
const middle:Stroke=[[151,115],[248,115]];
const loop:Stroke=[[151,44],...arc(219,80,54,36,-90,90),[151,116]];

export const capitals:Model[]=[
  {letter:'L',strokes:[[[148,44],[148,186],[272,186]]]},
  {letter:'V',strokes:[[[138,44],[210,186],[282,44]]]},
  {letter:'Z',strokes:[[[144,44],[276,44],[144,186],[276,186]]]},
  {letter:'T',strokes:[[[136,44],[284,44]],[[210,44],[210,186]]]},
  {letter:'H',strokes:[[[144,44],[144,186]],[[276,44],[276,186]],[[144,115],[276,115]]]},
  {letter:'A',strokes:[[[136,186],[210,44]],[[210,44],[284,186]],[[167,126],[253,126]]]},
  {letter:'I',strokes:[[[210,44],[210,186]]]},
  {letter:'F',strokes:[stem,top,middle]},
  {letter:'E',strokes:[stem,top,middle,[[151,186],[269,186]]]},
  {letter:'X',strokes:[[[146,44],[274,186]],[[274,44],[146,186]]]},
  {letter:'Y',strokes:[[[146,44],[210,120]],[[274,44],[210,120],[210,186]]]},
  {letter:'K',strokes:[stem,[[270,44],[151,125]],[[199,92],[270,186]]]},
  {letter:'N',strokes:[[[147,186],[147,44],[273,186],[273,44]]]},
  {letter:'M',strokes:[[[132,186],[132,44],[210,140],[288,44],[288,186]]]},
  {letter:'W',strokes:[[[116,44],[163,186],[210,70],[257,186],[304,44]]]},
  {letter:'C',strokes:[arc(210,115,66,71,-40,-320)]},
  {letter:'O',strokes:[oval]},
  {letter:'Q',strokes:[oval,[[232,149],[284,196]]]},
  {letter:'U',strokes:[[[148,44],...arc(210,130,62,56,180,0),[272,44]]]},
  {letter:'J',strokes:[[[256,44],...arc(206,136,50,50,0,180)]]},
  {letter:'D',strokes:[stem,[[151,44],...arc(194,115,80,71,-90,90),[151,186]]]},
  {letter:'P',strokes:[stem,loop]},
  {letter:'R',strokes:[stem,loop,[[209,116],[276,186]]]},
  {letter:'B',strokes:[stem,loop,[[151,116],...arc(222,151,55,35,-90,90),[151,186]]]},
  {letter:'G',strokes:[[...arc(210,115,66,71,-40,-360),[216,115]]]},
  {letter:'S',strokes:[[...arc(210,80,55,36,-24,-270),...arc(210,151,58,35,-90,155).slice(1)]]}
];

export function strokePoints(stroke:Stroke,last:number){
  // Keep the corners exact while distributing samples along the longer edges.
  const lengths=stroke.slice(1).map(([x,y],i)=>Math.hypot(x-stroke[i][0],y-stroke[i][1]));
  const steps=lengths.map(()=>1);
  for(let i=steps.length;i<last;i++){
    const spans=lengths.map((length,j)=>length/steps[j]);
    steps[spans.indexOf(Math.max(...spans))]++;
  }
  const points=[{x:stroke[0][0],y:stroke[0][1]}];
  steps.forEach((count,i)=>{
    const [x,y]=stroke[i], [u,v]=stroke[i+1];
    for(let j=1;j<=count;j++)points.push({x:x+(u-x)*j/count,y:y+(v-y)*j/count});
  });
  return points;
}
