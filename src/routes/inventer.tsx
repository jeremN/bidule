import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Reader } from '../components/Reader';
import { say } from '../components/Activity';
import { archive, choices, compose, isTale, questions } from '../components/tales';
import { read, save } from '../components/progress';
import { Icon } from '../components/TaleArt';

export const Route=createFileRoute('/inventer')({
  head:()=>({meta:[{title:'Bidule · J’invente une histoire'}]}),
  validateSearch:(s:Record<string,unknown>):{livre?:string;modifier?:string}=>
    isTale(s.livre)?{livre:s.livre}:isTale(s.modifier)?{modifier:s.modifier}:{},
  component:Workshop
});

function Workshop(){
  // The static HTML has no query. Wait for the browser before choosing the reader.
  const [ready,mount]=useState(false);
  useEffect(()=>mount(true),[]);
  const query=Route.useSearch();
  const livre=isTale(query.livre)?query.livre:undefined;
  const modifier=isTale(query.modifier)?query.modifier:undefined;
  const tale=useMemo(()=>livre?compose(livre):null,[livre]);
  const [stored,check]=useState<boolean>();
  useEffect(()=>{
    check(livre?archive(read('tales')).includes(livre):undefined);
  },[livre]);
  if(!ready)return <main className="hub reader" aria-busy="true"><h1>Mon histoire</h1></main>;
  if(!tale)return <Builder key={modifier} initial={modifier?.slice(1,4)??''}/>;
  return <>
    {stored===false&&<p role="status" className="tale-warning">Ce livre reste lisible ici, mais il n’est pas enregistré dans ton carnet.</p>}
    <Reader story={tale} key={tale.id}/>
  </>;
}

function Builder({initial}:{initial:string}){
  const [picked,set]=useState(initial);
  const step=picked.length;
  const navigate=useNavigate();
  const first=useRef<HTMLButtonElement>(null);
  const previous=useRef(step);
  const locked=useRef(false);
  const [voice,enable]=useState(false);
  useEffect(()=>{
    locked.current=false;
    enable(!!window.speechSynthesis && read('voice')!=='off');
    if(previous.current!==step)first.current?.focus({preventScroll:true});
    previous.current=step;
    const label=step?choices[step-1][Number(picked.at(-1))]+'. ':'';
    say(label+questions[step]);
    return ()=>window.speechSynthesis?.cancel();
  },[picked,step]);

  function choose(i:number){
    if(locked.current)return;
    locked.current=true;
    if(step<3){set(picked+i);return;}
    const livre='t'+picked+i;
    save('tales',[livre,...archive(read('tales')).filter(id=>id!==livre)].join(','));
    save('page.'+livre,'0:0');
    void navigate({to:'/inventer',search:{livre}});
  }
  return <main className="hub reader tale-builder">
    <nav className="game-nav"><Link className="engins-link" to="/lire">‹ Histoires</Link>
      {step>0&&<button className="engins-link" onClick={()=>set(picked.slice(0,-1))}>Retour ↶</button>}
    </nav>
    <h1>Mon histoire</h1>
    <div className="tale-strip">
      {questions.map((q,j)=>j<step?
        <button key={j} aria-label={'Changer · '+choices[j][Number(picked[j])]} onClick={()=>set(picked.slice(0,j))}>
          <Icon step={j} i={Number(picked[j])}/>
        </button>:<span key={j} aria-current={j===step?'step':undefined}>{j+1}</span>)}
    </div>
    <h2 aria-live="polite">{questions[step]}</h2>
    <div className="tale-options" key={step}>
      {choices[step].map((label,i)=><button key={i} ref={i===0?first:null} onClick={()=>choose(i)}>
        <Icon step={step} i={i}/><span>{label}</span>
      </button>)}
    </div>
    {voice&&<button className="engins-link" onClick={()=>say(questions[step]+' '+choices[step].join('. '))}>▶︎ Écouter les choix</button>}
  </main>;
}
