import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { complete, challenge } from './progress';
import { labels, natureRound, type Picture, type WildlifeGame, type Round } from './wildlife';
import { WildArt } from './WildArt';

function prepare(game:WildlifeGame,step:number,hard:boolean){
  const round=natureRound(game,step,hard);
  return {...round,options:shuffle(round.options),hard};
}

export function Wildlife({game}:{game:WildlifeGame}){
  const [round,setRound]=useState<Round & {hard:boolean}>();
  const [step,advance]=useState(0);
  const [picked,pick]=useState<Picture[]>([]);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>setRound(prepare(game,0,challenge(game))),[game]);
  if(!round)return null;
  const {sample,options,answers,prompt,clue,fact,hard}=round;
  const chain=game==='foodChain';
  const remaining=answers.filter(id=>!picked.includes(id));
  const done=remaining.length===0;
  const won=done && step===2;
  const progress=[...sample,...picked];
  const question=chain && progress.length>0?'Qui peut manger '+labels[progress[progress.length-1]].toLowerCase()+' ?':prompt;
  const helpText=chain?labels[remaining[0]]+'.':clue;
  function help(){assist(true);guide(true);say(helpText);}
  function choose(id:Picture){
    if(done || picked.includes(id))return;
    if(chain?id!==remaining[0]:!remaining.includes(id))return help();
    pick([...picked,id]);guide(false);
    if(step===2 && remaining.length===1)complete(game,helped);
    else if(!chain && remaining.length>1)say(labels[id]+'.');
  }
  function next(){
    const n=won?0:step+1;
    setRound(prepare(game,n,won?challenge(game):hard));
    if(won)assist(false);
    advance(n);pick([]);guide(false);
  }
  return <Activity game={game} prompt={done?fact:question} won={won} restart={next} praise={fact}>
    <div className={'wild-life '+game}>
      <div className="wild-row">
        {Array.from({length:answers.length+sample.length},(_,i)=>{
          const id=progress[i];
          return <div key={i} className="wild-slot" data-empty={!id}>
            {chain && i>0 && <span aria-hidden="true">→</span>}
            {id?<button aria-label={labels[id]} onClick={()=>say(labels[id]+'.')}><WildArt id={id}/></button>:'?'}
          </div>;
        })}
      </div>
      {done?won && <button className="wild-fact" onClick={()=>say(fact)}>{fact}</button>:
        <div className="wild-picks" style={{gridTemplateColumns:'repeat('+(options.length<=4 && options.length!==3?2:3)+',minmax(0,1fr))'}}>
          {options.map(id=><button key={id} disabled={picked.includes(id)}
            data-guide={hint && id===remaining[0]} aria-label={labels[id]} onClick={()=>choose(id)}>
            <WildArt id={id}/>
          </button>)}
        </div>}
    </div>
    <div className="feedback">{done?!won && <button className="engins-link" onClick={next}>Suite →</button>:
      <button onClick={help}>{hint?helpText:'Un indice ?'}</button>}</div>
    <div className="steps">{[0,1,2].map(i=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
