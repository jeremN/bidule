import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {Beads,Biscuit} from '../components/AbacusArt';
import {actionLabel,amount,buildNumbers,checkFraction,digits,equalShare,exchange,groups,levels,mathsProgress,operations,places,plan,slices,topics} from '../components/ce1Maths';

export const Route=createFileRoute('/ce1-maths')({
  head:()=>({meta:[{title:'Bidule · Maths au CE1'}]}),
  validateSearch:(s:Record<string,unknown>):{atelier:number}=>{
    const n=Number(s.atelier);
    return {atelier:Number.isInteger(n)&&topics[n-1]?n:1};
  },
  component:Maths
});

function Maths(){
  const {atelier}=Route.useSearch();
  return <Lesson key={atelier} topic={atelier-1}/>;
}

function Lesson({topic}:{topic:number}){
  useAtlasVoice();
  const key='ce1.math.'+topic;
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    const saved=mathsProgress(read(key));
    reach(saved);go(saved===levels?0:saved);enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french ce-maths">
    <nav className="game-nav"><Link className="engins-link" to="/ce1" hash="maths">‹ Mon CE1</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?topics[topic]:'Mathématiques'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {Array.from({length:levels},(_,i)=><button key={i} aria-label={'Exercice '+(i+1)} aria-current={step===i?'step':undefined}
        disabled={!loaded||i>best} onClick={()=>go(i)}>{i+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} topic={topic} step={step} success={success} next={()=>go(step+1)}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({topic,step,success,next}:{topic:number;step:number;success:()=>void;next:()=>void}){
  const [done,finish]=useState(false);
  const [message,tell]=useState('');
  function explain(text:string){tell(text);say(text);}
  function win(text:string){finish(true);success();explain(text);}
  const props={step,done,win,explain,clear:()=>tell('')};
  return <section className="cp-sheet">
    {topic===0?<Build {...props}/>:topic===1?<Calculate {...props}/>:topic===2?<Share {...props}/>:<Fraction {...props}/>}
    <p role="status">{message}</p>
    {done&&(step<levels-1?<button className="engins-link" onClick={next}>Suite →</button>:
      topic<topics.length-1?<Link className="engins-link" to="/ce1-maths" search={{atelier:topic+2}}>Atelier suivant →</Link>:
        <Link className="engins-link" to="/ce1" hash="maths">Retour au CE1</Link>)}
  </section>;
}

type Props={step:number;done:boolean;win:(s:string)=>void;explain:(s:string)=>void;clear:()=>void};

function Prompt({text}:{text:string}){
  useEffect(()=>say(text),[text]);
  return <div className="cp-order"><strong>{text}</strong><Replay text={text}/></div>;
}

function Rack({row,adjust}:{row:number[];adjust?:(i:number,n:number)=>void}){
  return <div className="abacus">{[3,2,1,0].map(i=><div key={i}>
    <span>{places[i]}</span><Beads index={i} n={row[i]}/><b>{row[i]}</b>
    {adjust&&i<3&&<>
      <button aria-label={'Ajouter '+10**i} disabled={row[i]===10||amount(row)+10**i>1000} onClick={()=>adjust(i,1)}>+</button>
      <button aria-label={'Retirer '+10**i} disabled={!row[i]} onClick={()=>adjust(i,-1)}>−</button>
    </>}
  </div>)}</div>;
}

function Build({step,done,win,explain,clear}:Props){
  const goal=buildNumbers[step];
  const [row,show]=useState(()=>digits(0));
  const group=row.lastIndexOf(10);
  function advice(){
    if(group>=0)return explain(actionLabel({kind:'group',index:group,count:1})+'.');
    if(row[3]&&goal!==1000)return explain('Choisis Repartir pour retrouver un boulier vide.');
    if(goal===1000&&!row[3])return explain(row[0]||row[1]?'Retire les unités et les dizaines pour préparer dix centaines.':'Prépare dix centaines puis échange-les contre un millier.');
    const i=[3,2,1,0].find(j=>row[j]!==digits(goal)[j]);
    explain(i===undefined?'Tu peux vérifier.':'Regarde la colonne des '+places[i]+'. Il faut y placer le chiffre '+digits(goal)[i]+'.');
  }
  return <>
    <Prompt text={'Compose '+goal+' sur le boulier.'}/>
    <Rack row={row} adjust={done?undefined:(i,n)=>{clear();show(row.map((v,k)=>k===i?v+n:v));}}/>
    {!done&&<>
      {group>=0&&<button className="engins-link" onClick={()=>{show(exchange(row,group)!);clear();}}>Grouper 10 {places[group]}</button>}
      <div className="block-tools">
        <button onClick={advice}>Indice</button>
        <button onClick={()=>{show(digits(0));clear();}}>Repartir</button>
        <button onClick={()=>amount(row)===goal&&group<0?win(goal===1000?'Dix centaines font un millier !':goal+' = '+row.map((n,i)=>n*10**i).filter(Boolean).reverse().join(' + ')):advice()}>Vérifier</button>
      </div>
    </>}
  </>;
}

function Answer({goal,win,explain,clear,label}:{goal:number;label:string}&Pick<Props,'win'|'explain'|'clear'>){
  const [input,write]=useState('');
  return <form className="ce-answer" onSubmit={e=>{e.preventDefault();
    if(input.trim()===String(goal))win(label+' '+goal+'.');
    else explain('Vérifie ton comptage puis réessaie.');
  }}>
    <label>{label}<input aria-label="Ma réponse" inputMode="numeric" autoComplete="off" maxLength={4} value={input} onChange={e=>{write(e.target.value);clear();}}/></label>
    <button className="engins-link">Vérifier</button>
  </form>;
}

function Calculate({step,done,win,explain,clear}:Props){
  const {a,b,sign,text}=operations[step];
  const steps=plan(a,b,sign),goal=a+sign*b;
  const [index,advance]=useState(0);
  const [chosen,select]=useState(step<3);
  const current=steps[index],action=current?.action;
  const eq=a+(sign===1?' + ':' − ')+b+' =';
  const swap=action?.kind==='split'||action?.kind==='group';
  const options=action?[0,1,2].map(n=>({...action,index:n})):[];
  return <>
    <Prompt text={text}/>
    {!chosen?<div className="block-tools">{[1,-1].map(n=>
      <button key={n} onClick={()=>{
        if(sign===n){select(true);clear();}
        else explain(sign===1?'Les deux quantités se réunissent.':'Une partie des passagers quitte le train.');
      }}>{n===1?'Additionner':'Soustraire'}</button>)}</div>:<>
      <div className="cp-equation">{eq} {done?goal:'?'}</div>
      <Rack row={current?.before??digits(goal)}/>
      {!done&&(action?<><p>{swap?(sign===1?'Une colonne déborde. Quel échange faut-il faire ?':'Pas assez de boules dans une colonne. Quel échange faire ?'):
        'Il faut encore '+(sign===1?'ajouter ':'retirer ')+Math.abs(goal-amount(current.before))+'. Commence par le chiffre non nul le plus à droite.'}</p>
        <div className="ce-options">{options.map((option,i)=>
          <button key={i} onClick={()=>{
            if(action.index!==option.index){explain('Vérifie la colonne. '+actionLabel(action)+'.');return;}
            advance(index+1);
            const confirmation=action.kind==='group'?'Tu as regroupé dix boules.':
              action.kind==='split'?'Tu as fait un échange.':
              'Tu as '+(sign===1?'ajouté ':'retiré ')+action.count*10**action.index+'.';
            explain(confirmation+(index+1===steps.length?' Lis le résultat sur le boulier.':''));
          }}>{actionLabel(option)}</button>)}</div>
        <button className="engins-link" onClick={()=>explain(actionLabel(action)+'.')}>Indice</button></>:
        <Answer label="Résultat" goal={goal} win={()=>win(eq+' '+goal+'.')} explain={explain} clear={clear}/>)}
    </>}
  </>;
}

function Share({step,done,win,explain,clear}:Props){
  const {plates,each}=groups[step],total=plates*each,divide=step>=3;
  const [piles,set]=useState<number[]>(()=>Array(plates).fill(0));
  const [remove,toggle]=useState(false);
  const left=total-piles.reduce((a,b)=>a+b,0);
  const ready=equalShare(piles,each);
  return <>
    <Prompt text={divide?'Partage '+total+' biscuits à parts égales entre '+plates+' enfants.':
      'Pose '+each+' biscuits dans chacune des '+plates+' assiettes.'}/>
    {divide&&!ready&&<p>Biscuits à distribuer · {left}</p>}
    <div className="cookie-plates">{piles.map((n,i)=><button key={i} disabled={done||ready} aria-label={'Assiette '+(i+1)}
      onClick={()=>{
        if(remove&&!n){explain('Cette assiette est vide.');return;}
        if(!remove&&(!left||n>=6)){explain('Retire un biscuit de l’assiette la plus remplie.');return;}
        const updated=piles.map((q,j)=>j===i?q+(remove?-1:1):q);
        set(updated);
        if(!remove&&left===1&&!equalShare(updated,each))explain('Les assiettes sont inégales. Retire un biscuit de la plus remplie.');
        else clear();
      }}>
      {Array.from({length:n},(_,k)=><Biscuit key={k}/>)}{!n&&<span>+</span>}
    </button>)}</div>
    {!done&&(ready?<Answer label={divide?'Pour chaque enfant':'En tout'} goal={divide?each:total}
      win={()=>win(plates+' × '+each+' = '+total+'. Chaque assiette contient '+each+' biscuits.')} explain={explain} clear={clear}/>:
      <div className="block-tools">
        <button onClick={()=>{toggle(!remove);clear();}}>{remove?'Ajouter':'Retirer'}</button>
        <button onClick={()=>explain('Fais un tour en donnant un biscuit à chacun, puis recommence.')}>Indice</button>
        <button onClick={()=>{set(piles.map(()=>0));toggle(false);clear();}}>Repartir</button>
      </div>)}
  </>;
}

function Fraction({step,done,win,explain,clear}:Props){
  const {parts,take,label}=slices[step];
  const [cuts,cut]=useState(0);
  const [picked,mark]=useState<number[]>([]);
  const [top,num]=useState(''),[bottom,den]=useState('');
  return <>
    <Prompt text={'Partage la tablette en '+parts+' parts égales. Colorie '+(take===1?'une part':take+' parts')+'.'}/>
    {!cuts?<div className="block-tools">{[2,3,4,5].map(n=>
      <button key={n} onClick={()=>{if(n!==parts)explain('Cherche le nombre de parts demandé.');else{cut(n);clear();}}}>{n} parts</button>)}</div>:null}
    <div className="chocolate">
      {!cuts?<span/>:Array.from({length:cuts},(_,i)=><button key={i} disabled={done}
        aria-label={'Part '+(i+1)} aria-pressed={picked.includes(i)}
        onClick={()=>{clear();mark(picked.includes(i)?picked.filter(n=>n!==i):[...picked,i]);}}/>)}
    </div>
    {!done&&cuts>0&&(picked.length===take?
      <form className="fraction-entry" onSubmit={e=>{
        e.preventDefault();const issue=checkFraction(top,bottom,take,parts);
        if(issue)explain(issue);else win('Tu as colorié '+label+' de la tablette.');
      }}>
        <span>Écris la fraction coloriée</span>
        <div><input aria-label="Numérateur" autoComplete="off" inputMode="numeric" maxLength={1} value={top} onChange={e=>{num(e.target.value);clear();}}/>
          <input aria-label="Dénominateur" autoComplete="off" inputMode="numeric" maxLength={1} value={bottom} onChange={e=>{den(e.target.value);clear();}}/></div>
        <button className="engins-link">Vérifier</button>
      </form>:<p>{picked.length>take?'Touche une part colorée pour la retirer.':'Touche les parts à colorier.'}</p>)}
    {!done&&<button className="engins-link" onClick={()=>explain('En haut, les parts colorées. En bas, toutes les parts égales de la tablette.')}>Indice</button>}
    {done&&<div className="cp-equation">{take}/{parts} · {label}</div>}
  </>;
}
