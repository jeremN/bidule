import {createFileRoute,Link} from '@tanstack/react-router';
import {useState,useEffect} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {discoveryStep} from '../components/ce1Discovery';
import {subjects,quizzes,latin,translation,glossary,trips,works,labels,captions,exhibits,timeline} from '../components/cm1Culture';
import {Journey,pictures} from '../components/CultureArt';

export const Route=createFileRoute('/cm1-culture')({
  head:()=>({meta:[{title:'Bidule · Histoire, géographie et arts au CM1'}]}),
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
  const key='cm1.culture.'+topic;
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
    <nav className="game-nav"><Link className="engins-link" to="/cm1" hash="culture">‹ Mon CM1</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?title:'Histoire, géographie et arts'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {Array.from({length:4}).map((_,i)=><button key={i} aria-label={'Étape '+(i+1)} aria-current={step===i?'step':undefined}
        disabled={!loaded||i>best} onClick={()=>go(i)}>{i+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} topic={topic} step={step} success={success} next={()=>go(step+1)}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Manuscript(){
  const [word,pick]=useState(-1);
  return <>
    <div className="cm-scroll">
      <strong>Capitulaire de villis · Chapitre 70</strong>
      <p>Domaines royaux, vers l’an 800. La date exacte est discutée.</p>
      <p lang="la"><i>{latin}</i></p>
      <b>Lexique · Touche un mot pour le traduire</b><div className="block-tools ce-signs">{glossary.map(([name],i)=>
        <button key={i} aria-label={"Traduire "+name} aria-pressed={word===i} onClick={()=>pick(i)}>{name}</button>)}</div>
      {word>=0&&<p aria-live="polite"><b>{glossary[word].join(' · ')}</b></p>}
    </div>
    <details className="cm-source"><summary>Traduction et source</summary>
      <p>{translation} <Replay text={translation}/></p>
      <p>Extrait latin du manuscrit de Wolfenbüttel, Cod. Guelf. 254 Helmst., feuillets 15v et 16r. Transcription vérifiée avec Capitularia, université de Cologne. Traduction simplifiée pour Bidule. Les crochets signalent une coupure.</p>
    </details>
  </>;
}

function Routes(){
  return <>
    <p>Deux trajets imaginaires en 2025 · Schémas sans échelle</p>
    <div className="cm-trips">{trips.map(({name,steps,minutes,note},i)=>
      <article key={name}>
        <strong>{name}</strong>
        <Journey island={!i}/>
        <div>{steps.map((s,j)=><span key={j}>{s}<br/>{minutes[j]} min</span>)}</div>
        <p>{note}</p>
      </article>)}</div>
  </>;
}

function Gallery({initial,fixed=false}:{initial:number;fixed?:boolean}){
  const [index,show]=useState(initial);
  const [zoom,focus]=useState(-1);
  const work=works[index],detail=work.details[zoom];
  return <>
    {!fixed&&<div className="block-tools ce-signs">{['Hokusai','Homer'].map((name,i)=>
      <button key={name} aria-pressed={index===i} onClick={()=>{show(i);focus(-1);}}>{name}</button>)}</div>}
    <div className="cm-frame"><img src={pictures[index]} alt={detail?detail[0]:work.alt}
      style={detail?{transform:'scale(2.6)',transformOrigin:detail[1]+'% '+detail[2]+'%'}:undefined}/></div>
    <div className="block-tools ce-signs">
      <button aria-pressed={!detail} onClick={()=>focus(-1)}>Vue entière</button>
      {work.details.map(([name],i)=><button key={name} aria-pressed={zoom===i} onClick={()=>focus(i)}>{name}</button>)}
    </div>
    <div className="cm-credit"><strong>{work.title}</strong>
      <p>{work.artist} · {work.date}</p><p>{work.technique}</p>
      <p>{work.context} <Replay text={work.context}/></p>
      <small>{work.credit}</small>
    </div>
  </>;
}

function Exercise({topic,step,success,next}:{topic:number;step:number;success:()=>void;next:()=>void}){
  const [done,finish]=useState(false);
  const [message,tell]=useState('');
  const [placed,place]=useState(false);
  const [classified,classify]=useState(false);
  const [order,set]=useState<number[]>([]);
  const card=labels[step],quiz=quizzes[topic]?.[step];
  const museum=topic===3;
  const sorting=museum&&classified&&step===3;
  const prompt=museum?sorting?'Classe les quatre documents du plus ancien au plus récent.':
    placed?'Que contient cette étiquette ?':'Associe cette étiquette à son document.':quiz.ask;
  const hint=museum?sorting?'Commence vers l’an 800. Compare les deux dates des œuvres avant le trajet de 2025.':
    placed?'Peux-tu vérifier directement la phrase dans le document ?':'Cherche le nom du lieu, de la personne ou du sujet évoqué.':quiz.hint;
  function explain(s:string){tell(s);say(s);}
  function win(s:string){finish(true);success();explain(s);}
  function choose(i:number){
    if(!museum){
      if(i===quiz.key)win(quiz.why);else explain(hint);
    }else if(!placed){
      if(i===card.source){place(true);tell('');}else explain(hint);
    }else if(i!==card.kind)explain(hint);
    else if(step<3)win(card.why);
    else{classify(true);tell('');}
  }
  const doc=museum?(placed?card.source:-1):topic;
  const options=museum?(placed?captions:exhibits):quiz.answers;
  const dates=['Vers 800','2025','Vers 1830–1832','1899–1906'];
  return <section className="cp-sheet">
    {museum&&!sorting&&<blockquote className="cm-label">{card.line} <Replay text={card.line}/></blockquote>}
    {!sorting&&(doc===0?<Manuscript/>:doc===1?<Routes/>:doc>=2?<Gallery initial={museum?doc-2:step%2} fixed={museum}/>:null)}
    {sorting&&<p>{card.why}</p>}
    <div className="cp-order"><strong>{prompt}</strong><Replay text={prompt}/></div>
    {sorting?<><ol className="ce-log">{order.map(n=><li key={n}>{dates[n]} · {exhibits[n]}</li>)}</ol>
      {!done&&<><div className="ce-options">{[1,3,0,2].map(n=>
        <button key={n} disabled={order.includes(n)} onClick={()=>{set([...order,n]);tell('');}}>{exhibits[n]} · {dates[n]}</button>)}</div>
        <div className="block-tools">
          <button disabled={!order.length} onClick={()=>{set(order.slice(0,-1));tell('');}}>Annuler</button>
          <button disabled={order.length!==4} type="submit" onClick={()=>timeline(order)?
            win('Ta frise est prête. Choisis deux documents et présente-les à un proche avec une observation et une interprétation.'):
            explain(hint)}>Vérifier</button>
        </div></>}
    </>:<div className="ce-options">{options.map((text,i)=>
      <button key={text} disabled={done} data-correct={done&&i===(museum?card.kind:quiz.key)} onClick={()=>choose(i)}>{text}</button>)}</div>}
    <p role="status">{message}</p>
    {!done?<button className="engins-link" onClick={()=>explain(hint)}>Indice</button>:
      step<3?<button className="engins-link" onClick={next}>Suite →</button>:topic<3?
        <Link className="engins-link" to="/cm1-culture" search={{theme:topic+2}}>Thème suivant →</Link>:
        <Link className="engins-link" to="/cm1" hash="culture">Retour au CM1</Link>}
  </section>;
}
