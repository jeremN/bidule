export const topics=['Le compteur','Deux calculs','La règle graduée','Le géoplan'];
export const counts=[
  [0,2031],[3200,3104],[3998,4002],[5010,4990],[7012,9021],[9989,10000]
];
export const units=['milliers','centaines','dizaines','unités'];
export function countClue(value:number,target:number){
  const gap=target-value;
  if(!gap)return 'Le compteur indique le bon nombre.';
  const i=units.findIndex((_,j)=>Math.abs(gap)>=10**(3-j));
  return (gap>0?'Avance':'Recule')+' avec les boutons de la colonne des '+units[i]+'.';
}
type Sign='+'|'−'|'×'|'÷';
type Problem={text:string;questions:string[];numbers:[number,number,number];ops:[Sign,Sign];hints:string[];unit:string};
export const problems:Problem[]=[
  {text:'Une classe récolte 3 caisses de 24 pommes. Elle donne 17 pommes à la cantine.',
    questions:['Combien de pommes a-t-elle récoltées ?','Combien lui en reste-t-il ?'],numbers:[3,24,17],ops:['×','−'],
    hints:['Chaque caisse contient le même nombre de pommes.','Les pommes données quittent la réserve.'],unit:'pommes'},
  {text:'À la bibliothèque, il y a 245 albums et 178 romans. Les élèves empruntent 96 de ces livres.',
    questions:['Combien de livres y avait-il au début ?','Combien en reste-t-il sur les étagères ?'],numbers:[245,178,96],ops:['+','−'],
    hints:['Réunis les deux collections.','Les livres empruntés ne sont plus sur place.'],unit:'livres'},
  {text:'La boulangère prépare 80 biscuits. Elle en garde 8 et répartit les autres dans 6 sachets identiques.',
    questions:['Combien de biscuits doit-elle répartir ?','Combien y en a-t-il par sachet ?'],numbers:[80,8,6],ops:['−','÷'],
    hints:['Retire les biscuits mis de côté.','Partage équitablement entre six sachets.'],unit:'biscuits par sachet'},
  {text:'Le club commande 7 lots de 35 balles. Il reste déjà 48 balles dans le local.',
    questions:['Combien de balles sont commandées ?','Quel sera le stock après livraison ?'],numbers:[7,35,48],ops:['×','+'],
    hints:['Les sept lots sont identiques.','Réunis les anciennes balles et les nouvelles.'],unit:'balles'},
  {text:'Deux écoles donnent 126 et 114 plants. La ville les répartit également dans 8 jardins.',
    questions:['Combien de plants la ville reçoit-elle ?','Combien chaque jardin reçoit-il de plants ?'],numbers:[126,114,8],ops:['+','÷'],
    hints:['Réunis les dons.','Les huit jardins reçoivent la même quantité.'],unit:'plants par jardin'},
  {text:'Une imprimerie a 10 000 feuilles. Elle en utilise 2 475 le matin puis 3 650 l’après-midi.',
    questions:['Combien reste-t-il de feuilles à midi ?','Combien en reste-t-il le soir ?'],numbers:[10000,2475,3650],ops:['−','−'],
    hints:['Retire uniquement les feuilles du matin.','Pars de la quantité à midi et enlève les feuilles utilisées ensuite.'],unit:'feuilles'}
];
export const signs:Sign[]=['+','−','×','÷'];
export function calculation(p:Problem,part:number){
  const [x,y,z]=p.numbers;
  function apply(a:number,b:number,op:Sign){return op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;}
  const a=part?apply(x,y,p.ops[0]):x,b=part?z:y,op=p.ops[part];
  const result=apply(a,b,op);
  return {a,b,op,result,equation:[a,op,b,'=',result].join(' ')};
}
export function matches(raw:string,n:number){return /^\d+$/.test(raw.trim())&&Number(raw)===n;}
// All dimensions are in millimetres on the illustrated scale.
export const lengths=[20,40,30,25,43,57];
export const offsets=[10,-10,20,-20,10,-10];
export function measurement(step:number){
  const mm=lengths[step],unit=step<2?'cm':'mm';
  return {mm,unit,answer:unit==='cm'?mm/10:mm};
}
export const figures=[
  {name:'un carré de côté 2',a:2,b:2},
  {name:'un rectangle de côtés 3 et 2',a:3,b:2},
  {name:'un triangle rectangle dont les côtés de l’angle droit mesurent 3 et 2',a:3,b:2,triangle:true},
  {name:'un carré de côté 3',a:3,b:3},
  {name:'un rectangle de côtés 4 et 1',a:4,b:1},
  {name:'un triangle rectangle dont les côtés de l’angle droit mesurent 4 et 3',a:4,b:3,triangle:true}
];
export const pointName=(i:number)=>'ABCDE'[i%5]+(1+Math.floor(i/5));
export function geometryHint(step:number,points:number[]){
  const {a,b,triangle}=figures[step],n=triangle?3:4;
  if(points.length!==n||new Set(points).size!==n||points.some(p=>!Number.isInteger(p)||p<0||p>=25))
    return 'Choisis '+n+' sommets différents dans l’ordre du contour.';
  const sides=points.map((p,j)=>{
    const q=points[(j+1)%n];
    return (p%5-q%5)**2+(Math.floor(p/5)-Math.floor(q/5))**2;
  });
  const expected=triangle?[a*a,b*b,a*a+b*b]:[a*a,b*b,a*a,b*b];
  const sorted=(v:number[])=>[...v].sort((x,y)=>x-y).join(',');
  if(sorted(sides)!==sorted(expected))return 'Compte les intervalles entre les points. Les côtés de l’angle droit doivent mesurer '+a+' et '+b+'.';
  if(!triangle){
    for(let i=0;i<4;i++){
      const p=points[i],q=points[(i+2)%4];
      if((p%5-q%5)**2+(Math.floor(p/5)-Math.floor(q/5))**2!==a*a+b*b)
        return 'Vérifie les quatre angles droits et suis le contour sans croiser les côtés.';
    }
  }
  return '';
}
