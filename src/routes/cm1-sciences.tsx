import {createFileRoute,Link} from '@tanstack/react-router';
import {useState,useEffect} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {discoveryStep} from '../components/ce1Discovery';
import {subjects,tracks,links,edgeIndex,web,debates,animals,portraits,questions,riddles,reply} from '../components/cm1Science';
import {Track,Meadow} from '../components/FieldLabArt';
import {WildArt} from '../components/WildArt';

export const Route=createFileRoute('/cm1-sciences')({
  head:()=>({meta:[{title:'Bidule · Sciences, citoyenneté et anglais au CM1'}]}),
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
  const key='cm1.sciences.'+topic;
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
    <nav className="game-nav"><Link className="engins-link" to="/cm1" hash="sciences">‹ Mon CM1</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?title:'Sciences, citoyenneté et anglais'}</h1>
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
    {topic<2?<Observe topic={topic} {...props}/>:topic===2?<Council {...props}/>:<Guess {...props}/>}
    <p role="status">{message}</p>
    {done&&(step<3?<button className="engins-link" onClick={next}>Suite →</button>:topic<3?
      <Link className="engins-link" to="/cm1-sciences" search={{theme:topic+2}}>Thème suivant →</Link>:
      <Link className="engins-link" to="/cm1" hash="sciences">Retour au CM1</Link>)}
  </section>;
}
type Props={step:number;done:boolean;win:(s:string)=>void;tell:(s:string)=>void};

function Observe({topic,step,done,win,tell}:Props&{topic:number}){
  const [time,move]=useState(0);
  const [start,mark]=useState(-1);
  const task=web[step],quiz=topic?task:tracks[step];
  const [edges,connect]=useState(()=>links.slice(0,task.first).map((_,i)=>i));
  const drawing=topic===1&&edges.length<task.end;
  const prompt=drawing?task.note:quiz.ask;
  function choose(n:number){
    tell('');
    if(start===-1){mark(n);return;}
    const edge=edgeIndex(start,n);
    mark(-1);
    if(start===n)return;
    if(edges.includes(edge)){tell('Cette flèche existe déjà.');return;}
    if(edge<task.first||edge>=task.end){tell('Relis l’observation. Pars de ce qui est mangé et termine par celui qui mange.');return;}
    connect([...edges,edge]);
  }
  return <>
    {topic===0?<>
      <Track step={step} time={time}/>
      <div className="block-tools ce-signs">{tracks[step].dots.map((_,n)=>
        <button key={n} aria-pressed={time===n} onClick={()=>move(n)}>{n} s</button>)}</div>
      <p>Chaque marque indique la position du chariot à une seconde d’intervalle. Touche les instants pour le déplacer.</p>
    </>:<>
      <p>{task.note}</p>
      <Meadow start={start} edges={edges} choose={drawing?choose:undefined}/>
      <p>La flèche signifie « est mangé par ».</p>
    </>}
    {drawing?<><div className="cp-order"><strong>{start<0?'Touche la nourriture.':'Touche celui qui la mange.'}</strong><Replay text={prompt}/></div>
      <div className="block-tools"><button disabled={start<0&&edges.length===task.first} onClick={()=>{
        if(start>=0)mark(-1);else connect(edges.slice(0,-1));tell('');
      }}>Annuler</button></div></>:<>
      <div className="cp-order"><strong>{prompt}</strong><Replay text={prompt}/></div>
      <div className="ce-options">{quiz.answers.map((text,i)=>
        <button key={text} data-correct={done&&i===quiz.key} disabled={done} onClick={()=>i===quiz.key?win(quiz.why):tell(quiz.hint)}>{text}</button>)}</div>
      {!done&&<button className="engins-link" onClick={()=>tell(quiz.hint)}>Indice</button>}
    </>}
  </>;
}

function Council({step,done,win,tell}:Props){
  const d=debates[step];
  const [rule,choose]=useState(-1);
  const [arg,support]=useState(false);
  const [heard,listen]=useState<number[]>([]);
  function reset(){choose(-1);support(false);tell('');}
  return <>
    <h2>{d.topic}</h2>
    <p>À deux, lisez chacun un avis. Reformulez celui de l’autre avant de le cocher.</p>
    <div className="ce-options ce-review">{d.voices.map((text,i)=>
      <button key={i} disabled={done} aria-pressed={heard.includes(i)} onClick={()=>{
        listen(heard.includes(i)?heard.filter(n=>n!==i):[...heard,i]);reset();say(text);
      }}>{heard.includes(i)?'✓ ':''}Avis {i+1} · {text}</button>)}</div>
    {heard.length===2&&<>
      <p>Quelle règle voulez-vous défendre ?</p>
      <div className="ce-options ce-review">{d.rules.map((text,i)=>
        <button key={text} disabled={done} aria-pressed={rule===i} onClick={()=>{reset();choose(i);}}>{text}</button>)}</div>
      {rule>=0&&(!arg?<><p>Quel argument correspond à votre choix ?</p>
        <div className="ce-options">{[step%2,1-step%2].map(n=>
          <button key={n} onClick={()=>{
            if(n!==rule){tell('Cet argument soutient l’autre règle. Vous pouvez aussi changer de choix.');return;}
            tell('');support(true);
          }}>{d.reasons[n]}</button>)}</div></>:<>
          <p>{d.reasons[rule]}</p>
          <div className="cp-order"><strong>{d.limits[rule]}</strong><Replay text={d.limits[rule]}/></div>
          <p>Proposez chacun un changement qui tient compte des deux avis. Mettez-vous d’accord sur un essai.</p>
          {!done&&<button className="engins-link" onClick={()=>win('Après l’essai, demandez à chacun si la règle lui convient et pourquoi.')}>Nous avons débattu</button>}
        </>)}
    </>}
  </>;
}

function Guess({step,done,win,tell}:Props){
  const {id,clue,hint}=riddles[step];
  const [asked,ask]=useState<number[]>([]);
  const [last,show]=useState(-1);
  return <>
    <p>Écoute ou lis la description. Pose au moins une question, puis trouve l’animal.</p>
    <div className="cp-sentence" lang="en">{clue}<Replay text={clue} lang="en-GB"/></div>
    <div className="ce-options ce-review" lang="en">{questions.map((q,i)=>
      <button key={q} aria-pressed={asked.includes(i)} onClick={()=>{
        if(!asked.includes(i))ask([...asked,i]);show(i);if(!done)tell('');say(q+' '+reply(id,i),'en-GB');
      }}>{q}{asked.includes(i)&&<b> {reply(id,i)}</b>}</button>)}</div>
    {last>=0&&<div className="lab-guess">{portraits.map((animal,n)=>
      <button key={animal} disabled={done} lang="en" data-correct={done&&id===n} onClick={()=>{
        say(n===id?'Yes! It’s '+animals[id]+'.':'Try again.','en-GB');
        if(n===id)win('Inversez les rôles. Décris un autre animal en anglais et réponds aux questions de ton partenaire.');
        else tell('Essaie une autre question. '+hint);
      }}><WildArt id={animal}/>{animals[n]}</button>)}</div>}
    {!done&&<button className="engins-link" onClick={()=>tell(hint+' Feathers signifie plumes, long ears signifie longues oreilles et webbed feet signifie pattes palmées.')}>Indice</button>}
  </>;
}
