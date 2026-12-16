export type Stock={tens:number;ones:number};
export type Task={stock:Stock;goal:number;change:number;prompt:string;help:string;story?:string};
export const tracks=['Les dizaines','Je compose','Je calcule','Au verger'];
export const moves=['Ajouter 10','Ajouter 1','Retirer 10','Retirer 1','Grouper','Défaire'];
export const total=(s:Stock)=>10*s.tens+s.ones;
export const stockOf=(n:number):Stock=>({tens:Math.floor(n/10),ones:n%10});
export const quantity=(n:number,noun:string)=>n+' '+noun+(n>1?'s':'');
export function describe(s:Stock){
  return quantity(s.tens,'dizaine')+' et '+quantity(s.ones,'unité');
}
export function equation(t:Task){
  return total(t.stock)+(t.change<0?' − ':' + ')+Math.abs(t.change);
}
function calculation(start:number,change:number,story?:string,help?:string):Task{
  const action=change>0?'Ajoute':'Retire';
  return {stock:stockOf(start),goal:start+change,change,story,
    prompt:story||'Pars de '+start+'. '+action+' '+quantity(Math.abs(change),'pomme')+'.',
    help:help||action+' '+describe(stockOf(Math.abs(change)))+'.'};
}
export const problems:Task[][]=[
  [10,14,20,37,100].map(goal=>({
    stock:{tens:Math.max(0,Math.floor(goal/10)-1),ones:goal%10+10},goal,change:0,
    prompt:'Range dix pommes dans une caisse. Combien y en a-t-il en tout ?',
    help:'Une caisse contient dix pommes. Grouper ne change pas le total.'
  })),
  [12,30,46,71,99].map(goal=>({
    stock:stockOf(0),goal,change:goal,prompt:'Prépare '+goal+' pommes avec des caisses de dix et des pommes seules.',
    help:'Il te faut '+describe(stockOf(goal))+'.'
  })),
  [calculation(14,3),calculation(28,5),calculation(40,-6),calculation(57,-23),calculation(76,24)],
  [
    calculation(8,4,'Le piaf a 8 pommes. Il en cueille 4. Combien en a-t-il maintenant ?','Les pommes cueillies rejoignent les premières.'),
    calculation(16,-7,'Sur 16 pommes, le piaf en donne 7. Combien lui en reste-t-il ?','Les pommes offertes quittent le panier.'),
    calculation(25,13,'Le panier rouge contient 25 pommes et le jaune 13. Combien y en a-t-il en tout ?','Réunis les deux paniers.'),
    calculation(42,-18,'Il faut 42 pommes pour le goûter. Il y en a déjà 18. Combien en manque-t-il ?','Pars de 42 et enlève celles qui sont déjà là.'),
    calculation(65,-20,'Mila a 65 pommes. Le piaf en a 20 de moins. Combien en a-t-il ?','Pars de la récolte de Mila et enlève la différence.')
  ]
];
export function move(s:Stock,i:number):Stock|null{
  const delta=[[1,0],[0,1],[-1,0],[0,-1],[1,-10],[-1,10]][i];
  if(!delta)return null;
  const next={tens:s.tens+delta[0],ones:s.ones+delta[1]};
  return next.tens<0||next.ones<0||next.ones>19||total(next)>100?null:next;
}
export function ready(t:Task,s:Stock){return total(s)===t.goal&&s.ones<10;}
export function allowed(track:number,t:Task,s:Stock,i:number){
  const next=move(s,i);
  if(!next)return false;
  if(i>=4||track===1)return true;
  if(track===0)return false;
  const delta=total(next)-total(s);
  return Math.sign(delta)===Math.sign(t.change)&&Math.abs(delta)<=Math.abs(t.goal-total(s));
}
export function advice(t:Task,s:Stock){
  const left=t.goal-total(s);
  if(s.ones>=10&&(left>=0||left<=-10))return 4;
  if(left===0)return -1;
  if(left>=10)return 0;
  if(left>0)return 1;
  if(left<=-10)return 2;
  return s.ones?3:5;
}
export function choices(n:number){
  const values=[n,n>=10?n-10:n+10,n===100?99:n+1];
  const offset=n%3;
  return values.slice(offset).concat(values.slice(0,offset));
}
export function mathStep(raw:string|null){return raw&&/^[0-5]$/.test(raw)?Number(raw):0;}
