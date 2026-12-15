export const weekDays=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
export const outings=[
  ['/ferme','à la ferme'],['/port','au port'],['/aquarium','à l’aquarium'],['/fete','à la fête foraine'],
  ['/foret','dans la forêt'],['/boulangerie','à la boulangerie'],['/potager','au potager']
] as const;

export function weekQuestions(hard:boolean){
  return (hard?[[2,-1],[4,1],[0,-1],[6,1]]:[[1,0],[3,0],[6,0]]).map(([start,offset])=>{
    const target=(start+offset+7)%7;
    const prompt=offset?'Quel jour vient '+(offset===1?'juste après ':'juste avant ')+weekDays[start]+' ?':
      'Le piaf va '+outings[target][1]+'. Retrouve '+weekDays[target]+'.';
    return {start,target,prompt};
  });
}

export const substances=[
  ['sucre','dissolved','Les grains de sucre se dissolvent. Le sucre est toujours dans l’eau.'],
  ['sable','bottom','Les grains de sable tombent au fond. Ils ne se dissolvent pas.'],
  ['huile','top','Après un moment, les gouttes d’huile se regroupent à la surface.'],
  ['sel','dissolved','Une petite pincée de sel se dissout dans l’eau. Le sel est toujours là.']
] as const;

export const subjects=['Le chat','Le chien','Le canard'];
export const actions=['regarde','cherche','trouve'];
export const things=['une pomme','une clé','un crayon'];
export function sentence([who,verb,what]:number[]){
  return subjects[who]+' '+actions[verb]+' '+things[what]+'.';
}
