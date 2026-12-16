export const topics=['Le boulier','Calculs et problèmes','Les biscuits','Mes fractions'];
export const places=['unités','dizaines','centaines','milliers'];
export const colors=['#ffc941','#6bd7ff','#fa817a','#9fe3a7'];
export const levels=6;
export const buildNumbers=[132,205,470,609,831,1000];
export const operations=[
  {a:134,b:23,sign:1,text:'Calcule 134 + 23.'},
  {a:246,b:38,sign:1,text:'Calcule 246 + 38.'},
  {a:302,b:17,sign:-1,text:'Calcule 302 − 17.'},
  {a:175,b:146,sign:1,text:'La bibliothèque a 175 albums. Elle reçoit 146 nouveaux albums. Combien en a-t-elle maintenant ?'},
  {a:430,b:128,sign:-1,text:'Le train transporte 430 passagers. À la gare, 128 descendent. Combien en reste-t-il ?'},
  {a:785,b:215,sign:1,text:'Le club a récolté 785 bouchons lundi et 215 mardi. Combien en a-t-il récolté en tout ?'}
];
export const groups=[
  {plates:2,each:3},{plates:3,each:4},{plates:5,each:2},
  {plates:3,each:3},{plates:4,each:4},{plates:5,each:5}
];
export const slices=[
  {parts:2,take:1,label:'un demi'},{parts:3,take:1,label:'un tiers'},
  {parts:4,take:1,label:'un quart'},{parts:4,take:3,label:'trois quarts'},
  {parts:3,take:2,label:'deux tiers'},{parts:5,take:3,label:'trois cinquièmes'}
];
export function mathsProgress(raw:string|null){return raw&&/^[1-6]$/.test(raw)?Number(raw):0;}
export function digits(value:number){return places.map((_,i)=>Math.floor(value/10**i)%10);}
export function amount(row:number[]){return row.reduce((sum,n,i)=>sum+n*10**i,0);}
export function exchange(row:number[],i:number,split=false){
  if(i<0||i>=row.length-1||!Number.isInteger(i))return null;
  if(split?(row[i+1]<1||row[i]>9):row[i]<10)return null;
  return row.map((n,j)=>n+(split?-1:1)*(j===i?-10:j===i+1?1:0));
}
export type Action={kind:'split'|'group'|'add'|'take';index:number;count:number};
export function plan(a:number,b:number,sign:number){
  const steps:{before:number[];action:Action;after:number[]}[]=[];
  let row=digits(a);
  function push(kind:Action['kind'],index:number,count=1){
    const changed=kind==='split'||kind==='group'?exchange(row,index,kind==='split'):
      row.map((n,i)=>i===index?n+sign*count:n);
    if(!changed)throw Error('Échange impossible');
    steps.push({before:row,action:{kind,index,count},after:changed});
    row=changed;
  }
  for(const [i,n] of digits(b).entries()){
    if(!n)continue;
    if(sign<0&&row[i]<n){
      let j=i+1;
      while(j<row.length&&!row[j])j++;
      for(;j>i;j--)push('split',j-1);
    }
    push(sign>0?'add':'take',i,n);
    for(let j=i;row[j]>=10;j++)push('group',j);
  }
  return steps;
}
export function actionLabel({kind,index,count}:Action){
  const small=places[index],large=places[index+1]?.slice(0,-1);
  if(kind==='split')return 'Défaire '+(index===2?'un ':'une ')+large+' en 10 '+small;
  if(kind==='group')return 'Grouper 10 '+small+' en '+(index===2?'un ':'une ')+large;
  return (kind==='add'?'Ajouter ':'Retirer ')+count+' '+(count===1?small.slice(0,-1):small);
}
export function equalShare(piles:number[],n:number){
  return piles.length>0&&piles.every(v=>v===n);
}
export function checkFraction(top:string,bottom:string,take:number,parts:number){
  if(bottom!==String(parts))return 'En bas, écris le nombre total de parts égales.';
  if(top!==String(take))return 'En haut, écris le nombre de parts colorées.';
  return '';
}
