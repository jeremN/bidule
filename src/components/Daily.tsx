import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Animal } from './Animal';
import { ObjectCard } from './Everyday';
import { Apple } from './Manipulate';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { WorldArt, worlds } from './WorldArt';
import { actions, outings, sentence, subjects, substances, things, weekDays, weekQuestions } from './daily';

function Dots({step,total,done}:{step:number;total:number;done:boolean}){
  return <div className="steps">{Array.from({length:total},(_,i)=>
    <i key={i} data-filled={i<step || (i===step && done)}/>)}</div>;
}

export function Week(){
  const [tasks,setTasks]=useState<ReturnType<typeof weekQuestions>>([]);
  const [step,advance]=useState(0);
  const [hint,guide]=useState(false);
  const [done,solve]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>setTasks(weekQuestions(challenge('week'))),[]);
  if(!tasks.length)return null;
  const {start,target,prompt}=tasks[step];
  const won=done && step===tasks.length-1;
  const success='Le '+weekDays[target]+', le piaf va '+outings[target][1]+'.';
  const clue='Cherche '+weekDays[target]+'. Le piaf va '+outings[target][1]+'.';
  function help(){guide(true);assist(true);say(clue);}
  function choose(i:number){
    if(i!==target)return help();
    solve(true);
    if(step===tasks.length-1)complete('week',helped);
  }
  function next(){
    if(won){setTasks(weekQuestions(challenge('week')));assist(false);}
    advance(won?0:step+1);solve(false);guide(false);
  }
  return <Activity game="week" prompt={done?success:prompt} won={won} restart={next} praise={success}>
    <div className="week-grid">{outings.map(([path],i)=><button key={path} className="world" disabled={done}
      aria-label={weekDays[i]} data-start={start!==target && i===start} data-found={(done || hint) && i===target}
      onClick={()=>choose(i)}>
      <WorldArt world={worlds.find(w=>w.to===path)!} eager/>{weekDays[i]}
    </button>)}</div>
    <button className="engins-link" onClick={()=>say(weekDays.join(', ')+', et on recommence lundi !')}>Écouter la semaine</button>
    <div className="feedback">{done?won?<button onClick={()=>say(success)}>{success}</button>:
      <button className="engins-link" onClick={next}>Suite →</button>:<button onClick={help}>{hint?clue:'Un indice ?'}</button>}</div>
    <Dots step={step} total={tasks.length} done={done}/>
  </Activity>;
}

function Action({index}:{index:number}){
  return <svg viewBox="0 0 100 90" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {index===0?<><path d="M7 45Q48 -13 93 45Q51 101 7 45Z" fill="white"/><circle cx="55" cy="45" r="20" fill="#6ec7ff"/><circle cx="60" cy="46" r="9" fill="#282443"/><circle cx="56" cy="40" r="4" fill="white" stroke="none"/></>:
        index===1?<><path d="M60 56L86 79" strokeWidth="13"/><circle cx="40" cy="36" r="27" fill="#95deff"/><path d="M24 37Q24 23 39 21" stroke="white" fill="none"/></>:
        <><path d="M11 45L33 69L87 18" fill="none" strokeWidth="16"/><path d="M11 45L33 69L87 18" fill="none" stroke="#52d9a3" strokeWidth="9"/><path d="M25 14V29M18 22H33M75 58V78M65 68H85" stroke="#e9a225"/></>}
    </g>
  </svg>;
}

function phrases(){
  const hard=challenge('phrase');
  const deck=()=>shuffle([0,1,2]);
  const verbs=deck(),objects=deck();
  return deck().map((who,i)=>{
    const cards=[who,verbs[i],objects[i]];
    return {cards,order:deck(),hard,text:sentence(cards)};
  });
}
function Word({role,index}:{role:number;index:number}){
  if(role===0)return <Animal kind={(['chat','chien','canard'] as const)[index]}/>;
  if(role===1)return <Action index={index}/>;
  return index===0?<Apple/>:<ObjectCard index={index===1?5:4}/>;
}

export function Phrase(){
  const [tasks,setTasks]=useState<ReturnType<typeof phrases>>([]);
  const [step,advance]=useState(0);
  const [count,place]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>setTasks(phrases()),[]);
  if(!tasks.length)return null;
  const {cards,order,hard,text}=tasks[step];
  const done=count===3;
  const won=done && step===tasks.length-1;
  const words=[subjects[cards[0]],actions[cards[1]],things[cards[2]]];
  const clue=['Qui fait quelque chose ?','Que fait cet animal ?','Quel objet ?'][count];
  const prompt=done?text+' À toi de répéter !':!count?(hard?'Construis une phrase. Qui fait quelque chose ?':text+' Retrouve la phrase.') :clue;
  function help(){guide(true);assist(true);say(clue+' '+words[count]);}
  function choose(i:number){
    if(i!==count)return help();
    guide(false);place(count+1);
    if(count===2 && step===tasks.length-1)complete('phrase',helped);
  }
  function next(){
    if(won){setTasks(phrases());assist(false);}
    place(0);advance(won?0:step+1);
  }
  return <Activity game="phrase" prompt={prompt} won={won} restart={next} praise={prompt}>
    <div className="phrase-row sentence-model">{cards.map((index,i)=><button key={i} disabled={i>=count}
      onClick={()=>say(words[i])} aria-label={i<count?words[i]:'Place '+(i+1)}>
      {i<count?<><Word role={i} index={index}/>{words[i]}</>:i+1}</button>)}</div>
    {!done && <div className="phrase-row">{order.map(i=><button key={i} disabled={i<count} data-found={hint && i===count}
      onClick={()=>choose(i)}><Word role={i} index={cards[i]}/>{words[i]}</button>)}</div>}
    <div className="feedback daily-result">{done?<><button onClick={()=>say(text)}>{text}</button>
      {!won && <button className="engins-link" onClick={next}>Suite →</button>}</>:
      <button onClick={help}>{hint?words[count]:'Un indice ?'}</button>}</div>
    <Dots step={step} total={tasks.length} done={done}/>
  </Activity>;
}

export function Jar({index,phase}:{index:number;phase:number}){
  const [,effect]=substances[index];
  const resting=phase===2;
  const stirring=phase===1;
  return <svg className="lab-scene" viewBox="0 0 340 234" role="img" aria-label={'Eau et '+substances[index][0]}>
    <rect width="340" height="234" fill="#ffefc9"/>
    <path d="M0 197H340V234H0Z" fill="#d99c67"/>
    <path d="M60 69H280V191Q280 211 260 211H80Q60 211 60 191Z" fill="#fffdf3"/>
    <path d="M60 101Q110 94 170 101T280 101V191Q280 211 260 211H80Q60 211 60 191Z" fill="#6ed9fb"/>
    {resting && effect==='top' && <path d="M60 81H280V102Q218 109 170 102T60 102Z" fill="#ffc630" stroke="#bc731a" strokeWidth="2"/>}
    {phase===0 && <path d="M117 7H223L216 48Q212 59 170 59T124 48Z" fill="#ff8f7a" stroke="#282443" strokeWidth="4"/>}
    {(!resting || effect==='bottom') && Array.from({length:40},(_,i)=>
      <circle key={i} className="grain" cx={170+((i*37)%85-42)*(phase?2.25:1)}
        cy={stirring?112+(i*29)%84:(resting?187:37)+i*7%16} r={index===2?5:3}
        fill={['#fffdf5','#ba772f','#ffca28','#fffdf5'][index]} stroke={index===2?'#bd7009':'#654832'} strokeWidth=".8"/>)}
    {stirring && <g className="spoon" stroke="#282443" strokeWidth="3" fill="#dddfe9">
      <path d="M169 159L217 23Q226 8 232 26L177 164Z"/>
      <ellipse cx="169" cy="164" rx="14" ry="25" transform="rotate(21 169 164)"/>
    </g>}
    <path d="M60 69V191Q60 211 80 211H260Q280 211 280 191V69M51 69H289" stroke="#282443" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <path d="M73 109V181" stroke="white" strokeWidth="6" strokeLinecap="round"/>
    {[120,143,166,189].map(y=><path key={y} d={'M253 '+y+'h23'} stroke="#3078ac" strokeWidth="3"/>)}
  </svg>;
}

function ingredients(){return shuffle(challenge('mix')?[0,1,2,3]:[0,1,2]);}
export function Mix(){
  const [order,setOrder]=useState<number[]>([]);
  const [step,advance]=useState(0);
  const [stirring,stir]=useState(false);
  const [guess,predict]=useState<boolean>();
  const [done,solve]=useState(false);
  useEffect(()=>setOrder(ingredients()),[]);
  if(!order.length)return null;
  const index=order[step];
  const [name,effect,result]=substances[index];
  const won=done && step===order.length-1;
  const prompt=done?result:guess===undefined?'On mélange '+(index===2?'de l’huile':'du '+name)+' avec de l’eau. Après une pause, verra-t-on encore '+(index===2?'l’huile':'le '+name)+' ?':
    stirring?'Regarde dans le verre. Laisse reposer pour voir la suite.':'Verse et mélange avec la cuillère.';
  function next(){
    if(won)setOrder(ingredients());
    advance(won?0:step+1);predict(undefined);stir(false);solve(false);
  }
  return <Activity game="mix" prompt={prompt} won={won} restart={next} praise={result}>
    <Jar index={index} phase={done?2:stirring?1:0}/>
    {guess===undefined?<div className="lab-vote"><button className="engins-link" onClick={()=>predict(true)}>Oui</button>
      <button className="engins-link" onClick={()=>predict(false)}>Non</button></div>:
      <div className="feedback daily-result">
        {done?<><strong>{guess===(effect!=='dissolved')?'Tu avais deviné !':'Quelle surprise !'}</strong>
          {won?<button onClick={()=>say(result)}>{result}</button>:<button className="engins-link" onClick={next}>Suite →</button>}</>:
          stirring?<button className="engins-link" onClick={()=>{solve(true);if(step===order.length-1)complete('mix');}}>Laisser reposer</button>:
          <button className="engins-link" onClick={()=>stir(true)}>Mélanger</button>}
      </div>}
    <Dots step={step} total={order.length} done={done}/>
  </Activity>;
}
