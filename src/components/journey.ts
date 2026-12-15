export const stations=[
  [[2,1],[3,-2],[1,3],[4,-2]],
  [[3,2],[5,-2],[3,3],[6,-4]]
];
export const lengths=[[2,4,3],[5,3,6]];
export const visits=[
  ['/ferme','à la ferme'],['/port','au port'],['/aquarium','à l’aquarium'],
  ['/fete','à la fête foraine'],['/foret','dans la forêt'],['/boulangerie','à la boulangerie'],
  ['/potager','au potager']
] as const;
export const days=['Hier','Aujourd’hui','Demain'];
export function calendar(step:number,hard:boolean){
  const today=step+(hard?2:1);
  const offset=(hard?[1,-1,1]:[0,1,-1])[step];
  const options=Array.from({length:hard?5:3},(_,i)=>step+i);
  return {today,offset,options,answer:today+offset};
}
