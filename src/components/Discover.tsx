import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { caseChoices, letterNames, stages } from './discover';

function pairs(){
  return caseChoices(shuffle(Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ')),challenge('cases'))
    .map(({target,choices})=>({target,choices:shuffle(choices)}));
}

export function LetterPairs(){
  const [tasks,setTasks]=useState<ReturnType<typeof pairs>>([]);
  const [step,advance]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [done,solve]=useState(false);
  useEffect(()=>{setTasks(pairs());},[]);
  if(!tasks.length)return null;
  const {target,choices}=tasks[step];
  const lower=target.toLowerCase();
  const name=letterNames[target.charCodeAt(0)-65];
  const won=done && step===tasks.length-1;
  function help(){
    guide(true);assist(true);say('Regarde la petite lettre à côté de la grande. Trouve la même en bas.');
  }
  function next(){
    if(won){setTasks(pairs());assist(false);}
    advance(won?0:step+1);solve(false);guide(false);
  }
  return <Activity game="cases" prompt={'Voici la lettre '+target+'. Trouve sa minuscule.'}
    spoken={'Voici la lettre '+name+'. Trouve sa minuscule.'} won={won} restart={next} praise={'Bravo ! '+name+' en capitale et en minuscule.'}>
    <div className="name-strip twins"><span>{target}</span><span data-state={done?'found':'current'}>{done||hint?lower:'?'}</span></div>
    <div className="letter-choices twins" key={step}>{choices.map(c=>
      <button key={c} className="tile" disabled={done} data-match={done && c===lower} onClick={()=>{
        if(c!==lower)return help();
        solve(true);
        if(step===tasks.length-1)complete('cases',helped);
        else say(name+' en capitale et en minuscule.');
      }}>{c}</button>)}</div>
    <div className="feedback">{done?!won && <button className="engins-link" onClick={next}>Suite →</button>:
      <button onClick={help}>{hint?'Trouve la même petite lettre.':'Un indice ?'}</button>}</div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}

export function Stage({index}:{index:number}){
  return <svg viewBox="0 0 160 148" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {index<2 && <>
        <path d="M7 134Q13 33 151 64Q134 158 7 134Z" fill="#85db65"/>
        <path d="M3 141L135 75M59 113L64 78M88 100L111 113" stroke="#34794d" fill="none"/>
      </>}
      {index===0 && <g transform="rotate(-16 80 73)">
        <ellipse cx="80" cy="73" rx="29" ry="36" fill="#ffefae"/>
        <path d="M65 70Q63 52 79 48" stroke="white" strokeWidth="8" fill="none"/>
        <path d="M60 86Q80 98 99 86" stroke="#e6bb65" fill="none"/>
      </g>}
      {index===1 && <>
        {[0,1,2,3].map(i=><g key={i} transform={'translate('+(33+i*20)+' '+(90-i*8)+')'}>
          <path d="M2 12L4 25H10" fill="none"/>
          <circle r={15+i} fill={i%2?'#c5ef54':'#ffce42'}/>
          <circle cx="-4" cy="-6" r="4" fill="white" stroke="none"/>
        </g>)}
        <path d="M104 41L91 16M119 41L128 13" fill="none"/>
        <circle cx="113" cy="51" r="26" fill="#bbeb42"/>
        <path d="M110 60Q119 70 124 59" fill="none"/>
        {[108,125].map(x=><circle key={x} cx={x} cy="48" r="3"/>)}
      </>}
      {index===2 && <>
        <path d="M0 13Q75 40 160 6V21Q81 54 0 29" fill="#b57343"/>
        <path d="M80 34L80 49"/>
        <path d="M80 45Q138 96 92 134L68 125Q34 93 80 45Z" fill="#90db54"/>
        <path d="M62 68Q78 77 99 66M56 82Q79 92 106 79M68 125L106 89Q81 94 68 125Z" fill="#fadb47"/>
      </>}
      {index===3 && <>
        {[-1,1].map(s=><g key={s} transform={'translate(80 77) scale('+s+' 1)'}>
          <path d="M3 1C13 -40 76 -82 71 -40Q68 -3 39 5C89 39 26 84 3 21Z" fill="#ff914b"/>
          <path d="M10 0Q35 -36 57 -34Q53 -7 10 0Z" fill="#ffdf4a"/>
          <circle cx="33" cy="28" r="12" fill="#7bd6fc"/>
          <path d="M1 -17Q6 -47 18 -48" fill="none"/>
        </g>)}
        <ellipse cx="80" cy="83" rx="9" ry="31" fill="#593b68"/>
        <circle cx="80" cy="57" r="11" fill="#ffcc47"/>
      </>}
    </g>
  </svg>;
}

function cycle(){
  const hard=challenge('butterfly');
  return {hard,order:shuffle([0,1,2,3])};
}
export function Butterfly(){
  const [task,setTask]=useState<ReturnType<typeof cycle>>();
  const [recap,expand]=useState(false);
  const [step,advance]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>{setTask(cycle());},[]);
  if(!task)return null;
  const won=step===4;
  const options=task.hard?task.order:task.order.filter(i=>i===step || i===((step+1)%4));
  const prompt=won?'Raconte la vie du papillon.':step===0?'Comment commence la vie du papillon ?':
    stages[step-1][1]+' Et après ?';
  function help(){
    guide(true);assist(true);say('Cherche '+stages[step][0].toLowerCase()+'.');
  }
  function select(index:number){
    if(index!==step)return help();
    advance(step+1);guide(false);
    if(step===3)complete('butterfly',helped);
  }
  return <Activity game="butterfly" prompt={prompt} won={won} praise={stages[3][1]+' À toi de raconter son histoire !'}
    restart={()=>{setTask(cycle());expand(false);advance(0);assist(false);guide(false);}}>
    <div className="life-strip">{stages.map(([label,info],i)=>
      <button key={label} className="tile" disabled={step<=i} aria-label={step>i?label:'Étape '+(i+1)} onClick={()=>say(info)}>
        {step>i?<Stage index={i}/>:i+1}
      </button>)}</div>
    {won?<div className="feedback life-end">
      <span>{recap?stages.map(s=>s[1]).join(' '):stages[3][1]}</span>
      <button onClick={()=>{expand(true);say(stages.map(s=>s[1]).join(' '));}}>Raconte-moi encore !</button>
    </div>:<>
      <div className="life-options" key={task.hard?0:step}>{options.map(i=>
        <button key={i} className="tile" disabled={task.hard && i<step} aria-label={stages[i][0]}
          data-match={hint && i===step} onClick={()=>select(i)}><Stage index={i}/></button>)}</div>
      <div className="feedback"><button onClick={help}>{hint?'Cherche '+stages[step][0].toLowerCase()+'.':'Un indice ?'}</button></div>
    </>}
  </Activity>;
}
