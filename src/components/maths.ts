export type MathsGame='split'|'motif'|'nest';
export const splits=[[[3,1],[4,2],[4,1]],[[5,2],[6,3],[6,2]]];
export const motifs=[[[0,0,1],[1,2,2],[2,0,1]],[[0,1,1,2],[2,2,0,1],[1,0,2,0]]];
export type Meadow={size:number;start:number;goal:number;trees:number[]};
export const meadows:Meadow[][]=[
  [
    {size:3,start:6,goal:2,trees:[4]},
    {size:3,start:0,goal:8,trees:[1,7]},
    {size:3,start:8,goal:0,trees:[4,5]}
  ],[
    {size:4,start:12,goal:3,trees:[4,6,9,10]},
    {size:4,start:0,goal:15,trees:[2,4,6,8,13]},
    {size:4,start:15,goal:0,trees:[2,4,9,10,14]}
  ]
];
export const directions=['en haut','à gauche','en bas','à droite'];

export function moves({size,trees}:Meadow,cell:number){
  const x=cell%size;
  return [cell-size,x?cell-1:-1,cell+size,x<size-1?cell+1:-1]
    .map(n=>n<0 || n>=size*size || trees.includes(n)?-1:n);
}

// Find one step toward the nest, even after a detour.
export function hintDirection(board:Meadow,cell:number){
  const queue=[{at:cell,first:-1}];
  const seen=new Set([cell]);
  for(const {at,first} of queue){
    if(at===board.goal) return first;
    moves(board,at).forEach((n,i)=>{
      if(n<0 || seen.has(n))return;
      seen.add(n);
      queue.push({at:n,first:first<0?i:first});
    });
  }
  return -1;
}
