import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Apple } from './Manipulate';
import { challenge, complete } from './progress';
import { beans, changes, fruits, tilt, weighing, type State } from './experiments';

function Steps({step,total,done}:{step:number;total:number;done:boolean}){
  return <div className="steps">{Array.from({length:total},(_,i)=>
    <i key={i} data-filled={i<step || (i===step && done)}/>)}</div>;
}

function Fruit({kind}:{kind:number}){
  if(kind===0)return <svg x="-35" y="-69" width="70" height="70"><Apple/></svg>;
  return <g strokeWidth="3.5">
    <path d="M0 -47Q-1 -67 9 -72" fill="none"/>
    <path d="M2 -60Q-4 -80 -24 -72Q-18 -56 2 -60Z" fill="#40bb6d"/>
    {kind===1?<path d="M-14 -48C-17 -34 -33 -28 -29 -14Q-24 2 0 -2Q29 2 29 -21C27 -36 16 -34 13 -51Q0 -72 -14 -48Z" fill="#c6e657"/>:
      <g fill="#ff973e">{[-23,23,0].map(x=><ellipse key={x} cx={x} cy="-29" rx="21" ry="27"/>)}</g>}
  </g>;
}

export function Scale({mass,load,fruit}:{mass:number;load:number;fruit:number}){
  const dy=tilt(mass,load);
  return <svg viewBox="0 0 360 236" className="lab-scene" role="img"
    aria-label={dy>0?'Le fruit est plus lourd':dy<0?'Les poids sont plus lourds':'Les plateaux sont à la même hauteur'}>
    <rect width="360" height="236" fill="#fff1d2"/>
    <path d="M0 206H360V236H0Z" fill="#eaa561"/>
    <path d="M12 114H348" stroke="#ad7958" strokeWidth="2" strokeDasharray="5 6"/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M149 209L172 108H188L211 209Z" fill="#ffbf3b"/>
      <rect x="124" y="198" width="112" height="19" rx="8" fill="#eb6851"/>
      <g className="scale-beam" style={{transform:'rotate('+(-Math.atan2(dy,104))+'rad)'}}>
        <rect x="73" y="117" width="214" height="13" rx="6" fill="#77c8fc"/>
        <path d="M180 122V65L173 76M180 65L187 76" fill="none"/>
      </g>
      <circle cx="180" cy="123" r="11" fill="#fff7de"/>
      {[76,284].map((x,i)=><g key={x} className="scale-pan" style={{transform:'translate('+x+'px,'+(114+(i?-dy:dy))+'px)'}}>
        <path d="M-60 0H60Q57 17 36 17H-36Q-57 17 -60 0Z" fill="#ffbf3b"/>
        {i===0?<Fruit kind={fruit}/>:Array.from({length:load},(_,n)=>
          <g key={n} transform={'translate('+((n%3-1)*34)+' '+(-Math.floor(n/3)*31)+')'} strokeWidth="3">
            <rect x="-7" y="-29" width="14" height="10" rx="4" fill="#546188"/>
            <path d="M-10 -21H10L15 -2H-15Z" fill="#8a9cce"/>
          </g>)}
      </g>)}
    </g>
  </svg>;
}

export function Balance(){
  const [level,setLevel]=useState<number>();
  const [step,advance]=useState(0);
  const [value,setValue]=useState<number>();
  const [done,solve]=useState(false);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>setLevel(Number(challenge('balance'))),[]);
  if(level===undefined)return null;
  const task=weighing[level][step];
  const load=value??task.load;
  const won=done && step===2;
  const prompt='Équilibre la balance avec '+fruits[task.fruit]+'.';
  const clue=load<task.mass?'Le fruit est plus lourd. Ajoute un poids.':load>task.mass?'Les poids sont plus lourds. Retire un poids.':'Les plateaux sont alignés. Touche Vérifier.';
  const result='Les plateaux sont à la même hauteur. Ce fruit pèse autant que '+load+' petits poids.';
  function help(){guide(true);assist(true);say(clue);}
  function next(){
    if(won){setLevel(Number(challenge('balance')));assist(false);}
    advance(won?0:step+1);setValue(undefined);guide(false);solve(false);
  }
  return <Activity game="balance" prompt={done?result:prompt} won={won} restart={next} praise={result}>
    <Scale {...task} load={load}/>
    {!done && <div className="unit-buttons">
      <button className="engins-link" aria-label="Retirer un poids" disabled={!load} onClick={()=>{setValue(load-1);guide(false);}}>−</button>
      <button className="engins-link" onClick={()=>{
        if(load!==task.mass)return help();
        solve(true);if(step===2)complete('balance',helped);
      }}>Vérifier</button>
      <button className="engins-link" aria-label="Ajouter un poids" disabled={load===6} onClick={()=>{setValue(load+1);guide(false);}}>+</button>
    </div>}
    <div className="feedback">{done?won?<button onClick={()=>say(result)}>{result}</button>:
      <button className="engins-link" onClick={next}>Suite →</button>:level===0 || hint?
      <button onClick={help}>{hint?clue:'Un indice ?'}</button>:null}</div>
    <Steps step={step} total={3} done={done}/>
  </Activity>;
}

function WeatherIcon({cold}:{cold:boolean}){
  return <svg viewBox="0 0 80 80" aria-hidden="true">
    {cold?<g stroke="#2486d0" strokeWidth="5" strokeLinecap="round" fill="none">
      {[0,60,120,180,240,300].map(a=><path key={a} transform={'rotate('+a+' 40 40)'} d="M40 40V7M30 13L40 23L50 13"/>)}
    </g>:<g stroke="#a95716" strokeWidth="4" strokeLinecap="round" fill="#ffcf31">
      <circle cx="40" cy="40" r="20"/>
      {Array.from({length:8},(_,i)=><path key={i} transform={'rotate('+i*45+' 40 40)'} d="M40 4V12"/>)}
    </g>}
  </svg>;
}

export function Pot({step,second,after}:{step:number;second:boolean;after:boolean}){
  const dry=step===0 && second;
  const pale=step===2 && second && after;
  const root=step===2 || (after && !second);
  const green=step===2 || (after && !second && step===1);
  const color=pale?'#ffee96':'#79e67a';
  return <svg viewBox="0 0 160 204" aria-hidden="true">
    <rect width="160" height="204" fill={step===2 && second?'#544d82':'#ace9ff'}/>
    {step===0?!second && <path d="M35 17Q7 49 35 50Q62 49 35 17Z" fill="#60abff" stroke="#282443" strokeWidth="3"/>:
      step===2 && second?<path d="M25 9A14 14 0 1 0 39 28Q19 30 25 9" fill="#fff3aa"/>:
      <svg x="6" y="6" width="50" height="50"><WeatherIcon cold={step===1 && second}/></svg>}
    <g stroke="#282443" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M21 99L33 191H127L139 99Z" fill="#ed9566"/>
      <rect x="14" y="91" width="132" height="18" rx="5" fill="#ffb476"/>
      <path d="M34 99L44 180H116L126 99Z" fill={dry?'#dca978':'#925632'}/>
      <path d="M48 117L54 114M104 149L110 151M52 157L57 160M101 124L108 128" stroke="#ffc493"/>
      {root && <path d="M82 124Q72 138 80 145L72 170M78 151L95 163M76 141L62 149" stroke="#fff1c1" fill="none" strokeWidth="4"/>}
      {green && <g transform={'translate(80 126) scale(1 '+(pale?1.35:step===2 && !after ? .68 : 1)+')'}>
        <path d="M0 0V-66" stroke={color} strokeWidth="6"/>
        <path d="M0 -47Q-39 -43 -42 -69Q-10 -72 0 -47M0 -63Q8 -91 40 -83Q31 -57 0 -63" fill={color}/>
      </g>}
      <ellipse cx="80" cy="123" rx="14" ry="9" transform="rotate(-25 80 123)" fill="#ffdf91"/>
    </g>
  </svg>;
}

export function Beans(){
  const [order,setOrder]=useState<boolean[]>([]);
  const [hard,level]=useState(false);
  const [step,advance]=useState(0);
  const [prediction,predict]=useState<number>();
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [done,solve]=useState(false);
  function reset(){
    level(challenge('beans'));setOrder(beans.map(()=>Math.random()<.5));assist(false);
  }
  useEffect(()=>{reset();},[]);
  const scene=beans[step];
  const after=prediction!==undefined;
  const won=done && step===2;
  function choose(i:number){
    if(!after){predict(i);return;}
    if(hard && i!==scene.answer){guide(true);assist(true);say(scene.observation);return;}
    solve(true);
    if(step===2)complete('beans',helped);
  }
  function next(){
    if(won)reset();
    advance(won?0:step+1);predict(undefined);guide(false);solve(false);
  }
  return <Activity game="beans" prompt={!after?scene.question:done || !hard?scene.observation:scene.ask}
    won={won} restart={next} praise={scene.observation}>
    <div className="sprouting">{order.length>0 && (order[step]?[1,0]:[0,1]).map(i=>
      <button key={i} disabled={done || (after && !hard)} onClick={()=>choose(i)}>
        <Pot step={step} second={i===1} after={after}/>{scene.labels[i]}
      </button>)}</div>
    {after && <div className="feedback daily-result">
      <strong>{prediction===0?'Tu avais deviné !':'Quelle surprise !'} Quelques jours ont passé.</strong>
      {hint && !done && <span>{scene.observation}</span>}
      {!done && !hard && <button className="engins-link" onClick={()=>choose(0)}>J’ai observé</button>}
      {done && (won?<button onClick={()=>say(scene.observation)}>{scene.observation}</button>:
        <button className="engins-link" onClick={next}>Suite →</button>)}
    </div>}
    <Steps step={step} total={3} done={done}/>
  </Activity>;
}

export function Basin({state}:{state:State}){
  return <svg className="lab-scene" viewBox="0 0 340 192" aria-label={{ice:'Des glaçons',liquid:'De l’eau liquide',air:'De l’air humide',drops:'Des gouttes sur la vitre'}[state]} role="img">
    <rect width="340" height="192" fill="#aee8ff"/>
    <path d="M0 123Q67 65 193 111T340 88V192H0" fill="#89dc8f"/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round">
      <rect x="78" y="10" width="184" height="140" rx="8" fill="#fff5c9"/>
      <rect x="90" y="22" width="160" height="112" fill="#85cbef"/>
      <path d="M108 68L136 40M110 94L163 41" stroke="white" opacity=".8" strokeWidth="7"/>
      <path d="M0 140H340V192H0Z" fill="#ffbd79"/>
      <path d="M53 119H287L275 168H65Z" fill="#f3fbff"/>
      {state==='liquid' && <path d="M61 132Q110 125 170 132T279 132L271 163H69Z" fill="#45b9fb" strokeWidth="2"/>}
      {state==='ice' && [97,169,241].map(x=><g key={x} transform={'translate('+x+' 129)'}>
        <rect x="-30" y="-30" width="60" height="60" rx="9" fill="#b5f6ff"/>
        <path d="M-19 0L-4 -17M-9 5L7 -13" stroke="white" strokeWidth="6"/>
      </g>)}
      {state==='drops' && [117,151,188,222,132,174,208].map((x,i)=><path key={x} transform={'translate('+x+' '+(i<4?56:101)+')'}
        d="M0 -17Q-20 9 0 12Q20 9 0 -17Z" fill="#44b2ff" strokeWidth="2"/>)}
    </g>
  </svg>;
}

export function Changes(){
  const [order,setOrder]=useState<number[]>([]);
  const [step,advance]=useState(0);
  const [done,solve]=useState(false);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  function reset(){setOrder(challenge('changes')?[0,1,2,3]:[0,1]);assist(false);}
  useEffect(()=>{reset();},[]);
  if(!order.length)return null;
  const {from,to,cold,question,result}=changes[order[step]];
  const won=done && step===order.length-1;
  function choose(value:boolean){
    if(value!==cold){guide(true);assist(true);say(cold?'Essaie le froid.':'Essaie la chaleur.');return;}
    solve(true);if(step===order.length-1)complete('changes',helped);
  }
  function next(){
    if(won)reset();
    advance(won?0:step+1);solve(false);guide(false);
  }
  return <Activity game="changes" prompt={done?result:question} won={won} restart={next} praise={result}>
    <Basin state={done?to:from}/>
    <div className="sprouting temperature">{[true,false].map(value=>
      <button key={String(value)} disabled={done} data-pick={(hint || done) && value===cold} onClick={()=>choose(value)}>
        <WeatherIcon cold={value}/>{value?'Refroidir':'Réchauffer'}
      </button>)}</div>
    <div className="feedback">{done?won?<button onClick={()=>say(result)}>{result}</button>:<button className="engins-link" onClick={next}>Suite →</button>:
      hint && <span>{cold?'Essaie le froid.':'Essaie la chaleur.'}</span>}</div>
    <Steps step={step} total={order.length} done={done}/>
  </Activity>;
}
