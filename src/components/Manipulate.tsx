import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { challenge, complete } from './progress';
import { Pilot } from './Pilot';
import { cargo, quantities, rounds, feedback, type Task, type Round } from './manipulation';

export function Apple() {
  return <svg viewBox="0 0 80 82" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M40 31Q42 12 31 6" fill="none"/>
      <path d="M41 20Q44 1 67 6Q59 25 41 20Z" fill="#79d45e"/>
      <path d="M40 29C12 10 0 42 17 67Q25 80 40 74Q57 81 66 64C82 31 59 16 40 29Z" fill="#ff544c"/>
      <path d="M19 48Q19 37 28 36" stroke="#fff9cd" strokeWidth="6" fill="none"/>
    </g>
  </svg>;
}

export function Fir({size}:{size:number}) {
  return <svg viewBox="0 0 100 130" aria-hidden="true">
    <g transform={`translate(50 122) scale(${[.45,.7,1][size]})`} stroke="#282443" strokeWidth="4" strokeLinejoin="round">
      <rect x="-9" y="-36" width="18" height="36" rx="3" fill="#c37841"/>
      {[0,1,2].map(n=><path key={n} transform={`translate(0 ${-22-21*n}) scale(${1-n*.13} 1)`}
        d="M0 -52L-44 0Q-16 7 0 0Q23 6 44 0Z" fill={['#20a477','#59c574','#a3e45d'][n]}/>)}
    </g>
  </svg>;
}

export function Parcel({kind}:{kind:number}) {
  return <svg viewBox="0 0 80 80" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round">
      {kind===0 ? <circle cx="40" cy="40" r="31" fill="#ff6356"/> :
        kind===1 ? <path d="M40 6L75 70H5Z" fill="#ffda3b"/> :
        <rect x="10" y="10" width="60" height="60" rx="7" fill="#59b5ff"/>}
    </g>
  </svg>;
}

function Train({values,length}:{values:number[];length:number}) {
  return <div className="wagons">
    {Array.from({length},(_,i)=><span key={i} className={i===values.length?'waiting':''}>
      {values[i] !== undefined && <Parcel kind={values[i]}/>}
    </span>)}
  </div>;
}

export function Manipulate({game}:{game:Task}) {
  const [tasks,setTasks]=useState<Round[]>([]);
  const [step,advance]=useState(0);
  const [placed,place]=useState<number[]>([]);
  const [message,tell]=useState('');
  const [helped,assist]=useState(false);
  const [done,finish]=useState(false);
  useEffect(()=>{setTasks(rounds(game,challenge(game)));},[game]);
  if (!tasks.length) return null;
  const task=tasks[step];
  const {target,options,prompt}=task;
  const won=done && step===tasks.length-1;
  function next() {
    if (won) {setTasks(rounds(game,challenge(game)));assist(false);}
    else if (tasks[step+1].prompt===prompt) say(prompt);
    advance(won?0:step+1);place([]);tell('');finish(false);
  }
  function guide(text:string) {
    assist(true);tell(text);say(text);
  }
  function validate(values:number[]) {
    const correction=feedback(task,values);
    if (correction) {guide(correction);return;}
    finish(true);tell('');
    if (step===tasks.length-1) complete(game,helped);
    else say('Bravo !');
  }
  function add(value:number) {
    if (done) return;
    if ((game==='train'||game==='height') && value!==target[placed.length]) {
      guide(feedback(task,placed));return;
    }
    const updated=[...placed,value];
    place(updated);tell('');
    if (game==='basket') {
      say(quantities[updated.length]);
    } else if (updated.length===target.length) validate(updated);
    else if (game==='train') say(cargo[value]);
    else if (game==='snack') say('Merci !');
  }
  return <Activity game={game} prompt={prompt} won={won} restart={next}>
    <div key={step} className="hands">
      {game==='basket' && <>
        {!tasks.some(t=>t.target.length===4) && <div className="apple-model" aria-label="Modèle">{target.map((_,i)=><Apple key={i}/>)}</div>}
        <div className="basket" aria-label="Mon panier">
          {placed.map((_,i)=><button key={i} disabled={done} aria-label="Enlever une pomme" onClick={()=>{
            place(placed.slice(0,-1));tell('');say('Une pomme en moins.');
          }}><Apple/></button>)}
        </div>
        <div className="pack">
          <button className="tile" disabled={done || placed.length===4} onClick={()=>add(0)} aria-label="Ajouter une pomme"><Apple/></button>
          <button className="engins-link" disabled={done} onClick={()=>validate(placed)}>Vérifier ✓</button>
        </div>
      </>}
      {game==='snack' && <div className="flock">
        {options.map(i=><button key={i} className="tile" disabled={placed.includes(i)}
          aria-label={'Piaf '+(i+1)} onClick={()=>add(i)}>
          <svg viewBox="0 0 140 124" aria-hidden="true">
            <rect width="140" height="124" fill="#b9ecff"/>
            <rect y="84" width="140" height="40" fill="#ffc676"/>
            <Pilot x={i%2?55:85} y={84} flip={!!(i%2)} size={1.1}/>
            <ellipse cx="70" cy="103" rx="44" ry="15" fill="white" stroke="#282443" strokeWidth="3"/>
            {placed.includes(i) && <g><ellipse cx="70" cy="99" rx="28" ry="12" fill="#eca34d" stroke="#282443" strokeWidth="3"/>
              {[54,65,75,84].map(x=><circle key={x} cx={x} cy={99+4*Math.sin(x)} r="3" fill="#703529"/>)}</g>}
          </svg>
        </button>)}
      </div>}
      {game==='height' && <>
        <div className="tree-line">{options.map((_,i)=><span key={i}>
          {placed[i]!==undefined ? <Fir size={placed[i]}/> : i===placed.length ? '?' : ''}
        </span>)}</div>
        <div className="stock">{options.map(n=><button className="tile" key={n} disabled={placed.includes(n)}
          aria-label={['Petit sapin','Sapin moyen','Grand sapin'][n]} onClick={()=>add(n)}><Fir size={n}/></button>)}</div>
      </>}
      {game==='train' && <>
        <Train values={target} length={target.length}/>
        <Train values={placed} length={target.length}/>
        <div className="stock">{options.map(n=><button key={n} className="tile" aria-label={cargo[n]}
          disabled={done} onClick={()=>add(n)}><Parcel kind={n}/></button>)}</div>
      </>}
    </div>
    <div className="feedback" aria-live="polite">
      {done ? !won && <button className="engins-link" onClick={next}>Bravo ! Suite →</button> :
        message || (game==='basket' ? 'Touche une pomme pour l’ajouter ou la retirer.' : '')}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
