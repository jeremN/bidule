import { useState, useEffect } from 'react';
import { Activity, say } from './Activity';
import { Animal, animals } from './Animal';
import { challenge, complete } from './progress';
import { shuffle } from './Games';

type Game = 'missing'|'shadow';
function makeRounds(game:Game) {
  const size=challenge(game)?3:2;
  const ids=animals.map((_,i)=>i);
  return shuffle(ids).slice(0,3).map(target=>{
    const others=shuffle(ids.filter(i=>i!==target));
    const group=shuffle([target,...others.slice(0,size-1)]);
    const options=shuffle([target,...others.slice(size-1,2*size-2)]);
    return {target,group,options};
  });
}

export function Observation({game}:{game:Game}) {
  const memory=game==='missing';
  const [tasks,setTasks]=useState<ReturnType<typeof makeRounds>>([]);
  const [step,advance]=useState(0);
  const [looking,look]=useState(memory);
  const [helped,assist]=useState(false);
  const [answer,choose]=useState<number>();
  useEffect(()=>{setTasks(makeRounds(game));},[game]);
  if(!tasks.length) return null;
  const {target,group,options}=tasks[step];
  const right=answer===target;
  const won=right && step===tasks.length-1;
  const prompt=memory ? looking ? 'Regarde bien les animaux.' : 'Qui se cache ?' : 'À qui est cette ombre ?';
  function pick(i:number) {
    choose(i);
    if (i!==target) { assist(true);say(animals[i][1]+'. Regarde encore !'); }
    else if (step===tasks.length-1) complete(game,helped);
    else say('Bravo ! '+animals[target][1]+' !');
  }
  function next() {
    if (won) {setTasks(makeRounds(game));assist(false);}
    else if (!memory) say(prompt);
    look(memory);choose(undefined);advance(won ? 0 : step+1);
  }
  return <Activity game={game} prompt={prompt} won={won} restart={next}>
    {memory ? <div className="pet-row">
      {group.map(i=><span key={i}>{!looking && !right && i===target ? '?' : <Animal kind={animals[i][0]}/>}</span>)}
    </div> : <div className={'silhouette' + (right?' revealed':'')}>
      <Animal kind={animals[target][0]} cutout/>
    </div>}
    {looking ? <button className="engins-link" onClick={()=>look(false)}>Je suis prêt ! →</button> :
      <div key={step} className="listening">
        {options.map(i=><button key={i} className={'tile '+(answer===i ? right?'right':'again' : '')}
          disabled={right} aria-label={animals[i][1]} onClick={()=>pick(i)}><Animal kind={animals[i][0]}/></button>)}
      </div>}
    <div className="feedback" aria-live="polite">
      {right ? !won && <button className="engins-link" onClick={next}>Bravo ! Suite →</button> :
        memory && !looking ? <button onClick={()=>{look(true);assist(true);choose(undefined);}}>Revoir les animaux</button> :
        answer!==undefined && 'Regarde encore !'}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && right)}/>)}</div>
  </Activity>;
}
