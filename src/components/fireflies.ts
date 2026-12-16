export const sky=['le soleil','la lune','l’étoile','le nuage'];
export const meadow=['la fleur','le champignon','la feuille','la cerise'];
export const modes=['Indices','Mémoire','Libre'];
export function describeCell(cell:number,size:number){
  return meadow[Math.floor(cell/size)]+' et '+sky[cell%size];
}
export function crossing(cell:number,target:number,size:number){
  return {row:Math.floor(cell/size)===Math.floor(target/size),column:cell%size===target%size};
}
export function validLights(data:unknown,size:number):data is number[]{
  return [2,3,4].includes(size)&&Array.isArray(data)&&data.length<=size*size&&
    new Set(data).size===data.length&&data.every(n=>Number.isInteger(n)&&n>=0&&n<size*size);
}
export function lights(raw:string|null,size:number):number[]{
  try{const data=JSON.parse(raw||'[]');if(validLights(data,size))return data;}catch{/* damaged storage */}
  return [];
}
export function puzzle(size:number,previous:number[]=[],random=Math.random){
  const pool=Array.from({length:size*size},(_,i)=>i);
  const picks:number[]=[];
  while(picks.length<size)picks.push(pool.splice(Math.floor(random()*pool.length),1)[0]);
  if(picks.every(n=>previous.includes(n)))picks[0]=pool.find(n=>!previous.includes(n))??pool[0];
  return picks;
}
