export type Road={path:number[];vehicle:number};
export type Circuit=Road & {id:string};
export const cars=['Voiture','Bus','Tracteur'];
export const demo=[0,1,2,7,8,3,4,9,14,19,24,23,22,17,16,21,20,15,10,5,0];
export const cx=(n:number)=>50+100*(n%5);
export const cy=(n:number)=>50+100*Math.floor(n/5);
export const closed=(path:number[])=>path.length>=5&&path[0]===path.at(-1);
export function adjacent(a:number,b:number){
  return Math.abs(cx(a)-cx(b))+Math.abs(cy(a)-cy(b))===100;
}
export function nextStep(path:number[],cell:number){
  if(!Number.isInteger(cell)||cell<0||cell>=25||closed(path))return false;
  if(!path.length)return true;
  return adjacent(path.at(-1)!,cell)&&(!path.includes(cell)||(path.length>=4&&cell===path[0]));
}
export function validRoad(raw:unknown):raw is Road{
  const road=raw as Road;
  return Number.isInteger(road?.vehicle)&&road.vehicle>=0&&road.vehicle<cars.length&&
    Array.isArray(road.path)&&road.path.length<=26&&road.path.every((n,i,p)=>nextStep(p.slice(0,i),n));
}
export function validCircuits(data:unknown):data is Circuit[]{
  return Array.isArray(data)&&data.every(r=>typeof r?.id==='string'&&/^road-\d+$/.test(r.id)&&validRoad(r)&&r.path.length>=2)
    &&new Set(data.map(r=>r.id)).size===data.length;
}
export function circuits(raw:string|null):Circuit[]{
  try{const all=JSON.parse(raw||'[]');if(validCircuits(all))return all;}catch{/* damaged storage */}
  return [];
}

// Join the midpoints of adjacent tiles with a rounded corner inside each tile.
export function routeLine(path:number[]){
  if(path.length<2)return '';
  const loop=closed(path);
  const mid=(a:number,b:number)=>[(cx(a)+cx(b))/2,(cy(a)+cy(b))/2].join(' ');
  const point=(n:number)=>cx(n)+' '+cy(n);
  let d='M'+(loop?mid(path[0],path[1]):point(path[0])+' L'+mid(path[0],path[1]));
  for(let i=1;i<path.length-1;i++)d+=' Q'+point(path[i])+' '+mid(path[i],path[i+1]);
  return d+(loop?' Q'+point(path[0])+' '+mid(path[0],path[1])+' Z':' L'+point(path.at(-1)!));
}
