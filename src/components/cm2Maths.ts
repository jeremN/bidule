export const topics=['Les proportions','Les rubans','Le calcul décimal','Le bureau de contrôle'];
export const ratios=[
  {text:'Pour 4 personnes, il faut 250 g de farine. Combien pour 6 personnes ?',name:'Personnes',a:4,b:250,unit:'g'},
  {text:'6 carnets identiques coûtent 15 €. Quel est le prix de 9 carnets ?',name:'Carnets',a:6,b:15,unit:'€'},
  {text:'Pour 8 pots identiques, on utilise 600 g de terre. Combien pour 12 pots ?',name:'Pots',a:8,b:600,unit:'g'},
  {text:'Une machine remplit 48 bouteilles en 4 minutes à débit constant. Combien en 10 minutes ?',name:'Minutes',a:4,b:48,unit:'bouteilles',factor:2},
  {text:'Pour 10 fanions identiques, il faut 350 cm de fil. Combien pour 25 fanions ?',name:'Fanions',a:10,b:350,unit:'cm',factor:2},
  {text:'Pour 12 crêpes, il faut 0,6 litre de lait. Combien de litres pour 30 crêpes ?',name:'Crêpes',a:12,b:.6,unit:'L',factor:2}
];
export const methods=['Passer par 1','Prendre la moitié'];
export function ratioPlan(i:number,method:number){
  const {a,b,factor=1}=ratios[i],target=a*factor+a/2,divider=method?2:a;
  const mid=Math.round(100*b/divider)/100;
  const result=Math.round(100*b*target/a)/100;
  const reason=method?'J’ajoute la moitié de la quantité de départ à '+(factor===1?'cette quantité.':'son double.'):
    'Je multiplie la quantité pour un par '+target+'.';
  return {target,mid,result,divider,column:a/divider,reason,
    equation:method?(factor===2?'2 × ':'')+fmt(b)+' + '+fmt(mid):fmt(mid)+' × '+target};
}
export function fmt(n:number){return String(n).replace('.',',');}
export function thousandths(raw:string){
  const m=/^(\d{1,5})(?:[,.](\d{1,3}))?$/.exec(raw.trim());
  return m?Number(m[1])*1000+Number((m[2]||'').padEnd(3,'0')):null;
}
export function matches(raw:string,n:number){return thousandths(raw)===Math.round(n*1000);}

export const ribbons=[
  [1,4,2,4,1],[5,6,2,6,-1],[1,2,1,4,1],[3,4,1,2,-1],[2,5,7,10,1],[5,4,3,8,-1]
];
export function ribbon(i:number){
  const [a,b,c,d,sign]=ribbons[i],den=Math.max(b,d);
  const x=a*den/b,y=c*den/d;
  return {a,b,c,d,sign:sign===1?'+':'−',den,x,y,answer:x+sign*y};
}
export const decimals=[
  {expr:'2,75 + 0,8',answer:3.55,parts:['2,750','0,800'],why:'Les huit dixièmes représentent 800 millièmes.'},
  {expr:'5 − 1,375',answer:3.625,parts:['5,000','1,375'],why:'Écris 5 sous la forme 5,000 pour poser la soustraction.'},
  {expr:'0,406 × 10',answer:4.06,parts:['0,406'],why:'Chaque chiffre prend une valeur dix fois plus grande. Le 4 passe aux unités.'},
  {expr:'32,5 ÷ 100',answer:.325,parts:['32,500'],why:'Chaque chiffre prend une valeur cent fois plus petite. Le 3 passe aux dixièmes.'},
  {expr:'1,25 × 6',answer:7.5,parts:['1,250'],why:'Six fois 125 centièmes donnent 750 centièmes.'},
  {expr:'7,2 ÷ 4',answer:1.8,parts:['7,200'],why:'Partage 72 dixièmes en quatre parts égales.'}
];
export function estimate(i:number){
  const answer=decimals[i].answer;
  return answer<1?0:answer<4?1:2;
}
export const ranges=['Moins de 1','De 1 à moins de 4','4 ou plus'];
export const plans=[
  {name:'Carré de côté 3, parallèle au quadrillage',points:[0,3,18,15],index:2,wrong:13,
    reasons:['Les quatre côtés ont la même longueur et les angles sont droits.','Deux côtés de même longueur suffisent.'],key:0,hint:'Le troisième sommet doit être sous D1, à la hauteur de A4.'},
  {name:'Rectangle de largeur 4 et de hauteur 2',points:[5,9,19,15],index:3,wrong:20,
    reasons:['Le côté gauche doit être plus long que le droit.','Les côtés opposés ont même longueur et les quatre angles sont droits.'],key:1,hint:'Compare la hauteur du côté gauche à celle du côté droit.'},
  {name:'Triangle rectangle en B4, côtés de l’angle droit de 2 et 3 unités',points:[6,16,19],index:0,wrong:7,
    reasons:['La pointe doit être en haut à droite.','Le côté qui rejoint B4 doit être perpendiculaire au segment horizontal.'],key:1,hint:'Remonte de deux unités à partir de B4.'},
  {name:'Triangle isocèle de base A5–E5 et de hauteur 4',points:[20,24,2],index:2,wrong:3,
    reasons:['Le sommet se trouve à égale distance des deux extrémités de la base.','La base et les deux autres côtés doivent avoir la même longueur.'],key:0,hint:'Repère le milieu de la base, puis remonte de quatre unités.'},
  {name:'Carré dont les diagonales mesurent 4 et se croisent en C3',points:[2,14,22,10],index:1,wrong:13,
    reasons:['Le sommet de droite doit toucher la colonne D.','Les diagonales se coupent en leur milieu et ont la même longueur.'],key:1,hint:'De C3, compte deux unités vers la droite.'},
  {name:'Maison symétrique par rapport à la colonne C, avec deux murs verticaux de 3 unités',points:[21,6,2,8,23],index:3,wrong:9,
    reasons:['Les deux sommets en haut des murs doivent être à la même distance de l’axe.','Les deux murs doivent se trouver du même côté de l’axe.'],key:0,hint:'Observe le symétrique de B2 de l’autre côté de C.'}
];
export function initialPlan(i:number){
  const {points,index,wrong}=plans[i];
  return points.map((n,j)=>j===index?wrong:n);
}
export function repairHint(i:number,selected:number,position:number){
  const {points,index,hint}=plans[i];
  if(selected!==index)return 'Ce sommet est déjà bien placé. Observe les autres.';
  return points[index]===position?'':hint;
}
