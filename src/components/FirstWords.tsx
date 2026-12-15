import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Animal } from './Animal';
import { ObjectCard } from './Everyday';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { groups, pets, sounds, syllablePairs } from './firstWords';

import { WildArt } from './WildArt';

type Game='initial'|'petCount'|'firstBeat';
const pictures={souris:'mouse',lapin:'rabbit',renard:'fox',feuille:'leaf',graine:'seed',abeille:'bee',papillon:'butterfly',mésange:'tit'} as const;
function wordImage(label:typeof sounds[number][1] | typeof syllablePairs[number][1]){
  if(label==='parapluie' || label==='brosse à dents')return <ObjectCard index={label==='parapluie'?2:0}/>;
  if(label==='chat' || label==='mouton' || label==='canard' || label==='vache' || label==='cochon')return <Animal kind={label}/>;
  return <WildArt id={pictures[label]}/>;
}
function rounds(game:Game){
  const hard=challenge(game);
  const counts=shuffle(hard?[1,2,3,4]:[1,2,3]);
  const bag=shuffle(pets.map((_,i)=>i));
  const syllable=game==='firstBeat';
  const unit=syllable?'la même syllabe':'le même son';
  const words=shuffle([...(syllable?syllablePairs:sounds)]);
  return counts.map((count,i)=>{
    if(game==='petCount'){
      const choices=groups(bag[i],count,hard);
      const {label,translation}=choices[0];
      return {prompt:'Find '+label+'!',answer:label,clue:'Cherche '+translation+'.',success:'Yes! '+label+'!',
        options:shuffle(choices.map(c=>({label:c.label,art:<>{Array.from({length:c.count},(_,j)=>
          <Animal key={j} kind={c.kind}/>)}</>})))};
    }
    const [example,answer]=words[i];
    const choices=[words[i],...shuffle(words.filter(w=>w!==words[i])).slice(0,hard?2:1)];
    return {prompt:'Quel mot commence par '+unit+' que « '+example+' » ?',answer,
      clue:'Écoute le début. '+example+'… '+answer+'.',success:example+' et '+answer+' commencent par '+unit+'.',
      options:shuffle(choices.map(([,label])=>({label,art:wordImage(label)})))};
  });
}

export function FirstWords({game}:{game:Game}){
  const [tasks,setTasks]=useState<ReturnType<typeof rounds>>([]);
  const [step,advance]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [done,solve]=useState(false);
  useEffect(()=>{setTasks(rounds(game));},[game]);
  if(!tasks.length)return null;
  const {prompt,answer,options,clue,success}=tasks[step];
  const english=game==='petCount';
  const lang=english?'en-GB':'fr-FR';
  const won=done && step===tasks.length-1;
  function help(){guide(true);assist(true);say(clue);}
  function choose(label:string){
    if(label!==answer)return help();
    solve(true);
    if(step===tasks.length-1)complete(game,helped);
    else say(success,lang);
  }
  function next(){
    if(won){setTasks(rounds(game));assist(false);}
    advance(won?0:step+1);solve(false);guide(false);
  }
  return <Activity game={game} prompt={prompt} lang={lang} won={won} restart={next} praise={success} praiseLang={lang}>
    <div className="word-picks" data-pets={english} key={step}>
      {options.map(({label,art})=><div key={label}>
        <button className="tile" disabled={done} data-chosen={done && label===answer}
          aria-label={label} lang={lang} onClick={()=>choose(label)}>{art}</button>
        {!english && <button className="sound-key" aria-label={'Écouter '+label} onClick={()=>say(label)}>
          <svg width="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M2 9h4l6-5v16l-6-5H2z"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
          </svg>{label}
        </button>}
      </div>)}
    </div>
    <div className="feedback word-answer" aria-live="polite">
      {done?<><strong lang={lang}>{success}</strong>{!won && <button className="engins-link" onClick={next}>Suite →</button>}</>:
        <button onClick={help}>{hint?clue:'Un indice ?'}</button>}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
