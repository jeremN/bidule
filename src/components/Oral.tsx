import { useState, useEffect } from 'react';
import { Activity, say } from './Activity';
import { animals, Animal } from './Animal';
import { ObjectCard } from './Everyday';
import { shuffle } from './Games';
import { places, riddles, tale, treasures } from './oral';
import { challenge, complete } from './progress';
import { WorldArt, worlds } from './WorldArt';

type Listening = 'orders'|'riddles';

function prepare(game:Listening){
  const hard=challenge(game);
  const pool=shuffle([...animals]);
  const size=hard?6:3;
  return pool.slice(0,3).map(first=>{
    const others=shuffle(pool.filter(a=>a!==first)).slice(0,size-1);
    const line=shuffle([first,...others]);
    const answer=game==='orders'?[first,...others.slice(0,hard?2:1)]:[first];
    const clues=riddles[first[0]];
    const prompt=game==='orders'?'Touche '+answer.map(a=>a[1].toLowerCase()).join(', puis ')+'.':
      clues.slice(0,hard?1:2).join(' ')+' Qui suis-je ?';
    return {line,answer,prompt,hard};
  });
}

export function ListenAndSpeak({game}:{game:Listening}){
  const [tasks,setTasks]=useState<ReturnType<typeof prepare>>([]);
  const [step,advance]=useState(0);
  const [count,accept]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [talking,talk]=useState(false);
  const [finished,finish]=useState(false);
  useEffect(()=>{setTasks(prepare(game));},[game]);
  if(!tasks.length) return null;
  const {line,answer,prompt,hard}=tasks[step];
  const done=count===answer.length;
  const secret=answer[0];
  const guessing=game==='riddles';
  const clue=guessing?riddles[secret[0]][1]+' '+secret[2]+' !':'Maintenant, touche '+answer[count]?.[1].toLowerCase()+'.';
  const turn=hard?'Choisis un animal en secret. Donne deux indices pour le faire deviner !':
    'Choisis un animal en secret. Imite son cri pour le faire deviner !';
  function help(){
    guide(true);assist(true);say(clue);
  }
  function choose(animal:typeof animals[number]){
    if(animal!==answer[count]){help();return;}
    accept(count+1);guide(false);
    if(count+1===answer.length) say(guessing?secret[1]+' ! '+secret[3]:'Bravo, dans le bon ordre !');
    else say(animal[1]);
  }
  function next(){
    if(step===tasks.length-1){
      if(guessing && !talking){talk(true);return;}
      complete(game,helped);finish(true);return;
    }
    advance(step+1);accept(0);
  }
  function restart(){
    setTasks(prepare(game));advance(0);accept(0);assist(false);talk(false);finish(false);
  }
  return <Activity game={game} prompt={talking?turn:prompt} won={finished} restart={restart}>
    <div className="oral-grid">
      {line.map(a=>{
        const rank=answer.slice(0,count).indexOf(a);
        return <button className="tile" key={a[0]} aria-label={a[1]} disabled={talking || done || rank>=0}
          data-chosen={!talking && rank>=0} onClick={()=>choose(a)}>
          <Animal kind={a[0]}/>
          {!talking && rank>=0 && <b>{guessing?'✓':rank+1}</b>}
        </button>;
      })}
    </div>
    {!finished && <div className="feedback" aria-live="polite">
      {done?<button className="engins-link" onClick={next}>{talking?'J’ai fait deviner !':step<2?'Suite →':guessing?'À mon tour →':'J’ai fini !'}</button>:
        <button onClick={help}>{hint?clue:'Un indice ?'}</button>}
    </div>}
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}

const prompts=['Qui part en promenade ?','Où va ton animal ?','Quel objet magique trouve-t-il ?'];
function Picture({step,index}:{step:number;index:number}){
  if(!step) return <Animal kind={animals[index][0]}/>;
  if(step===1) return <WorldArt world={worlds.find(w=>w.to===places[index][0])!} eager/>;
  return <ObjectCard index={treasures[index][0]}/>;
}
function label(step:number,i:number){
  return step===0?animals[i][1]:step===1?places[i][1]:treasures[i][1];
}

export function Tell(){
  const [picks,pick]=useState<number[]>([]);
  const [won,finish]=useState(false);
  const [hard,level]=useState(false);
  useEffect(()=>{level(challenge('tell'));},[]);
  const step=picks.length;
  const [hero,place,object]=picks;
  const story=step===3?tale(animals[hero][1],place,object):'';
  const previous=step?label(step-1,picks[step-1]):'';
  const prompt=story?story+' À toi de raconter ! '+treasures[object][hard?4:3]:
    (previous?previous[0].toUpperCase()+previous.slice(1)+' ! ':'')+prompts[step];
  return <Activity game="tell" prompt={prompt} won={won} praise="Merci pour ton histoire !"
    restart={()=>{pick([]);finish(false);level(challenge('tell'));}}>
    <div className="oral-grid story-strip">
      {prompts.map((question,i)=><button className="tile" key={i} disabled={i>=step}
        aria-label={i>=step?question:'Réécouter '+label(i,picks[i])}
        onClick={()=>say(label(i,picks[i]))}>
        {i<step?<Picture step={i} index={picks[i]}/>:i+1}
      </button>)}
    </div>
    {story?<div className="feedback">
      {won?<button onClick={()=>say(story)}>{story}</button>:
        <button className="engins-link" onClick={()=>{complete('tell');finish(true);}}>J’ai raconté !</button>}
    </div>:<div className="oral-grid" key={step}>
      {(step===0?animals:step===1?places:treasures).map((_,i)=>
        <button key={i} className="tile" aria-label={label(step,i)} onClick={()=>pick([...picks,i])}>
          <Picture step={step} index={i}/>
        </button>)}
    </div>}
    {!!step && !won && <div className="feedback"><button onClick={()=>pick(picks.slice(0,-1))}>‹ Changer mon choix</button></div>}
  </Activity>;
}
