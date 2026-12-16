export type Point={x:number;y:number};
export function strokes(path:string){
  return path.split(/(?=M)/);
}

// Search only the next few millimetres of the model, even where a loop crosses itself.
export function follow(points:Point[],cursor:number,point:Point,radius:number){
  const distance=(i:number)=>Math.hypot(points[i].x-point.x,points[i].y-point.y);
  let nearest=cursor;
  for(let i=cursor+1;i<=Math.min(cursor+12,points.length-1);i++){
    if(distance(i)<distance(nearest))nearest=i;
  }
  if(distance(nearest)>radius)return cursor;
  const last=points.length-1;
  return last-nearest<=2&&distance(last)<=radius?last:nearest;
}

export type CountGame='burrow'|'busStop';
export function problems(game:CountGame,hard:boolean){
  // The bus changes by a signed amount. The burrow hides part of the starting set.
  const pairs=game==='burrow'
    ?hard?[[7,4],[9,6],[10,3]]:[[4,1],[5,3],[6,2]]
    :hard?[[5,4],[10,-3],[6,4]]:[[2,1],[5,-2],[3,2]];
  return pairs.map(([start,change])=>({
    start,change,
    visible:game==='burrow'?start-change:start+change,
    answer:game==='burrow'?change:start+change
  }));
}
