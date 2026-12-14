export const pieces=['un cube bleu','un toit rouge','un cube jaune','un hublot'];

// Each column starts at ground level. A roof always finishes a stack.
export function plans(hard:boolean) {
  return [
    {name:'Les maisons',columns:hard?[[0,2,1],[2,1],[0,1]]:[[0,1],[2,1]]},
    {name:'Le château',columns:hard?[[2,0,1],[0,2],[2,0,1]]:[[0,1],[2],[0,1]]},
    {name:'La fusée',columns:hard?[[0,1],[2,0,3,1],[0,1]]:[[0],[2,3,1],[0]]}
  ];
}

export function nextBlock(columns:number[][],heights:number[]) {
  // Build one storey at a time, accepting identical pieces in any matching column.
  let piece:number|undefined;
  let lowest=Infinity;
  columns.forEach((column,i)=>{
    const y=heights[i];
    if(y<column.length && y<lowest) {
      lowest=y; piece=column[y];
    }
  });
  return piece;
}
