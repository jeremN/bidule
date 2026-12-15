import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { challenge, complete } from './progress';
import { Apple } from './Manipulate';
import { additions, quantities } from './manipulation';

export function Addition() {
  const [tasks,setTasks]=useState<ReturnType<typeof additions>>([]);
  const [step,advance]=useState(0);
  const [moved,move]=useState<number[]>([]);
  const [answer,pick]=useState<number>();
  const [helped,assist]=useState(false);
  const [hint,show]=useState(false);
  useEffect(()=>{setTasks(additions(challenge('add')));},[]);
  if(!tasks.length) return null;
  const {start,extra,total,options}=tasks[step];
  const ready=moved.length===extra;
  const right=answer===total;
  const won=right && step===tasks.length-1;
  const count=start+moved.length;
  const result=quantities[start]+' et '+quantities[extra]+', ça fait '+quantities[total]+' !';
  const prompt=right ? result : ready?'Combien de pommes en tout ?':
    moved.length ? 'Ajoute encore une pomme.' :
    'Il y a '+quantities[start]+'. Ajoute '+quantities[extra]+'.';
  function guide() {
    show(true);assist(true);
    say(['Un','deux','trois','quatre'].slice(0,total).join(', ')+'. '+quantities[total]+' !');
  }
  function choose(n:number) {
    pick(n);
    if(n!==total) guide();
    else if(step===tasks.length-1) complete('add',helped);
  }
  function next() {
    if(won){setTasks(additions(challenge('add')));assist(false);}
    advance(won?0:step+1);move([]);pick(undefined);show(false);
  }
  return <Activity game="add" prompt={prompt} won={won} restart={next} praise={'Bravo ! '+result}>
    <div className="sum-orchard" key={step}>
      <div className="sum-pick">
        {!ready && Array.from({length:extra},(_,i)=>
          <button key={i} className="tile" aria-label="Ajouter une pomme" disabled={moved.includes(i)}
            onClick={()=>move([...moved,i])}><Apple/></button>)}
      </div>
      <div className="sum-basket" role="img" aria-label={'Panier, '+quantities[count]}>
        {Array.from({length:count},(_,i)=><span key={i} className={i>=start?'picked':''}>
          <Apple/>{(hint || right) && <b>{i+1}</b>}
        </span>)}
      </div>
    </div>
    {ready && <div className="sum-answers">{options.map(n=>
      <button key={n} disabled={right} aria-label={quantities[n]} onClick={()=>choose(n)}
        className={'tile '+(answer===n?right?'right':'again':'')}>
        {n}<span aria-hidden="true">{'●'.repeat(n)}</span>
      </button>)}</div>}
    <div className="feedback">
      {!ready ? <button onClick={()=>say('Touche les pommes en haut pour les mettre dans le panier.')}>Touche une pomme.</button> :
        right ? !won && <button className="engins-link" onClick={next}>Suite →</button> :
          <button onClick={guide}>Comptons ensemble !</button>}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && right)}/>)}</div>
  </Activity>;
}
