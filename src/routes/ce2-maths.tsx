import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {levels,mathsProgress} from '../components/ce1Maths';
import {topics,counts,units,countClue,problems,calculation,signs,matches,measurement,offsets,figures,pointName,geometryHint} from '../components/ce2Maths';
import {Ruler} from '../components/CE2MathArt';

export const Route=createFileRoute('/ce2-maths')({
  head:()=>({meta:[{title:'Bidule · Maths au CE2'}]}),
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
  const key='ce2.math.'+topic;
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
    <nav className="game-nav"><Link className="engins-link" to="/ce2" hash="maths">‹ Mon CE2</Link>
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
    {topic===0?<Counter {...props}/>:topic===1?<Solve {...props}/>:topic===2?<Measure {...props}/>:<Board {...props}/>}
    <p role="status">{message}</p>
    {done&&(step<levels-1?<button className="engins-link" onClick={next}>Suite →</button>:
      topic<topics.length-1?<Link className="engins-link" to="/ce2-maths" search={{atelier:topic+2}}>Atelier suivant →</Link>:
        <Link className="engins-link" to="/ce2" hash="maths">Retour au CE2</Link>)}
  </section>;
}

type Props={step:number;done:boolean;win:(s:string)=>void;explain:(s:string)=>void;clear:()=>void};

function Prompt({text}:{text:string}){
  useEffect(()=>say(text),[text]);
  return <div className="cp-order"><strong>{text}</strong><Replay text={text}/></div>;
}

function Counter({step,done,win,explain,clear}:Props){
  const [start,target]=counts[step];
  const [value,set]=useState(start);
  return <>
    <Prompt text={'Pars de '+start+' et affiche '+target+' sur le compteur.'}/>
    <div className="ce-counter" aria-live="polite">{value.toLocaleString('fr-FR')}</div>
    <div className="abacus ce-dials">{units.map((unit,i)=>{
      const amount=10**(3-i);
      return <div key={unit}><span>{unit}</span>
        {[1,-1].map(sign=><button key={sign} disabled={done||value+sign*amount<0||value+sign*amount>10000}
          aria-label={(sign===1?'Ajouter ':'Retirer ')+amount} onClick={()=>{set(value+sign*amount);clear();}}>
          {sign>0?'+':'−'}{amount}</button>)}
      </div>;
    })}</div>
    <p>Les échanges se font tout seuls. Dix centaines font un millier.</p>
    {!done&&<div className="block-tools">
      <button onClick={()=>{set(start);clear();}}>Repartir</button>
      <button type="submit" onClick={()=>value===target?win(countClue(value,target)):explain(countClue(value,target))}>Vérifier</button>
    </div>}
  </>;
}

function Solve({step,done,win,explain,clear}:Props){
  const problem=problems[step];
  const [part,advance]=useState(0);
  const [op,choose]=useState('');
  const [raw,write]=useState('');
  const calc=calculation(problem,part);
  function check(){
    if(op!==calc.op){explain(problem.hints[part]);return;}
    if(!matches(raw,calc.result)){explain('Le signe est juste. Reprends le calcul '+calc.a+' '+calc.op+' '+calc.b+'.');return;}
    if(part===0){advance(1);choose('');write('');clear();}
    else win('Tu obtiens '+calc.result+' '+problem.unit+'.');
  }
  return <>
    <p>{problem.text} <Replay text={problem.text}/></p>
    {part===1&&<p className="ce-subtotal">1 · {calculation(problem,0).equation}</p>}
    <Prompt text={problem.questions[part]}/>
    <p>Choisis le signe et écris le résultat.</p>
    <form onSubmit={e=>{e.preventDefault();if(!done)check();}}>
      <div className="block-tools ce-signs">{signs.map((sign,i)=>
        <button type="button" aria-pressed={op===sign} aria-label={['Addition','Soustraction','Multiplication','Division'][i]}
          key={sign} disabled={done} onClick={()=>{choose(sign);clear();}}>{sign}</button>)}</div>
      <label className="ce-answer">{calc.a} {op||'?'} {calc.b} =
        <input aria-label="Résultat" inputMode="numeric" maxLength={5} value={raw} readOnly={done}
          onChange={e=>{write(e.target.value);clear();}}/></label>
      {!done&&<button className="engins-link" type="submit">Vérifier</button>}
    </form>
  </>;
}

function Measure({step,done,win,explain,clear}:Props){
  const {mm,unit,answer}=measurement(step);
  const [offset,slide]=useState(offsets[step]);
  const [raw,write]=useState('');
  function check(){
    if(offset){explain('Place le zéro sous le début du segment rouge.');return;}
    if(!matches(raw,answer)){explain(unit==='cm'?'Compte les grands intervalles depuis zéro.':'Un centimètre vaut 10 millimètres. Compte aussi les petites graduations.');return;}
    win(mm+' mm, c’est '+Math.floor(mm/10)+' cm'+(mm%10?' et '+mm%10+' mm':'')+'.');
  }
  return <>
    <Prompt text={'Aligne le zéro puis mesure le segment rouge en '+(unit==='cm'?'centimètres.':'millimètres.')}/>
    <Ruler mm={mm} offset={offset}/>
    <div className="block-tools">{[-10,10].map(delta=>
      <button key={delta} disabled={done||Math.abs(offset+delta)>20} onClick={()=>{slide(offset+delta);clear();}}>
        {delta<0?'← Gauche':'Droite →'}</button>)}</div>
    <form onSubmit={e=>{e.preventDefault();if(!done)check();}}>
      <label className="ce-answer">Longueur
        <input inputMode="numeric" aria-label="Longueur" value={raw} readOnly={done} maxLength={3}
          onChange={e=>{write(e.target.value);clear();}}/>{unit}</label>
      {!done&&<button type="submit" className="engins-link">Vérifier</button>}
    </form>
  </>;
}

function Board({step,done,win,explain,clear}:Props){
  const {name,triangle}=figures[step],size=triangle?3:4;
  const [points,place]=useState<number[]>([]);
  function check(){
    const issue=geometryHint(step,points);
    if(issue)explain(issue);
    else win('Tu as construit '+name+'. Essaie aussi sur papier quadrillé.');
  }
  const pos=(n:number)=>[10+20*(n%5),10+20*Math.floor(n/5)].join(',');
  return <>
    <Prompt text={'Construis '+name+'.'}/>
    <p>Touche les {size} sommets dans l’ordre. Un intervalle vaut une unité.</p>
    <div className="ce-board">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        {[10,30,50,70,90].map(n=><path key={n} d={'M10 '+n+'h80M'+n+' 10v80'} stroke="#a9cbdc" strokeWidth=".6"/>)}
        {points.length===size?<polygon points={points.map(pos).join(' ')} fill="#ffdb6c" stroke="#313052" strokeWidth="1.5"/>:
          <polyline points={points.map(pos).join(' ')} fill="none" stroke="#313052" strokeWidth="1.5"/>}
      </svg>
      {Array.from({length:25},(_,n)=><button key={n} aria-label={pointName(n)} aria-pressed={points.includes(n)}
        disabled={done||points.length===size||points.includes(n)} onClick={()=>{place([...points,n]);clear();}}>
        <span>{points.includes(n)?points.indexOf(n)+1:''}</span></button>)}
    </div>
    {!done&&<div className="block-tools">
      <button disabled={!points.length} onClick={()=>{place(points.slice(0,-1));clear();}}>Annuler</button>
      <button disabled={!points.length} onClick={()=>{place([]);clear();}}>Effacer</button>
      <button type="submit" onClick={check}>Vérifier</button>
    </div>}
  </>;
}
