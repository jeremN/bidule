import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Apple } from './Manipulate';
import { comparisons, quantities } from './manipulation';
import { challenge, complete } from './progress';

function Apples({count,slots,aligned}:{count:number;slots:number;aligned:boolean}) {
  return <span className="apple-row" aria-hidden="true">
    {Array.from({length:aligned?slots:count},(_,i)=>
      <span key={i}>{i<count && <Apple/>}</span>)}
  </span>;
}

export function Compare() {
  const [tasks,setTasks]=useState<ReturnType<typeof comparisons>>([]);
  const [step,advance]=useState(0);
  const [hint,show]=useState(false);
  const [helped,assist]=useState(false);
  const [answer,pick]=useState<number>();
  useEffect(()=>{setTasks(comparisons(challenge('compare')));},[]);
  if(!tasks.length) return null;
  const {options,model,target,prompt,clue}=tasks[step];
  const right=answer===target;
  const won=right && step===tasks.length-1;
  const slots=options.length+1;
  function help() {
    show(true);assist(true);say(clue);
  }
  function choose(n:number) {
    pick(n);
    if(n!==target) {help();return;}
    if(step===tasks.length-1) complete('compare',helped);
    else say('Bravo, '+quantities[n]+' !');
  }
  function next() {
    if(won){setTasks(comparisons(challenge('compare')));assist(false);}
    pick(undefined);show(false);advance(won?0:step+1);
  }
  return <Activity game="compare" prompt={prompt} won={won} restart={next}>
    <div className="apple-trays" data-aligned={hint || right}>
      {model!==null && <div className="tile" role="img" aria-label={'Modèle, '+quantities[model]}>
        <Apples count={model} slots={slots} aligned={hint || right}/>
      </div>}
      {options.map(n=><button key={n} aria-label={quantities[n]} disabled={right} onClick={()=>choose(n)}
        className={'tile '+(answer===n ? right?'right':'again' : '')}>
        <Apples count={n} slots={slots} aligned={hint || right}/>
      </button>)}
    </div>
    <div className="feedback" aria-live="polite">
      {right ? !won && <button className="engins-link" onClick={next}>Bravo ! Suite →</button> :
        <button onClick={help}>{hint?clue:'Un indice ?'}</button>}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && right)}/>)}</div>
  </Activity>;
}
