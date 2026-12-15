export const produce=['pomme','poire','carotte'];
export const supplies=['crayon','livre','gourde','ourson','règle','ballon'];
export const orders=[
  [[0,2],[1,1,2],[2,0,0]],
  [[1,2,2,0],[0,1,1,0,2],[2,0,0,0,1,2]]
];
export const servings=[[1,2,3],[2,1,3]];

export function missing(list:number[],picked:number[]){
  const left=list.slice();
  for(const item of picked){
    const index=left.indexOf(item);
    if(index>=0)left.splice(index,1);
  }
  return left;
}

export function shoppingList(list:number[]){
  return produce.flatMap((name,i)=>{
    const count=list.filter(n=>n===i).length;
    return count?[['','une','deux','trois'][count]+' '+name+(count>1?'s':'')]:[];
  }).join(', ');
}
