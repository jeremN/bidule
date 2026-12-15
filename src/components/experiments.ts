export const weighing=[
  [{fruit:0,mass:2,load:0},{fruit:1,mass:3,load:4},{fruit:2,mass:4,load:1}],
  [{fruit:1,mass:3,load:5},{fruit:2,mass:5,load:0},{fruit:0,mass:2,load:6}]
];
export const fruits=['la pomme','la poire','la courge'];
export function tilt(mass:number,load:number){
  return Math.max(-2,Math.min(2,mass-load))*13;
}

export const beans=[
  {labels:['Terre humide','Terre sèche'],question:'Quel haricot va germer ? Les deux pots sont au chaud.',
    observation:'Dans la terre humide, une racine sort. La graine sèche attend de l’eau.',ask:'Où vois-tu une racine ?',answer:0},
  {labels:['Au chaud','Au froid'],question:'Les deux pots sont humides. Où le haricot germera-t-il plus vite ?',
    observation:'Au chaud, la pousse apparaît plus vite. Le froid ralentit la germination du haricot.',ask:'Où la tige est-elle sortie ?',answer:0},
  {labels:['À la lumière','Dans le noir'],question:'Les deux pousses ont de l’eau et de la chaleur. Laquelle restera verte ?',
    observation:'La pousse éclairée reste verte. Dans le noir, la tige pâlit et s’allonge.',ask:'Quelle pousse a pâli ?',answer:1}
];

export type State='ice'|'liquid'|'air'|'drops';
type Change={from:State;to:State;cold:boolean;question:string;result:string};
export const changes:Change[]=[
  {from:'liquid',to:'ice',cold:true,question:'Comment transformer cette eau en glace ?',result:'Au congélateur, l’eau devient solide. Voilà des glaçons !'},
  {from:'ice',to:'liquid',cold:false,question:'Comment faire fondre les glaçons ?',result:'Au soleil, la glace fond et redevient de l’eau liquide.'},
  {from:'liquid',to:'air',cold:false,question:'Comment faire sécher cette petite quantité d’eau plus vite ?',result:'L’eau s’évapore. Elle passe dans l’air sous forme de vapeur invisible.'},
  {from:'air',to:'drops',cold:true,question:'Pour voir des gouttes, faut-il refroidir ou réchauffer la vitre ?',result:'Sur la vitre froide, la vapeur d’eau de l’air forme de petites gouttes liquides.'}
];
