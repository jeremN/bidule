import {createFileRoute,Link} from '@tanstack/react-router';
import {useState,useEffect} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {discoveryStep} from '../components/ce1Discovery';
import {subjects,years,coast,events,history,chains,days,skies,degrees,report,forecasts,roles,rolePlan} from '../components/ce2Discovery';
import {Bay,Sky} from '../components/CE2Coast';
import {WildArt} from '../components/WildArt';
import {labels} from '../components/wildlife';

export const Route=createFileRoute('/ce2-decouverte')({
  head:()=>({meta:[{title:'Bidule · Découverte du monde au CE2'}]}),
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
  const key='ce2.world.'+topic;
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
    <nav className="game-nav"><Link className="engins-link" to="/ce2" hash="monde">‹ Mon CE2</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?title:'Découverte du monde'}</h1>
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
  function win(text:string){finish(true);success();tell(text);}
  const props={step,done,win,tell};
  return <section className="cp-sheet">
    {topic<3?<Explore key={topic} topic={topic} {...props}/>:topic===3?<Report {...props}/>:<Team {...props}/>}
    <p role="status">{message}</p>
    {done&&(step<3?<button className="engins-link" onClick={next}>Suite →</button>:topic<4?
      <Link className="engins-link" to="/ce2-decouverte" search={{theme:topic+2}}>Thème suivant →</Link>:
      <Link className="engins-link" to="/ce2" hash="monde">Retour au CE2</Link>)}
  </section>;
}
type Props={step:number;done:boolean;win:(s:string)=>void;tell:(s:string)=>void};

function Explore({topic,step,done,win,tell}:Props&{topic:number}){
  const [view,change]=useState([2,0,1,2][step]);
  const [chosen,set]=useState<number[]>([]);
  const chain=chains[step];
  const order=topic===1&&step===0;
  const building=topic===2&&chosen.length<3;
  const q=topic===0?coast[step]:topic===1?history[step-1]:chain.question;
  const prompt=order?'Classe les nouvelles du port de la plus ancienne à la plus récente.':
    building?'Reconstitue la chaîne. Commence par le végétal ou sa graine.':q.ask;
  const hint=order?'Cherche la plus petite année restante.':building?chain.fact:q.hint;
  function choose(n:number){
    if(n!==chosen.length){tell(hint);return;}
    set([...chosen,n]);tell('');
    if(order&&n===3)win('Le journal est en ordre. Compare ces dates aux trois vues de la baie.');
  }
  return <>
    {topic===0&&<>
      <div className="ce-bay"><Bay at={view}/></div>
      <div className="block-tools ce-signs">{years.map((year,j)=>
        <button key={year} aria-pressed={view===j} onClick={()=>change(j)}>{year}</button>)}</div>
      <p>Change d’année pour comparer les vues de cette baie imaginaire.</p>
    </>}
    {topic===1&&<>
      <p>Journal de la baie · Archives imaginaires</p>
      {!order&&<details><summary>Revoir les paysages</summary>
        <div className="ce-bay"><Bay at={view}/></div>
        <div className="block-tools ce-signs">{years.map((year,j)=>
          <button key={year} aria-pressed={view===j} onClick={()=>change(j)}>{year}</button>)}</div>
      </details>}
      {(!order||chosen.length>0)&&<ol className="ce-log">{events.slice(0,order?chosen.length:4).map(e=>
        <li key={e.year}><b>{e.year}</b> {e.text}</li>)}</ol>}
    </>}
    {topic===2&&<>
      <p>{chain.place} · La flèche veut dire « est mangé par ».</p>
      <div className="ce-food ce-chain">{chain.links.map((id,j)=><div key={id}>
        {chosen.includes(j)?<><WildArt id={id}/>{labels[id]}</>:<span>?</span>}
      </div>)}</div>
      {!building&&<p>{chain.fact}</p>}
    </>}
    <div className="cp-order"><strong>{prompt}</strong><Replay text={prompt}/></div>
    {order&&!done&&<div className="ce-options">{[2,0,3,1].map(n=>
      <button key={n} disabled={chosen.includes(n)} onClick={()=>choose(n)}>{events[n].year} · {events[n].text}</button>)}</div>}
    {building&&<div className="ce-food">{[[1,2,0],[2,0,1],[2,1,0],[1,0,2]][step].map(n=>
      <button key={n} disabled={chosen.includes(n)} onClick={()=>choose(n)}>
        <WildArt id={chain.links[n]}/>{labels[chain.links[n]]}</button>)}</div>}
    {!building&&!order&&<div className="ce-options">{q.answers.map((text,j)=>
      <button key={j} disabled={done} data-correct={done&&j===q.key} onClick={()=>j===q.key?win(q.why):tell(hint)}>{text}</button>)}</div>}
    {!done&&<div className="block-tools">
      <button onClick={()=>tell(hint)}>Indice</button>
      {chosen.length>0&&<button onClick={()=>{set(chosen.slice(0,-1));tell('');}}>Annuler</button>}
    </div>}
  </>;
}

function Chart(){
  return <div className="ce-chart">{days.map((day,i)=>
    <div key={day}><b lang="en">{day}</b><Sky day={i}/>{degrees[i]} °C</div>)}</div>;
}

function Report({step,done,win,tell}:Props){
  const [second,advance]=useState(false);
  const last=step===3;
  const {ask,hint}=forecasts[step];
  const day=last?1:step;
  const line=last?days.map((_,i)=>report(i)).join(' '):report(day);
  const prompt=second?(last?forecasts[1].ask:'What’s the temperature?'):ask;
  const options=last?(second?skies.map(s=>'It’s '+s+'.'):forecasts.slice(0,3).map(f=>f.ask)):
    second?degrees.map(n=>n+' °C'):skies.map(s=>'It’s '+s+'.');
  function choose(n:number){
    if(n!==day){tell(second&&!last?'Lis la température sous le bon jour.':hint);return;}
    if(!second){advance(true);tell('');say(last?forecasts[1].ask:'What’s the temperature?','en-GB');}
    else{say(line,'en-GB');win(last?'Présente les trois jours à voix haute. Demande à un proche de te poser une question.':'À toi de présenter cette journée à voix haute.');}
  }
  return <>
    <Chart/>
    {!done&&<>
      <p>{last&&!second?'Pose la question météo pour le jour de pluie.':second&&!last?'Indique la température du même jour.':'Réponds en anglais avec le tableau.'}</p>
      <div className="cp-sentence" lang="en">{prompt}<Replay text={prompt} lang="en-GB"/></div>
      <div className="ce-options" lang="en">{(second?[1,2,0]:[2,0,1]).map(n=>
        <button key={options[n]} onClick={()=>choose(n)}>{options[n]}</button>)}</div>
      <button className="engins-link" onClick={()=>tell(hint)}>Indice</button>
    </>}
    {done&&<div className="cp-sentence" lang="en">{line}<Replay text={line} lang="en-GB"/></div>}
  </>;
}

function Team({step,done,win,tell}:Props){
  const [size,group]=useState(3);
  const [order,assign]=useState<number[]>([]);
  const [ready,mark]=useState<number[]>([]);
  const plan=rolePlan(order,step);
  const model=days.map((_,i)=>report(i)).join(' ');
  function reset(){assign([]);mark([]);tell('');}
  return <>
    <h2>{subjects[step]}</h2>
    {step===3?<Chart/>:step===2?<div className="ce-food">{(['mouse','fox','owl'] as const).map(id=>
      <div key={id}><WildArt id={id}/>{labels[id]}</div>)}</div>:
      step===1?<ol className="ce-log">{events.map(e=><li key={e.year}>{e.year} · {e.text}</li>)}</ol>:
      <div className="ce-bay"><Bay at={1}/></div>}
    <p>Répartissez les trois rôles. Changez de rôle à chaque émission.</p>
    {!order.length&&<div className="block-tools ce-signs">{[2,3].map(n=>
      <button key={n} aria-pressed={size===n} onClick={()=>group(n)}>{n} joueurs</button>)}</div>}
    {!plan.length?<><strong>Joueur {order.length%size+1}, choisis ton rôle.</strong>
      <div className="ce-options">{roles.map((role,n)=>
        <button key={role} disabled={order.includes(n)} onClick={()=>assign([...order,n])}>
          {role}{order.includes(n)?' · Joueur '+(order.indexOf(n)%size+1):''}</button>)}</div></>:<>
      <p>Préparez vos interventions. Touchez votre carte quand vous êtes prêts.</p>
      <div className="ce-options ce-review">{plan.map(({role,task,player})=>
        <button key={role} disabled={done} aria-pressed={ready.includes(player)}
          onClick={()=>mark(ready.includes(player)?ready.filter(n=>n!==player):[...ready,player])}>
          <b>{ready.includes(player)?'✓ ':''}Joueur {(player-1)%size+1} · {role}</b><br/>{task}</button>)}</div>
      {step===3&&<details><summary>Modèle en anglais</summary>
        <div className="cp-sentence" lang="en">{model}<Replay text={model} lang="en-GB"/></div></details>}
    </>}
    {!done&&<div className="block-tools">
      {order.length>0&&<button onClick={reset}>Redistribuer</button>}
      {ready.length===3&&<button type="submit" onClick={()=>win('Montrez le dessin, présentez le sujet et posez votre question. Puis écoutez la réponse de votre partenaire.')}>À l’antenne !</button>}
    </div>}
  </>;
}
