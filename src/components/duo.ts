export const picnic=[
  {name:'Le piaf',prompt:'Où est le piaf ?',extra:'Que voit le piaf depuis la branche ?',example:'Le piaf est perché sur une branche.'},
  {name:'Le ballon',prompt:'De quelles couleurs est le ballon ?',extra:'Où pourrait rouler le ballon ? Pourquoi ?',example:'Je vois du rouge, du blanc et du bleu sur le ballon.'},
  {name:'Le goûter',prompt:'Que vois-tu sur la nappe ?',extra:'Que pourrait-on partager pour le goûter ?',example:'Sur la nappe, il y a une pomme, une poire et une gourde.'}
];

export const memories=[
  {name:'Une sortie',item:8,questions:['Où es-tu allé ?','À quoi as-tu joué ?','Comment la sortie s’est-elle terminée ?'],
    extra:['Avec qui es-tu parti ?','Quel moment t’a fait rire ou t’a surpris ?','Qu’as-tu fait en rentrant ?']},
  {name:'Un goûter',item:0,questions:['Où as-tu pris ton goûter ?','Qu’as-tu mangé ?','Qu’as-tu fait après ?'],
    extra:['Qui était avec toi ?','Quel goût avait ton goûter ?','Qu’aimerais-tu goûter la prochaine fois ?']},
  {name:'Un jeu',item:6,questions:['Avec quoi as-tu joué ?','Que s’est-il passé pendant le jeu ?','Comment le jeu a-t-il fini ?'],
    extra:['Qui jouait avec toi ?','Qu’as-tu inventé ?','Qu’aimerais-tu refaire ?']}
];
export const beginnings=['Au début…','Ensuite…','À la fin…'];
export const toys=[{name:'le ballon',id:8},{name:'l’ourson',id:6},{name:'le livre',id:4}];
export const spots=['sur la table','sous la table','à côté de la table'];
export function secret(step:number,hard:boolean,offset:number){
  const first=(step+offset)%3;
  const second=(first+1+step%2)%3;
  return hard?[first,second]:[first];
}
export function instruction(step:number,places:number[]){
  return places.map((spot,i)=>'Pose '+toys[(step+i)%3].name+' '+spots[spot]+'.').join(' ');
}
