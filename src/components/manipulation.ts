export type Task = 'basket' | 'snack' | 'height' | 'train';
export type Round = {game:Task; target:number[]; options:number[]; prompt:string};

function mix(values:number[]) {
  const result = [...values];
  for (let i=result.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}

export const cargo = ['rond rouge','triangle jaune','carré bleu'];
export const quantities = ['','une pomme','deux pommes','trois pommes','quatre pommes'];

export function rounds(game:Task, hard:boolean):Round[] {
  return mix([1,2,3]).map((n,i)=>{
    const options = hard ? [0,1,2] : [0,2];
    switch(game) {
      case 'basket': {
        const amount=hard ? n+1 : n;
        return {game,target:Array(amount).fill(0),options:[],prompt:'Mets '+quantities[amount]+' dans le panier.'};
      }
      case 'snack': {
        const birds=Array.from({length:i+(hard?2:1)},(_,k)=>k);
        return {game,target:birds,options:birds,prompt:'Donne un biscuit à chaque piaf.'};
      }
      case 'height': {
        const reverse = hard && i===1;
        return {game,target:reverse?[...options].reverse():options,options:mix(options),
          prompt:reverse?'Du plus grand au plus petit !':'Du plus petit au plus grand !'};
      }
      case 'train': {
        const [a,b,c]=mix([0,1,2]);
        const target = hard ? [[a,b,c],[a,a,b,c],[a,b,c,b]][i] : [[a,b],[a,b,a],[a,a,b]][i];
        return {game,target,options:mix(hard?[a,b,c]:[a,b]),prompt:'Charge le train comme le modèle.'};
      }
    }
  });
}

export function feedback({game,target}:Round, placed:number[]) {
  const diff = target.length-placed.length;
  if (game==='basket') return diff>0 ? 'Ajoute encore une pomme.' : diff<0 ? 'Enlève une pomme.' : '';
  if (game==='snack') return target.every(i=>placed.includes(i)) ? '' : 'Un piaf attend son biscuit.';
  const wrong=target.findIndex((value,i)=>value!==placed[i]);
  if (wrong<0) return '';
  if (game==='train') return 'Cherche le '+cargo[target[wrong]]+'.';
  return target[0]===0 ? 'Choisis le plus petit arbre qui reste.' : 'Choisis le plus grand arbre qui reste.';
}

export function comparisons(hard:boolean) {
  const values=hard?[1,2,3,4]:[1,2,3];
  const size=hard?3:2;
  const more=hard?[1,2,3]:[1,3];
  const less=hard?[2,3,4]:[1,2];
  const equal=mix(values).slice(0,size);
  return [
    {prompt:'Où y a-t-il le plus de pommes ?',options:mix(more),target:Math.max(...more),model:null,
      clue:'Cherche la rangée la plus remplie.'},
    {prompt:'Où y a-t-il le moins de pommes ?',options:mix(less),target:Math.min(...less),model:null,
      clue:'Cherche la rangée avec le plus de places vides.'},
    {prompt:'Trouve autant de pommes que sur le plateau jaune.',options:mix(equal),target:equal[0],model:equal[0],
      clue:'Cherche la rangée avec le même nombre de pommes.'}
  ];
}

export function additions(hard:boolean) {
  const sums=hard?[[1,2],[2,2],[3,1]]:[[1,1],[1,2],[2,1]];
  return mix([0,1,2]).map(i=>{
    const [start,extra]=sums[i];
    const total=start+extra;
    const others=mix((hard?[1,2,3,4]:[1,2,3]).filter(n=>n!==total));
    return {start,extra,total,options:mix([total,...others.slice(0,hard?2:1)])};
  });
}
