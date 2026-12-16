import {createFileRoute,Link} from '@tanstack/react-router';
import {useState,useEffect} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';

import {read,save} from '../components/progress';
import {discoveryStep} from '../components/ce1Discovery';
import {subjects,dates,records,history,travel,journeys,labs,protocol} from "../components/cm2Inquiry";
import {Valley} from "../components/Valley";

export const Route=createFileRoute('/cm2-sciences')({
  head:()=>({meta:[{title:'Bidule · Histoire, géographie et sciences au CM2'}]}),
  validateSearch:(s:Record<string,unknown>):{theme:number}=>{
    const n=Number(s.theme);
    return {theme:Number.isInteger(n)&&subjects[n-1]?n:1};
  },
  component:Discovery
});

function Discovery(){
  const {theme}=Route.useSearch();
  return <Lesson key={theme} topic={theme-1}/>;
}

function Lesson({topic}:{topic:number}){
  useAtlasVoice();
  const key='cm2.sciences.'+topic;
  const title=subjects[topic];
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    const saved=discoveryStep(read(key));
    reach(saved);go(saved===4?0:saved);enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french field-trip">
    <nav className="game-nav"><Link className="engins-link" to="/cm2" hash="sciences">‹ Mon CM2</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?title:'Histoire, géographie et sciences'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {Array.from({length:4}).map((_,i)=><button key={i} aria-label={'Étape '+(i+1)} aria-current={step===i?'step':undefined}
        disabled={!loaded||i>best} onClick={()=>go(i)}>{i+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} topic={topic} step={step} success={success} next={()=>go(step+1)}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({topic,step,success,next}:{topic:number;step:number;success:()=>void;next:()=>void}){
  const [done,finish]=useState(false);
  const [message,tell]=useState('');
  const [view,change]=useState(0);
  const [seen,mark]=useState([0]);
  const [changes,set]=useState([false,false]);
  const lab=labs[topic-2];
  const quiz=topic===0?history[step]:topic===1?travel[step]:lab.questions[step-1];
  function win(text:string){finish(true);success();tell(text);}
  const options=topic===0?dates:journeys.map(j=>j.name);
  const missing=options.filter((_,i)=>!seen.includes(i));
  const setup=lab&&step===0;
  return <section className="cp-sheet inquiry">
    {lab?<><strong>Hypothèse · {lab.hypothesis}</strong>
      <p>{lab.setup}</p>
      {setup?<><div className="cp-order"><strong>Change une seule condition dans B pour tester cette idée.</strong>
        <Replay text={lab.hypothesis+' '+lab.setup+' Change une seule condition dans B pour tester cette idée.'}/></div>
        <p>A · {lab.base.join(' · ')}</p>
        <div className="block-tools ce-signs">B
          {lab.controls.map((c,i)=><button key={c} disabled={done} aria-pressed={changes[i]} onClick={()=>{
            set(changes.map((b,k)=>k===i?!b:b));tell('');
          }}>{changes[i]?c:lab.base[i]}</button>)}
        </div>
        <p>Touche une condition pour la modifier.</p>
        {!done&&<button className="engins-link" onClick={()=>{
          const issue=protocol(topic-2,changes);
          if(issue)tell(issue);else win('Une seule condition change. Répétons trois fois chaque essai pour comparer les résultats.');
        }}>Tester</button>}</>:<>
        <p>A · {lab.base.join(' · ')}<br/>B · {lab.base.map((b,i)=>i===topic-2?lab.controls[i]:b).join(' · ')}</p>
        <table><caption>Mesures simulées en {lab.unit}</caption>
          <thead><tr><th>Série</th>{[1,2,3].map(n=><th key={n}>Essai {n}</th>)}</tr></thead>
          <tbody>{lab.values.map((row,i)=><tr key={i}><th scope="row">{i?'B':'A'}</th>
            {row.map((v,k)=><td key={k}><span style={{width:100*v/Math.max(...lab.values.flat())+'%'}}/>{v}</td>)}</tr>)}</tbody>
        </table></>}</>:<>
      <strong>Val-des-Prés · {topic?'Trajets fictifs aujourd’hui':'Village imaginaire au XIXᵉ siècle'}</strong>
      {topic===0&&<Valley year={view}/>}
      <div className="block-tools ce-signs">{options.map((name,i)=><button key={name} aria-pressed={view===i}
        onClick={()=>{change(i);mark([...new Set([...seen,i])]);if(!done)tell('');}}>{name}</button>)}</div>
      <p aria-live="polite">{topic===0?records[view]:journeys[view].legs.map(l=>l.name+' '+l.minutes+' min').join(' → ')+' · '+journeys[view].cost+' €'}</p>
      {topic===1&&<table><caption>Mon carnet de trajets</caption><tbody>{journeys.map((j,i)=><tr key={j.name}>
        <th scope="row">{j.name}</th><td>{seen.includes(i)?j.legs.map(l=>l.minutes).join(' + ')+' min':'?'}</td><td>{seen.includes(i)?j.cost+' €':'?'}</td>
      </tr>)}</tbody></table>}
    </>}
    {quiz&&<>
      <div className="cp-order"><strong>{quiz.ask}</strong><Replay text={quiz.ask}/></div>
      {!lab&&missing.length?<p>Explore aussi {missing.join(' et ')}.</p>:<div className="ce-options">
        {quiz.answers.map((text,i)=><button key={text} data-correct={done&&i===quiz.key} disabled={done}
          onClick={()=>i===quiz.key?win(quiz.why):tell(quiz.hint)}>{text}</button>)}
      </div>}
      {!done&&<button className="engins-link" onClick={()=>tell(quiz.hint)}>Indice</button>}
    </>}
    <p role="status">{message}</p>
    {done&&(step<3?<button className="engins-link" onClick={next}>Suite →</button>:topic<3?
      <Link className="engins-link" to="/cm2-sciences" search={{theme:topic+2}}>Thème suivant →</Link>:
      <Link className="engins-link" to="/cm2" hash="sciences">Retour au CM2</Link>)}
  </section>;
}
