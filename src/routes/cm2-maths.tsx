import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {levels,mathsProgress} from '../components/ce1Maths';
import {topics,fmt,ratios,ratioPlan,methods,matches,ribbon,decimals,estimate,ranges,plans,initialPlan,repairHint} from '../components/cm2Maths';
import {Tape} from '../components/CM2MathArt';
import {pointName} from '../components/ce2Maths';

export const Route=createFileRoute('/cm2-maths')({
  head:()=>({meta:[{title:'Bidule · Maths au CM2'}]}),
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
  const key='cm2.math.'+topic;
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
    <nav className="game-nav"><Link className="engins-link" to="/cm2" hash="maths">‹ Mon CM2</Link>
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
    {topic===0?<Ratio {...props}/>:topic===1?<Ribbon {...props}/>:topic===2?<Decimal {...props}/>:<Repair {...props}/>}
    <p role="status">{message}</p>
    {done&&(step<levels-1?<button className="engins-link" onClick={next}>Suite →</button>:
      topic<topics.length-1?<Link className="engins-link" to="/cm2-maths" search={{atelier:topic+2}}>Atelier suivant →</Link>:
        <Link className="engins-link" to="/cm2" hash="maths">Retour au CM2</Link>)}
  </section>;
}

type Props={step:number;done:boolean;win:(s:string)=>void;explain:(s:string)=>void;clear:()=>void};

function Prompt({text}:{text:string}){
  useEffect(()=>say(text),[text]);
  return <div className="cp-order"><strong>{text}</strong><Replay text={text}/></div>;
}

function Answer({unit,done,clear,check}:{unit:string;done:boolean;clear:()=>void;check:(raw:string)=>void}){
  const [raw,write]=useState('');
  return <form onSubmit={e=>{e.preventDefault();if(!done)check(raw);}}>
    <label className="ce-answer">Résultat
      <input inputMode="decimal" aria-label="Résultat" maxLength={8} value={raw} readOnly={done}
        onChange={e=>{write(e.target.value);clear();}}/>{unit}</label>
    {!done&&<button type="submit" className="engins-link">Vérifier</button>}
  </form>;
}

function Ratio({step,done,win,explain,clear}:Props){
  const [method,choose]=useState(0);
  const [stage,advance]=useState(0);
  const {text,a,b,name,unit}=ratios[step];
  const plan=ratioPlan(step,method);
  function check(raw:string){
    if(!matches(raw,stage===0?plan.mid:plan.result)){
      explain(stage===0?'Divise '+fmt(b)+' par '+plan.divider+'.':'Essaie ce calcul : '+plan.equation+'.');return;
    }
    advance(stage+1);clear();
  }
  return <>
    <Prompt text={text}/>
    <div className="block-tools ce-signs">{methods.map((s,i)=>
      <button key={i} aria-pressed={i===method} disabled={done} onClick={()=>{choose(i);advance(0);clear();}}>{s}</button>)}</div>
    <table className="cm-table"><tbody>
      <tr><th scope="row">{name}</th><td>{a}</td><td>{plan.column}</td><td>{plan.target}</td></tr>
      <tr><th scope="row">{unit}</th><td>{fmt(b)}</td><td>{stage?fmt(plan.mid):'?'}</td><td>{stage===2?fmt(plan.result):'?'}</td></tr>
    </tbody></table>
    {stage<2?<><p>Complète la colonne pour {stage?plan.target:plan.column}.</p>
      <Answer key={method+'-'+stage} unit={unit} done={done} clear={clear} check={check}/></>:<>
      <p>Quelle phrase décrit ta dernière opération ?</p>
      <div className="ce-options">{[step%2,1-step%2].map(n=>
        <button key={n} disabled={done} data-correct={done&&n===method} onClick={()=>n===method?
          win(plan.equation+' = '+fmt(plan.result)+' '+unit+'. Essaie aussi l’autre méthode sur papier.'):
          explain('Cette phrase correspond à l’autre méthode. Observe la colonne du milieu.')}>{ratioPlan(step,n).reason}</button>)}</div>
    </>}
  </>;
}

function Ribbon({step,done,win,explain,clear}:Props){
  const {a,b,c,d,sign,den,x,y,answer}=ribbon(step);
  const [size,select]=useState(0);
  const [parts,set]=useState(0);
  return <>
    <Prompt text={'Calcule '+a+'/'+b+' '+sign+' '+c+'/'+d+'. Choisis le plus petit dénominateur commun aux deux fractions écrites.'}/>
    <div className="cm-tapes">
      <b>{a}/{b}</b><Tape count={size===den?x:a} den={size===den?den:b} color="#6cd8bf"/>
      <b>{sign} {c}/{d}</b><Tape count={size===den?y:c} den={size===den?den:d} color="#ff9e7a"/>
    </div>
    <p>Chaque ruban montre deux unités séparées par un espace.</p>
    <div className="block-tools ce-signs">{[2,4,6,8,10].map(n=>
      <button key={n} disabled={done} aria-pressed={size===n} onClick={()=>{
        select(n);set(0);clear();if(n!==den)explain('Regarde les nombres sous les barres de fraction. Prends le plus grand des deux, ou celui qu’ils ont en commun.');
      }}>{n}</button>)}</div>
    {size===den&&<>
      <strong>{x}/{den} {sign} {y}/{den} = {parts}/{den}</strong>
      <div className="cm-tapes"><Tape den={den} count={parts} color="#ffdb61"/></div>
      {!done&&<div className="block-tools">
        <button disabled={!parts} onClick={()=>{set(parts-1);clear();}}>− 1 part</button>
        <button disabled={parts===den*2} onClick={()=>{set(parts+1);clear();}}>+ 1 part</button>
        <button type="submit" onClick={()=>parts===answer?win('Tu obtiens '+answer+'/'+den+'. Le dénominateur indique la taille des parts.'):
          explain('Les parts ont maintenant la même taille. '+(sign==='+'?'Additionne':'Soustrais')+' les numérateurs.')}>Vérifier</button>
      </div>}
    </>}
  </>;
}

function Decimal({step,done,win,explain,clear}:Props){
  const {expr,answer,parts,why}=decimals[step];
  const [range,choose]=useState(-1);
  return <>
    <Prompt text={'Estime le résultat de '+expr+' avant de calculer.'}/>
    <div className="ce-options">{ranges.map((s,i)=>
      <button key={s} disabled={range>=0} data-correct={range===i} onClick={()=>{
        if(i!==estimate(step)){explain('Arrondis les nombres ou observe la position de la virgule.');return;}
        choose(i);clear();
      }}>{s}</button>)}</div>
    {range>=0&&<>
      <table className="cm-table"><thead><tr>{['D','U',',','d','c','m'].map(s=><th scope="col" key={s}>{s}</th>)}</tr></thead>
        <tbody>{parts.map(s=><tr key={s}>{s.padStart(6,' ').split('').map((digit,i)=><td key={i}>{digit}</td>)}</tr>)}</tbody>
      </table>
      <p>Dizaines, unités puis dixièmes, centièmes et millièmes.</p>
      <strong>{expr} = ?</strong>
      <Answer unit="" done={done} clear={clear} check={raw=>matches(raw,answer)?win(expr+' = '+fmt(answer)+'. '+why):explain(why)}/>
    </>}
  </>;
}

function Repair({step,done,win,explain,clear}:Props){
  const plan=plans[step],original=initialPlan(step);
  const [selected,mark]=useState(-1);
  const [fixed,correct]=useState(false);
  const points=fixed?plan.points:original;
  const pos=(n:number)=>[10+20*(n%5),10+20*Math.floor(n/5)].join(',');
  function pick(n:number){
    const j=original.indexOf(n);
    if(selected===-1){
      if(j===plan.index){mark(j);clear();}
      else explain(j===-1?'Touche d’abord un sommet numéroté.':repairHint(step,j,n));
      return;
    }
    const error=repairHint(step,selected,n);
    if(error)explain(error);
    else{correct(true);clear();}
  }
  return <>
    <Prompt text={plan.name}/>
    <p>{fixed?'Comment justifies-tu ta correction ?':selected===-1?'Touche le seul sommet mal placé.':'Touche sa nouvelle position.'}</p>
    <div className="cm-coordinates">
      <div className="cm-columns">{[...'ABCDE'].map(c=><b key={c}>{c}</b>)}</div>
      <div className="cm-rows">{[1,2,3,4,5].map(n=><b key={n}>{n}</b>)}</div>
      <div className="ce-board">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {[10,30,50,70,90].map(n=><path key={n} d={'M10 '+n+'h80M'+n+' 10v80'} stroke="#a9cbdc" strokeWidth=".6"/>)}
          <polygon points={points.map(pos).join(' ')} fill={fixed?'#aaf1ce':'#ffdb6c'} stroke="#313052" strokeWidth="1.5"/>
          {step>=4&&<path d="M50 0V100" stroke="#ab395f" strokeDasharray="3 2"/>}
        </svg>
        {Array.from({length:25},(_,n)=><button key={n} disabled={fixed} aria-label={pointName(n)}
          aria-pressed={points.includes(n)} data-moving={!fixed&&selected>=0&&original[selected]===n}
          onClick={()=>pick(n)}><span>{points.includes(n)?points.indexOf(n)+1:''}</span></button>)}
      </div>
    </div>
    <p>{points.map(pointName).join(' → ')}</p>
    {fixed&&<div className="ce-options">{plan.reasons.map((s,i)=>
      <button key={s} disabled={done} data-correct={done&&i===plan.key} onClick={()=>i===plan.key?
        win('Sommet '+(plan.index+1)+' déplacé de '+pointName(plan.wrong)+' à '+pointName(points[plan.index])+'.'):
        explain('Vérifie cette propriété sur ton dessin.')}>{s}</button>)}</div>}
    {!done&&<div className="block-tools">
      <button onClick={()=>explain(plan.hint)}>Indice</button>
      {selected>=0&&<button onClick={()=>{correct(false);mark(-1);clear();}}>Recommencer</button>}
    </div>}
  </>;
}
