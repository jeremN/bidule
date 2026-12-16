export const topics=['Les bandes décimales','La papeterie','Le jardin quadrillé','Les tracés guidés'];
export const fractions=[[3,10],[1,2],[3,4],[7,100],[42,100],[13,10]];
export const places=['unité','dixième','centième'];
export function decimal(cents:number){
  return (cents/100).toFixed(2).replace('.',',').replace(/0$/,'').replace(/,0$/,'');
}
export function parseDecimal(raw:string){
  const m=/^(\d{1,5})(?:[,.](\d{1,2}))?$/.exec(raw.trim());
  return m?Number(m[1])*100+Number((m[2]||'').padEnd(2,'0')):null;
}
export function fractionHint(step:number,value:number,raw:string){
  const [a,b]=fractions[step],target=100*a/b;
  if(value!==target)return (value<target?'Colorie davantage. ':'Retire des cases. ')+
    (b===100?'Une case vaut un centième.':'Une part de cette fraction vaut '+100/b+' cases sur cent.');
  if(parseDecimal(raw)!==target)return 'Le dessin est juste. Après la virgule, écris les dixièmes puis les centièmes.';
  return '';
}
export const signs=['+','−','×','÷'];
export const shop=[
  {text:'Un carnet coûte 2,35 € et un crayon 0,80 €. Quel est le prix des deux articles ?',a:235,b:80,op:0,hint:'Réunis les deux prix. Tu peux calculer en centimes.'},
  {text:'Je paie 4,75 € avec un billet de 10 €. Quelle monnaie doit-on me rendre ?',a:1000,b:475,op:1,hint:'Retire le prix de la somme donnée.'},
  {text:'Un pinceau coûte 1,25 €. Combien coûtent quatre pinceaux ?',a:125,b:4,op:2,hint:'Chaque pinceau coûte 125 centimes. Répète ce prix quatre fois.'},
  {text:'Cinq pochettes identiques coûtent 7,50 € en tout. Combien coûte une pochette ?',a:750,b:5,op:3,hint:'Répartis les 750 centimes en cinq parts égales.'},
  {text:'Je prends un album à 12,90 € et un stylo à 3,45 €. Combien dois-je payer ?',a:1290,b:345,op:0,hint:'Aligne les virgules. Pense à échanger 100 centimes contre un euro.'},
  {text:'Un rouleau de papier coûte 8,60 €. Je bénéficie de 1,95 € de réduction. Quel est le nouveau prix ?',a:860,b:195,op:1,hint:'Enlève 2 euros puis rends les 5 centimes retirés en trop.'}
];
export function price(i:number){
  const {a,b,op}=shop[i];
  return [a+b,a-b,a*b,a/b][op];
}
export const gardens=[
  {w:4,h:3,area:false},{w:4,h:3,area:true},{w:5,h:5,area:false},
  {w:5,h:5,area:true},{w:6,h:4,area:false},{w:6,h:4,area:true}
];
export function garden(i:number){
  const {w,h,area}=gardens[i];
  const parts=area?Array.from({length:h},()=>w):[w,h,w,h];
  return {w,h,area,parts,answer:parts.reduce((s,n)=>s+n,0),unit:area?'m²':'m'};
}
export const drawings=[
  {name:'Un rectangle',points:[0,3,13,10],instructions:['Commence en A1.','Avance de 3 intervalles vers la droite.','Descends de 2 intervalles.','Place le dernier sommet sur la verticale de A1.']},
  {name:'Un carré',points:[21,6,9,24],instructions:['Pars de B5.','Monte de 3 intervalles.','Va vers la droite de la même longueur.','Complète le carré.']},
  {name:'Un triangle rectangle',points:[4,24,21],instructions:['Pars de E1.','Trace un côté vertical de 4 unités vers le bas.','À angle droit, va de 3 unités à gauche.']},
  {name:'Un triangle isocèle',points:[20,24,2],instructions:['Pars de A5.','Trace la base horizontale jusqu’en E5.','Sur la première ligne, choisis le point à égale distance des deux extrémités.']},
  {name:'Un carré sur la pointe',points:[2,14,22,10],instructions:['Place le premier sommet au milieu de la ligne du haut.','Place le suivant au milieu de la colonne de droite.','Place le troisième à la verticale du premier, tout en bas.','Termine le carré par le milieu de la colonne de gauche.']},
  {name:'Une maison symétrique',points:[21,6,2,8,23],instructions:['Pars de B5.','Monte de 3 unités.','Place la pointe du toit en C1.','Place le symétrique de B2 par rapport à la colonne C.','Place le symétrique de B5 par rapport à la même colonne.']}
];
export function drawHint(step:number,points:number[]){
  const d=drawings[step];
  const i=d.points.findIndex((p,j)=>points[j]!==p);
  return i<0?(points.length===d.points.length?'':'Retire les sommets en trop.'):'Sommet '+(i+1)+' · '+d.instructions[i];
}
