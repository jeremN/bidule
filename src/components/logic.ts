export type LogicGame='maze'|'dominoes'|'sudoku';
export function neighbours(cell:number,size:number){
  const x=cell%size;
  return [cell-size,x<size-1?cell+1:-1,cell+size,x?cell-1:-1]
    .map(n=>n<0 || n>=size*size?-1:n);
}

// Growing a tree from the star gives every square a unique way back to it.
export function maze(size:number,seed:number){
  const goal=size-1;
  const start=size*(size-1);
  const parent=Array<number>(size*size).fill(-1);
  parent[goal]=goal;
  const stack=[goal];
  while(stack.length){
    const cell=stack[stack.length-1];
    const free=neighbours(cell,size).filter(n=>n>=0 && parent[n]===-1);
    if(!free.length){stack.pop();continue;}
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const next=free[Math.floor(seed/2**32*free.length)];
    parent[next]=cell;
    stack.push(next);
  }
  const exits=parent.map((p,i)=>neighbours(i,size).map(n=>n>=0 && (n===p || parent[n]===i)));
  return {start,goal,parent,exits,size};
}
export function mazeRound(step:number,hard:boolean){
  return maze(hard?6:4,(hard?[2697,1,11796]:[1349,2697,675])[step]);
}

export const dominoRounds=[
  [
    {start:[1,2],choices:[[2,3],[1,1]]},
    {start:[2,3],choices:[[3,1],[2,2]]},
    {start:[3,1],choices:[[2,1],[3,2]]}
  ],[
    {start:[3,4],choices:[[6,4],[3,5],[2,6]]},
    {start:[4,6],choices:[[6,5],[4,2],[5,3]]},
    {start:[6,5],choices:[[2,5],[4,6],[3,2]]}
  ]
];
export function connect(open:number,tile:number[]){
  return tile[0]===open?tile:tile[1]===open?tile.slice().reverse():null;
}

export const species=['chat','chien','cochon','canard'] as const;
export function peers(a:number,b:number){
  return a%4===b%4 || Math.floor(a/4)===Math.floor(b/4) ||
    (Math.floor(a/8)===Math.floor(b/8) && Math.floor(a%4/2)===Math.floor(b%4/2));
}
export function puzzle(step:number,hard:boolean){
  const blanks=(hard?[[1,4,6,9,10,15],[0,2,5,7,9,12,14],[1,2,4,6,8,11,13,15]]:
    [[2,9],[0,7,13],[1,6,11,12]])[step];
  const values=Array.from({length:16},(_,i)=>(i%4+2*(Math.floor(i/4)%2)+Math.floor(i/8)+step+Number(hard))%4);
  const given=values.map((n,i)=>blanks.includes(i)?-1:n);
  // Offer only squares with one possible answer, so nobody has to guess.
  const order:number[]=[];
  const board=given.slice();
  while(order.length<blanks.length){
    const next=blanks.find(i=>board[i]<0 && new Set(board.filter((n,j)=>n>=0 && peers(i,j))).size===3);
    if(next===undefined)throw new Error('Sudoku sans case déductible');
    order.push(next);
    board[next]=values[next];
  }
  return {given,values,order};
}
