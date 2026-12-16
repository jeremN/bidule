// Quarter turns clockwise from the top left corner.
export const panels=[
  [[2,3,1,0],[1,2,0,3],[2,0,0,2]],
  [[2,3,2,1,0,3,2,3,0],[1,2,3,0,3,0,3,2,1],[0,2,1,2,0,3,3,1,2]]
];
export function turn(board:number[],index:number){
  return board.map((v,i)=>i===index?(v+1)%4:v);
}
export function scrambled(model:number[],hard:boolean){
  return model.map((v,i)=>i%2===0||hard&&i%3===0?(v+3-i%3)%4:v);
}

export const places=['la maison','le sapin','le phare','la tente','le moulin','le bateau'];
export const walks=[
  [[0,1,4],[3,4,5,2],[5,4,1,0]],
  [[3,0,1,4,5],[2,1,0,3,4,5],[0,3,4,1,2,5]]
];
export function directions(route:number[]){
  return route.slice(1).map((v,i)=>{
    const delta=v-route[i];
    return delta===1?'à droite':delta===-1?'à gauche':delta===3?'vers le bas':'vers le haut';
  });
}
export function describe(route:number[]){
  const steps=directions(route);
  return 'Pars de '+(['la maison','ce sapin','ce phare','la tente','ce moulin','ce bateau'][route[0]])+
    '. '+steps.map((d,i)=>'Va '+d+', vers '+places[route[i+1]]+'.').join(' ');
}

export const objects=[
  {name:'La balle',rolls:true,note:'La balle tourne sur sa surface ronde.'},
  {name:'Le cube',rolls:false,note:'Dans cet essai, le cube glisse sur sa face plate.'},
  {name:'Le rouleau couché',rolls:true,note:'Couché sur le côté arrondi, le rouleau tourne.'},
  {name:'Le rouleau debout',rolls:false,note:'Posé sur sa base plate, le même rouleau glisse ici sans tourner.'}
];
export type RecordEntry={id:number;guess:boolean};
export function records(raw:string|null):RecordEntry[]{
  try{
    const list=JSON.parse(raw||'[]');
    if(!Array.isArray(list))return [];
    const valid:RecordEntry[]=[];
    for(const item of list){
      if(valid.length===objects.length||item?.id!==valid.length||typeof item.guess!=='boolean')break;
      valid.push({id:item.id,guess:item.guess});
    }
    return valid;
  }catch{return [];}
}

// Keep the centre at a radius from the track. Over the rounded transition,
// rotate the contact normal and accumulate the distance covered on the ramp.
export function onRamp(id:number,progress:number){
  const k=Math.max(0,Math.min(1,progress));
  const split=180/305,r=24;
  const x=k<split?36+180*(k/split)**2:341-125*((1-k)/(1-split))**2;
  // Quadratic Bézier from (180,138) via (216,156) to (252,156).
  const y=x<=180?48+x/2:x<252?156-(252-x)**2/288:156;
  const slope=Math.min(.5,Math.max(0,(252-x)/144));
  const angle=Math.atan(slope);
  const arc=(t:number)=>(t*Math.hypot(1,t)+Math.asinh(t))/2;
  const distance=Math.min(144,x-36)*Math.hypot(1,.5)+144*(arc(.5)-arc(slope))+Math.max(0,x-252);
  return {x:x+r*Math.sin(angle),y:y-r*Math.cos(angle),
    rotation:(angle+(objects[id].rolls?distance/r:0))*180/Math.PI};
}
