import { useState, useEffect } from 'react';
import { Activity, say } from './Activity';
import { Animal, animals } from './Animal';
import { ObjectCard } from './Everyday';
import { Apple } from './Manipulate';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { beatWords, ranks, quantities, targets, type MiddleGame } from './middle';
import garden from '../art/dock/potager.webp';

function rounds(game:MiddleGame) {
  const hard=challenge(game);
  const words=shuffle([...beatWords]);
  return targets(game,hard).map(n=>{
    const word=game==='beats' ? words.splice(words.findIndex(([,count])=>count===n),1)[0][0] : '';
    const size=hard?6:3;
    const prompt=game==='ordinal'?'Pars du drapeau. Touche le '+ranks[n-1]+' animal.':
      game==='harvest'?'Mets '+quantities[n]+' pommes dans le panier.':
      'Dis « '+word+' ». Tape une fois par syllabe.';
    return {n,word,prompt,line:shuffle([...animals]).slice(0,size),hard};
  });
}

function Word({name}:{name:string}){
  const animal=animals.find(([kind])=>kind===name);
  if(animal) return <Animal kind={animal[0]}/>;
  if(name==='parapluie') return <ObjectCard index={2}/>;
  return <img src={garden} alt=""/>;
}

export function Middle({game}:{game:MiddleGame}){
  const [tasks,setTasks]=useState<ReturnType<typeof rounds>>([]);
  const [step,advance]=useState(0);
  const [count,setCount]=useState(0);
  const [done,solve]=useState(false);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>{setTasks(rounds(game));},[game]);
  if(!tasks.length) return null;
  const {n,word,prompt,line,hard}=tasks[step];
  const won=done && step===tasks.length-1;
  const limit=game==='harvest'?6:3;
  const clue=game==='ordinal'?'Compte depuis le drapeau. '+quantities.slice(1,n+1).join(', ')+'.':
    game==='harvest'?'Remplis les ronds, un par un.':'Tape '+(n===1?'une':quantities[n])+' fois pour « '+word+' ».';
  const success=game==='ordinal'?line[n-1][1]+' est le '+ranks[n-1]+' animal.':
    game==='harvest'?'Bravo, '+quantities[n]+' pommes !':word+' ! '+(n===1?'Une syllabe.':quantities[n]+' syllabes.');
  function help(){
    assist(true);guide(true);say(clue);
  }
  function check(value:number){
    if(done) return;
    if(value!==n){
      if(game==='beats')setCount(0);
      if(game==='harvest' && value>n) {assist(true);guide(true);say('Retire une pomme en touchant le panier.');return;}
      help();return;
    }
    solve(true);
    if(step===tasks.length-1) complete(game,helped);
    else say(success);
  }
  function next(){
    if(won){setTasks(rounds(game));assist(false);}
    advance(won?0:step+1);setCount(0);solve(false);guide(false);
  }
  return <Activity game={game} prompt={prompt} won={won} restart={next} praise={success}>
    {game==='ordinal'?<div className="parade">
      <svg viewBox="0 0 42 60" aria-label="Départ" role="img">
        <path d="M5 57V4L39 16L5 30" fill="#ff6956" stroke="#282443" strokeWidth="4" strokeLinejoin="round"/>
      </svg>
      {line.map(([kind,label],i)=><button key={kind} aria-label={label} disabled={done} data-found={done && i+1===n}
        onClick={()=>check(i+1)}><Animal kind={kind}/>{(hint || done) && <b>{i+1}</b>}</button>)}
    </div>:<>
      {game==='beats' ? <div className="beat-card">
        <button aria-label={'Écouter le mot '+word} onClick={()=>say(word)}><Word name={word}/></button>
        <button className="beat-pad" disabled={done || count===limit} onClick={()=>setCount(count+1)}>Je tape</button>
      </div> : <button className="engins-link add-fruit" aria-label="Ajouter une pomme" disabled={done || count===limit}
        onClick={()=>setCount(count+1)}><Apple/>Ajouter</button>}
      <div className={'tokens '+game} aria-label={quantities[count]}>
        {Array.from({length:Math.max(count,hint || done || !hard?n:0)},(_,i)=>
          <button key={i} disabled={done || i>=count} aria-label={game==='beats'?'Retirer un coup':'Retirer une pomme'}
            data-extra={hint && i>=n} onClick={()=>setCount(count-1)}>
            {i<count && (game==='beats'?<i/>:<Apple/>)}
          </button>)}
      </div>
      {!done && <button className="engins-link" disabled={!count} onClick={()=>check(count)}>Vérifier</button>}
    </>}
    <div className="feedback" aria-live="polite">
      {done ? !won && <button className="engins-link" onClick={next}>Suite →</button> :
        <button onClick={help}>{hint?(game==='harvest' && count>n?'Touche une pomme pour la retirer.':clue):'Un indice ?'}</button>}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
