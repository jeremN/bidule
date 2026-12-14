import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { challenge, complete } from './progress';
import { plans, nextBlock, pieces } from './blocks';

function Block({id}:{id:number}) {
  return <svg viewBox="0 0 64 64" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {id===1 ? <>
        <path d="M2 62L32 3L62 62Z" fill="#ff685b"/>
        <path d="M18 48L31 23" stroke="#ffd4aa"/>
      </> : <>
        <rect x="2" y="2" width="60" height="60" rx="6" fill={['#58bffa','','#ffce38','#fff8dc'][id]}/>
        <path d="M11 28V12H37" stroke="white" fill="none" opacity=".8"/>
        <path d="M54 15V54H14" stroke="#282443" fill="none" opacity=".17"/>
        {id===3 && <>
          <circle cx="32" cy="32" r="20" fill="#60c5ff"/>
          <path d="M22 30L29 23M25 40L38 27" stroke="white"/>
        </>}
      </>}
    </g>
  </svg>;
}

export function Build() {
  const [tasks,setTasks]=useState<ReturnType<typeof plans>>([]);
  const [step,advance]=useState(0);
  const [heights,stack]=useState([0,0,0]);
  const [hint,show]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>{setTasks(plans(challenge('build')));},[]);
  if(!tasks.length) return null;
  const {name,columns}=tasks[step];
  const piece=nextBlock(columns,heights);
  const done=piece===undefined;
  const won=done && step===tasks.length-1;
  const prompt=done?'Bravo ! '+name+' !':'Où poses-tu '+pieces[piece]+' ?';
  function guide() {
    show(true);assist(true);say('Touche la colonne entourée en vert.');
  }
  function put(i:number) {
    if(done) return;
    if(columns[i][heights[i]]!==piece) return guide();
    const next=heights.map((height,j)=>j===i?height+1:height);
    stack(next);show(false);
    if(step===tasks.length-1 && nextBlock(columns,next)===undefined) complete('build',helped);
    else if(nextBlock(columns,next)===piece) say('Encore '+pieces[piece]+' !');
  }
  function next() {
    if(won){setTasks(plans(challenge('build')));assist(false);}
    stack([0,0,0]);show(false);advance(won?0:step+1);
  }
  return <Activity game="build" prompt={prompt} won={won} restart={next}>
    <div className="build-example">
      <div>
        <div className="blueprint" role="img" aria-label={name}>
          {columns.map((col,i)=><div key={i}>{col.map((id,j)=><Block key={j} id={id}/>)}</div>)}
        </div>
        {name}
      </div>
      {!done && <div className="next-block"><Block id={piece}/></div>}
    </div>
    <div className="construction" style={{'minHeight':Math.max(...columns.map(c=>c.length))*52+16}}>
      {columns.map((col,i)=><button key={i} onClick={()=>put(i)} disabled={heights[i]===col.length}
        aria-label={i===0?'À gauche':i===columns.length-1?'À droite':'Au milieu'}
        data-guide={hint && col[heights[i]]===piece}>
        {col.slice(0,heights[i]).map((id,j)=><Block key={j} id={id}/>)}
        {heights[i]<col.length && <span aria-hidden="true">+</span>}
      </button>)}
    </div>
    <div className="feedback">
      {done ? !won && <button className="engins-link" onClick={next}>Suite →</button> :
        <button onClick={guide}>{hint?'Suis le vert !':'Un indice ?'}</button>}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
