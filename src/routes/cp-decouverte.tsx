import {createFileRoute,Link} from '@tanstack/react-router';
import {useState,useEffect} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {Place,Gauge,Samples} from '../components/CPFieldArt';
import {Season} from '../components/Seasons';
import {Sign} from '../components/FireflyArt';
import {checkPick,trails,trailProgress} from '../components/cpDiscovery';

export const Route=createFileRoute('/cp-decouverte')({
  head:()=>({meta:[{title:'Bidule · Découverte du monde au CP'}]}),
  validateSearch:(s:Record<string,unknown>):{theme:number}=>{
    const n=Number(s.theme);
    return {theme:Number.isInteger(n)&&trails[n-1]?n:1};
  },
  component:Discovery
});

function Discovery(){
  const {theme}=Route.useSearch();
  return <Lesson key={theme} topic={theme-1}/>;
}

function Lesson({topic}:{topic:number}){
  useAtlasVoice();
  const key='cp.world.'+topic;
  const {title,tasks}=trails[topic];
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    const saved=trailProgress(read(key));
    reach(saved);go(saved===tasks.length?0:saved);enable(true);
  },[key,tasks]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french field-trip">
    <nav className="game-nav"><Link className="engins-link" to="/cp" hash="monde">‹ Mon CP</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?title:'Découverte du monde'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {tasks.map((_,i)=><button key={i} aria-label={'Étape '+(i+1)} aria-current={step===i?'step':undefined}
        disabled={!loaded||i>best} onClick={()=>go(i)}>{i+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} topic={topic} step={step} success={success} next={()=>go(step+1)}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({topic,step,success,next}:{topic:number;step:number;success:()=>void;next:()=>void}){
  const trail=trails[topic],task=trail.tasks[step];
  const [picks,record]=useState<number[]>([]);
  const [message,tell]=useState('');
  const [hint,help]=useState(false);
  const [done,finish]=useState(false);
  const [degree,adjust]=useState(task.temperatures?.[0]??0);
  const path=task.path;
  const labels=task.choices;
  useEffect(()=>say(task.prompt,task.lang),[task]);
  function explain(text:string){tell(text);say(text);}
  function win(){finish(true);success();explain(task.result);}
  function choose(i:number){
    if(done)return;
    if(!checkPick(task,picks.length,i)){
      explain(task.hint);help(true);return;
    }
    record([...picks,i]);help(false);tell('');
    if(picks.length+1===path.length)win();
    else if(task.lang)say(task.prompt,task.lang);
    else say(labels[i]);
  }
  const route=topic===0;
  return <section className="cp-sheet">
    <div className="cp-order"><strong lang={task.lang}>{task.prompt}</strong><Replay text={task.prompt} lang={task.lang}/></div>
    {task.temperatures&&<div className="gauges">
      {task.temperatures.map((value,i)=><div key={i}>
        {task.temperatures!.length>1&&<b>{i?'15 h':'8 h'}</b>}
        <Gauge value={task.adjust?degree:value}/>
      </div>)}
    </div>}
    {task.adjust&&!done&&<div className="block-tools">
      <button disabled={degree===0} onClick={()=>{adjust(degree-1);tell('');}}>− 1 °C</button>
      <button disabled={degree===30} onClick={()=>{adjust(degree+1);tell('');}}>+ 1 °C</button>
      <button onClick={()=>degree===task.adjust?win():explain(degree<task.adjust!?'Monte encore un peu.':'Redescends un peu.')}>Vérifier</button>
    </div>}
    {topic===4&&<div className="matter-pots"><Samples stage={step}/></div>}
    {!task.adjust&&<div className={'field-options theme-'+topic}>
      {route&&<svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 50H250V150H50ZM150 50V150" stroke="#fff9dc" strokeWidth="15" fill="none"/>
        <polyline points={picks.map(n=>(50+100*(n%3))+','+(50+100*Math.floor(n/3))).join(' ')}
          stroke="#5634a9" strokeWidth="8" fill="none" strokeLinejoin="round"/>
      </svg>}
      {labels.map((label,i)=><button key={label} disabled={done} aria-label={label} data-id={i}
        data-clue={hint&&path[picks.length]===i} data-picked={picks.includes(i)}
        onClick={()=>choose(i)}>
        {route&&<Place id={i}/>}
        {topic===2&&<Season index={i}/>}
        {topic===5?<Sign n={i}/>:label}
        {picks.includes(i)&&path.length>1&&<b>{picks.flatMap((id,n)=>id===i?[n+1]:[]).join('·')}</b>}
      </button>)}
    </div>}
    {path.length>1&&<p className="field-order">{picks.length?picks.map(i=>labels[i]).join(' → '):topic===1?'Touche les étiquettes dans l’ordre.':'Touche les images dans l’ordre.'}</p>}
    <p role="status">{message}</p>
    {!done?<div className="block-tools">
      <button onClick={()=>{help(true);explain(task.hint);}}>Indice</button>
      {path.length>1&&<button disabled={!picks.length} onClick={()=>{record(picks.slice(0,-1));help(false);tell('');}}>Annuler</button>}
    </div>:step<trail.tasks.length-1?<button className="engins-link" onClick={next}>Suite →</button>:
      <><div className="cp-order"><span>{trail.family}</span><Replay text={trail.family}/></div>
        {topic<trails.length-1?<Link className="engins-link" to="/cp-decouverte" search={{theme:topic+2}}>Thème suivant →</Link>:
          <Link className="engins-link" to="/cp" hash="monde">Retour au CP</Link>}</>}
  </section>;
}
