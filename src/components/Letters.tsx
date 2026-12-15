import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete, read } from './progress';
import { letters, alphabetChoices } from './letters';

function round() {
  const name=letters(read('firstName'));
  const hard=challenge('letters');
  return name.slice(0,hard?5:3).map(target=>({
    target,choices:shuffle(alphabetChoices(name,target,hard))
  }));
}

export function Letters() {
  const [tasks,setTasks]=useState<ReturnType<typeof round>>([]);
  const [step,advance]=useState(0);
  const [hint,show]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>{setTasks(round());},[]);
  if(!tasks.length) return null;
  const won=step===tasks.length;
  const prompt=step===0?'Trouve la première lettre.':'Trouve la lettre sur fond jaune.';
  function guide() {
    show(true);assist(true);
    say('Regarde la lettre en jaune. Touche la même en bas.');
  }
  function pick(c:string) {
    if(c!==tasks[step].target) return guide();
    if(step+1===tasks.length) complete('letters',helped);
    else if(step>0) say('Encore une lettre !');
    advance(step+1);show(false);
  }
  function restart() {
    setTasks(round());advance(0);assist(false);show(false);
  }
  return <Activity game="letters" prompt={prompt} won={won} restart={restart}>
    <div className="name-strip">{tasks.map(({target},i)=>
      <span key={i} data-state={i===step?'current':i<step?'found':'waiting'}>{target}</span>)}</div>
    {!won && <>
      <div className="letter-choices" key={step}>{tasks[step].choices.map(c=>
        <button key={c} className="tile" data-match={hint && c===tasks[step].target} onClick={()=>pick(c)}>{c}</button>)}</div>
      <div className="feedback"><button onClick={guide}>{hint?'Les deux lettres jaunes sont pareilles.':'Un indice ?'}</button></div>
    </>}
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step}/>)}</div>
  </Activity>;
}
