import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { challenge, complete } from './progress';
import { Item } from './ItemArt';
import { Pilot } from './Pilot';
import { beginnings, instruction, memories, picnic, secret, spots, toys } from './duo';

function Steps({count}:{count:number}){
  return <div className="steps">{[0,1,2].map(n=><i key={n} data-filled={n<count}/>)}</div>;
}

export function Describe(){
  const [hard,level]=useState(false);
  const [visited,visit]=useState<number[]>([]);
  const [focus,look]=useState<number>();
  const [hint,guide]=useState(false);
  const [won,finish]=useState(false);
  useEffect(()=>level(challenge('describe')),[]);
  const topic=focus===undefined?undefined:picnic[focus];
  function restart(){visit([]);look(undefined);guide(false);finish(false);level(challenge('describe'));}
  function speak(){
    if(focus===undefined)return;
    const next=visited.includes(focus)?visited:[...visited,focus];
    visit(next);look(undefined);guide(false);
    if(next.length===3){complete('describe');finish(true);}
  }
  const prompt=topic?(hard?topic.extra:topic.prompt):visited.length?'Choisis un autre détail à raconter.':'Avec un proche, touche un détail du pique-nique et décris-le.';
  return <Activity game="describe" prompt={prompt} won={won} restart={restart} praise="Merci pour ta description !">
    <div className="picnic">
      <svg viewBox="0 0 360 244" aria-hidden="true">
        <rect width="360" height="244" fill="#a8e7ff"/>
        <circle cx="298" cy="48" r="30" fill="#ffda40"/>
        <path d="M183 78Q180 56 207 55Q225 14 255 48Q281 41 288 78Z" fill="#fffdf3"/>
        <path d="M0 129Q116 101 207 127Q278 87 360 107V244H0Z" fill="#92d983"/>
        <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          <path d="M5 0H63L57 85L158 75L157 94L57 106Q59 138 79 161H-5Z" fill="#b8794e"/>
          <path d="M-5 66Q24 87 39 59Q96 78 86 31Q113 37 117 -5H-5Z" fill="#53be76"/>
          <Pilot x={124} y={78} size={.95} outfit="garden" gesture={won?"cheer":topic?"listen":"point"}/>
          <path d="M103 153L278 144L333 220L60 229Z" fill="#ff8877"/>
          <path d="M99 175L283 166M83 205L306 195M150 158L134 220M202 156L207 216M246 155L272 211" stroke="#ffe2c6" strokeWidth="7"/>
        </g>
      </svg>
      <span className="picnic-ball"><Item id={8}/></span>
      <span className="picnic-food"><Item id={0}/><Item id={1}/><Item id={5}/></span>
      {picnic.map(({name},i)=><button key={i} data-spot={i} aria-label={name}
        aria-pressed={i===focus} disabled={won} data-seen={visited.includes(i)}
        onClick={()=>{look(i);guide(false);}}>{visited.includes(i)?'✓':'+'}</button>)}
    </div>
    {!won && topic && <div className="duo-controls">
      <button onClick={()=>{guide(true);say(topic.example);}}>{hint?topic.example:'Un exemple ?'}</button>
      <button className="engins-link" onClick={speak}>J’ai raconté !</button>
    </div>}
    <Steps count={visited.length}/>
  </Activity>;
}

export function Remember(){
  const [hard,level]=useState(false);
  const [topic,choose]=useState<number>();
  const [step,advance]=useState(0);
  const [example,guide]=useState(false);
  useEffect(()=>level(challenge('remember')),[]);
  const memory=topic===undefined?undefined:memories[topic];
  const won=step===3;
  const prompt=!memory?'Raconte un souvenir à un proche. Choisis une image.':
    won?'Merci pour ton souvenir !':beginnings[step]+' '+memory.questions[step]+(hard?' '+memory.extra[step]:'');
  function change(){choose(undefined);advance(0);guide(false);level(challenge('remember'));}
  return <Activity game="remember" prompt={prompt} won={won} restart={change} praise="Merci ! Maintenant, ton proche peut raconter son souvenir.">
    {!memory?<div className="memory-topics">{memories.map(({name,item},i)=>
      <button key={name} onClick={()=>choose(i)}><Item id={item}/>{name}</button>)}</div>:
      <>
        <button className="memory-token" aria-label={memory.name} onClick={()=>say(memory.name)}><Item id={memory.item}/></button>
        <div className="memory-strip">{beginnings.map((label,i)=>
          <button key={label} disabled={i>step} aria-pressed={step===i}
            onClick={()=>{if(!won){advance(i);guide(false);}say(label+' '+memory.questions[i]);}}>{label}</button>)}</div>
        {!won && <div className="duo-controls">
          <button onClick={()=>{guide(true);say(hard?beginnings[step]:memory.extra[step]);}}>
            {example?(hard?beginnings[step]:memory.extra[step]):hard?'Pour commencer…':'Une autre question ?'}</button>
          <button className="engins-link" onClick={()=>{
            if(step===2)complete('remember');
            advance(step+1);guide(false);
          }}>{step===2?'J’ai raconté !':'Suite →'}</button>
          <button onClick={change}>Changer de souvenir</button>
        </div>}
        {won && <p>Au tour de ton proche de raconter !</p>}
      </>}
  </Activity>;
}

function TableScene({step,places,place}:{step:number;places:number[];place?:(index:number)=>void}){
  return <div className="secret-table">
    <svg viewBox="0 0 350 214" aria-hidden="true">
      <rect width="350" height="214" fill="#ffeac1"/>
      <path d="M0 149H350V214H0Z" fill="#9cdbbc"/>
      <g stroke="#282443" strokeWidth="4" fill="#e88e50">
        <rect x="34" y="106" width="21" height="89" rx="4"/>
        <rect x="195" y="106" width="21" height="89" rx="4"/>
        <rect x="15" y="87" width="220" height="22" rx="7" fill="#ffb951"/>
      </g>
    </svg>
    {spots.map((name,i)=>{
      const rank=places.indexOf(i);
      const toy=rank<0?undefined:toys[(step+rank)%3];
      const picture=toy && <Item id={toy.id}/>;
      return place && !toy?<button key={name} data-position={i} aria-label={name} onClick={()=>place(i)}>+</button>:
        <span key={name} data-position={i} role={toy?'img':undefined} aria-label={toy && toy.name+' '+name}>{picture}{toy && places.length>1 && <b>{rank+1}</b>}</span>;
    })}
  </div>;
}

export function Guide(){
  const [round,start]=useState<{hard:boolean;offset:number}>();
  const [step,advance]=useState(0);
  const [hidden,hide]=useState(false);
  const [placed,put]=useState<number[]>([]);
  const [hint,show]=useState(false);
  const [helped,assist]=useState(false);
  const [won,finish]=useState(false);
  function restart(){
    start({hard:challenge('guide'),offset:Math.floor(Math.random()*3)});
    advance(0);hide(false);put([]);show(false);finish(false);assist(false);
  }
  useEffect(restart,[]);
  if(!round)return null;
  const target=secret(step,round.hard,round.offset);
  const full=target.length===placed.length;
  const same=full && placed.every((n,i)=>n===target[i]);
  const model=instruction(step,target);
  const toy=toys[(step+placed.length)%3];
  const prompt=!hidden?'Regarde en secret. Dis à ton proche où poser '+(round.hard?'les deux objets.':toys[step].name+'.'):
    !full?'Au tour de ton proche. Où poser '+toy.name+' ?':
    same?'Vous avez retrouvé la même scène !':'Comparez avec le modèle. Comment préciser la consigne ?';
  function reset(){put([]);hide(false);show(false);}
  function next(){
    if(step===2){complete('guide',helped);finish(true);}
    else {advance(step+1);reset();}
  }
  return <Activity game="guide" prompt={prompt} won={won} restart={restart} praise="Bravo à tous les deux !">
    {hidden && !full && <div className="next-toy"><Item id={toy.id}/></div>}
    {full && !same && <div className="duo-model">Modèle<TableScene step={step} places={target}/>À vous</div>}
    <TableScene step={step} places={hidden?placed:target} place={hidden && !full?i=>put([...placed,i]):undefined}/>
    {!won && <div className="duo-controls">
      {!hidden?<><button onClick={()=>{show(true);assist(true);say(model);}}>{hint?model:'Un exemple ?'}</button>
        <button className="engins-link" onClick={()=>{hide(true);show(false);}}>Cacher le modèle</button></>:
        same?<button className="engins-link" onClick={next}>{step===2?'On a fini !':'Suite →'}</button>:
        <>{!!placed.length && <button onClick={()=>put(placed.slice(0,-1))}>Annuler le dernier geste</button>}
          <button onClick={()=>{reset();assist(true);}}>Revoir le modèle</button></>}
    </div>}
    <Steps count={won?3:step}/>
  </Activity>;
}
