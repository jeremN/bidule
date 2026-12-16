export type Garden={start:number;basket:number;fruit:number[];ponds:number[]};
export const gardens:Garden[]=[
  {start:6,basket:8,fruit:[7],ponds:[]},
  {start:10,basket:2,fruit:[12],ponds:[6,8]},
  {start:9,basket:5,fruit:[2],ponds:[7,11,13]},
  {start:0,basket:14,fruit:[10,4],ponds:[1,6,8]},
  {start:14,basket:0,fruit:[4,10],ponds:[2,12]},
  {start:12,basket:2,fruit:[5,9],ponds:[6,8]}
];
export const directions=['À gauche','En haut','En bas','À droite'];
export const limit=10;
export type State={at:number;left:number[];error?:string};
export type Frame=State & {block:number;beat:number};
export function initial(g:Garden):State{return {at:g.start,left:g.fruit};}
export function won(g:Garden,s:State){return !s.error&&s.at===g.basket&&!s.left.length;}
export function step(g:Garden,s:State,d:number):State{
  const at=s.at+[-1,-5,5,1][d];
  if(at<0||at>=15||Math.abs(at%5-s.at%5)>1)return {...s,error:'Le piaf sort du jardin.'};
  if(g.ponds.includes(at))return {...s,error:'Il y a une mare ici.'};
  return {at,left:s.left.filter(n=>n!==at)};
}
// A block numbered 4–7 repeats its direction twice. Keep both intermediate positions.
export function run(g:Garden,code:number[]){
  const frames:Frame[]=[{...initial(g),block:-1,beat:0}];
  for(const [block,n] of code.entries()){
    for(let beat=1;beat<=(n<4?1:2);beat++){
      const frame={...step(g,frames.at(-1)!,n%4),block,beat};
      frames.push(frame);
      if(frame.error)return frames;
    }
  }
  return frames;
}

// Search both position and remaining fruit, so a hint also works after a detour.
export function hint(g:Garden,from:State){
  const queue=[{state:from,moves:[] as number[]}];
  const seen=new Set<string>();
  for(const {state,moves} of queue){
    if(won(g,state))return moves;
    const key=[state.at,...state.left].join(',');
    if(seen.has(key))continue;
    seen.add(key);
    for(let d=0;d<4;d++){
      const next=step(g,state,d);
      if(!next.error)queue.push({state:next,moves:[...moves,d]});
    }
  }
  return [];
}
export function validCode(raw:unknown):raw is number[]{
  return Array.isArray(raw)&&raw.length<=limit&&raw.every(n=>Number.isInteger(n)&&n>=0&&n<8);
}
export function program(raw:string|null):number[]{
  try{const data=JSON.parse(raw||'[]');if(validCode(data))return data;}catch{/* damaged storage */}
  return [];
}

// Keep the longest useful prefix for which a compact solution still fits.
export function advice(g:Garden,code:number[],selected=-1){
  const end=run(g,code).at(-1)!;
  const stop=end.error?end.block:code.length;
  for(let slot=Math.min(selected<0?stop:selected,stop,limit-1);slot>=0;slot--){
    const start=run(g,code.slice(0,slot)).at(-1)!;
    const moves=hint(g,start);
    if(!moves.length)return {slot,direction:-1,twice:false};
    let size=0;
    for(let i=0;i<moves.length;i++){
      if(moves[i]===moves[i+1])i++;
      size++;
    }
    if(size+slot<=limit)return {slot,direction:moves[0],twice:moves[0]===moves[1]};
  }
  return {slot:0,direction:-1,twice:false};
}
