import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useRef,useState} from 'react';
import {say} from '../components/Activity';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {narration,questions,surprise} from '../components/questions';
import {QuestionArt,QuestionModel} from '../components/QuestionArt';
import {worlds} from '../components/WorldArt';

export const Route=createFileRoute('/questions')({
  head:()=>({meta:[{title:'Bidule · Les grandes questions'}]}),component:Questions
});

function Questions(){
  useAtlasVoice();
  const [index,select]=useState(-1);
  const [step,advance]=useState(-1);
  const heading=useRef<HTMLHeadingElement>(null);
  const item=questions[index];
  useEffect(()=>{
    if(heading.current&&heading.current.getBoundingClientRect().top<0)heading.current.scrollIntoView();
  },[index]);
  function open(n:number){
    select(n);advance(-1);
    say(n<0?'Choisis une question.':narration(questions[n]));
  }
  function next(){
    const n=(step+1)%item.steps.length;
    advance(n);say(item.steps[n]);
  }
  const action=item&&(step===-1?item.action:step===2?'Revoir ↻':'Suite →');
  return <main className="hub activity atlas wonders">
    <nav className="game-nav"><Link className="engins-link" to="/encyclopedie">‹ Encyclopédie</Link>
      {item?<button className="engins-link" onClick={()=>open(-1)}>Tout voir</button>:<Link className="engins-link" to="/">Accueil</Link>}
    </nav>
    <h1 ref={heading}>{item?item.question:'Les grandes questions'}</h1>
    {!item?<div className="wonder-grid">
      {questions.map((q,i)=><button key={q.id} data-id={q.id} onClick={()=>open(i)}>
        <QuestionArt id={q.id}/><span>{q.question}</span>
      </button>)}
    </div>:<>
      <section className="atlas-spread wonder-spread" key={item.id}>
        <button className="wonder-scene" onClick={next} aria-label={action}>
          {step<0?<QuestionArt id={item.id}/>:<QuestionModel id={item.id} step={step}/>}
        </button>
        <div className="atlas-note">
          <div className="wonder-caption" aria-live="polite">
            <Replay text={step<0?narration(item):item.steps[step]}/>
            <h2>{step<0?'La réponse':'Regarde · '+(step+1)+'/3'}</h2>
            <p>{step<0?item.answer:item.steps[step]}</p>
          </div>
          <div className="atlas-actions">
            <button className="engins-link" onClick={next}>{action}</button>
            {step>=0&&<button className="plain" onClick={()=>open(index)}>La réponse</button>}
          </div>
        </div>
      </section>
      <section className="wonder-home atlas-note" key={'home-'+item.id}>
        <Replay text={item.together}/>
        <h2>À essayer ensemble</h2>
        <p>{item.together}</p>
        <details><summary>En savoir plus</summary><p>{item.more}</p><small>Pour les adultes · {item.reference}</small></details>
      </section>
      <nav className="atlas-related" aria-label="Continuer la découverte">
        <Link className="engins-link" to="/experience/$id" params={{id:item.experiment}}>Au laboratoire →</Link>
        <Link className="engins-link" to={item.world}>{worlds.find(w=>w.to===item.world)?.title} en 3D →</Link>
      </nav>
      <button className="engins-link wonder-more" onClick={()=>open(surprise(index))}>Une autre question ?</button>
    </>}
  </main>;
}
