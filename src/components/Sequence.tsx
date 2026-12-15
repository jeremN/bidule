import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { challenge, complete } from './progress';
import { episodes, StoryPanel } from './StoryPanels';
import { shuffle } from './Games';

const scenes=[
  ['La graine','La jeune pousse','La fleur'],
  ['Une boule de neige','Deux boules de neige','Le bonhomme décoré'],
  ['Un gros glaçon','Un glaçon qui fond','Une flaque d’eau']
];
const prompts=['Comment pousse la fleur ?','Comment faire un bonhomme de neige ?','Que devient le glaçon au soleil ?'];

function Plant({stage}:{stage:number}) {
  return <>
    <path d="M47 109H123L113 155H57Z" fill="#db7243"/>
    <rect x="41" y="101" width="88" height="15" rx="4" fill="#ffab61"/>
    <ellipse cx="85" cy="99" rx="39" ry="6" fill="#8b503b"/>
    {stage===0 ? <ellipse cx="85" cy="93" rx="11" ry="7" transform="rotate(-20 85 93)" fill="#ffdb88"/> : <>
      <path d={stage===1?'M85 99V79':'M85 99V37'} fill="none" stroke="#286340" strokeWidth="6"/>
      <path d="M85 85Q50 91 47 61Q81 55 85 85ZM85 78Q87 50 120 55Q117 83 85 78Z" fill="#76dc6a"/>
      {stage===2 && <g transform="translate(85 37)">
        {Array.from({length:6},(_,i)=><ellipse key={i} cy="-18" rx="12" ry="14" transform={`rotate(${i*60})`} fill="#ff7879"/>)}
        <circle r="14" fill="#ffce41"/>
      </g>}
    </>}
  </>;
}

function Snowman({stage}:{stage:number}) {
  return <>
    <circle cx="85" cy="112" r="42" fill="#fffdf6"/>
    {stage>0 && <circle cx="85" cy="48" r="30" fill="#fffdf6"/>}
    {stage===2 && <>
      <path d="M47 104L19 78M124 104L151 78" strokeWidth="6"/>
      <rect x="55" y="70" width="60" height="12" rx="5" fill="#ff594d"/>
      <path d="M60 26Q84 -13 110 26Z" fill="#ff594d"/>
      <path d="M55 27H114" strokeWidth="7"/>
      <path d="M82 48L122 57L82 60Z" fill="#ff9525"/>
      {[72,95].map(x=><circle key={x} cx={x} cy="42" r="2"/>)}
      {[98,118,138].map(y=><circle key={y} cx="85" cy={y} r="3"/>)}
    </>}
  </>;
}

function Ice({stage}:{stage:number}) {
  return <>
    <circle cx="131" cy="30" r="20" fill="#ffcf31"/>
    {stage>0 && <ellipse cx="85" cy="125" rx={stage===1?52:74} ry={stage===1?16:22} fill="#58bfff"/>}
    {stage<2 && <g transform={stage===1?'translate(85 123) scale(.52)':'translate(85 127)'}>
      <rect x="-47" y="-89" width="94" height="90" rx="16" fill="#9decff"/>
      <path d="M-32 -66L-22 -76M-31 -43L-2 -75M5 -17L29 -43" stroke="white" strokeWidth="9"/>
    </g>}
  </>;
}

export function Panel({scene,stage}:{scene:number;stage:number}) {
  const Drawing=[Plant,Snowman,Ice][scene];
  return <svg viewBox="0 0 170 165" aria-hidden="true">
    <rect width="170" height="165" fill="#b5ecff"/>
    <path d="M0 104Q32 92 85 105T170 100V165H0Z" fill={scene===1?'#e4f4ff':'#a2e584'}/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"><Drawing stage={stage}/></g>
  </svg>;
}

type Series = 'sequence'|'episodes';
function makeRounds(game:Series) {
  const order=challenge(game) ? [0,1,2] : [0,2];
  return shuffle([0,1,2]).map(scene=>({scene,order,choices:shuffle(order)}));
}

export function Sequence({game}:{game:Series}) {
  const [tasks,setTasks]=useState<ReturnType<typeof makeRounds>>([]);
  const [step,advance]=useState(0);
  const [placed,place]=useState(0);
  const [hint,guide]=useState('');
  const [helped,assist]=useState(false);
  useEffect(()=>{setTasks(makeRounds(game));},[game]);
  if(!tasks.length) return null;
  const {scene,order,choices}=tasks[step];
  const right=placed===order.length;
  const won=right && step===tasks.length-1;
  const story=game==='episodes';
  const Picture=story ? StoryPanel : Panel;
  const names=story ? episodes[scene].slice(1) : scenes[scene];
  const prompt=story ? episodes[scene][0] : prompts[scene];
  const narration=order.map(i=>names[i]).join(' ');
  function pick(i:number) {
    if (i!==order[placed]) {
      const text=story ? names[order[placed]] : (placed===0?'D’abord, ':'Ensuite, ')+names[order[placed]].toLowerCase()+'.';
      guide(text);assist(true);say(text);return;
    }
    place(placed+1);guide('');
    if (placed+1===order.length && step===tasks.length-1) complete(game,helped);
    else say(names[i]);
  }
  function next() {
    if(won) {setTasks(makeRounds(game));assist(false);}
    advance(won?0:step+1);place(0);guide('');
  }
  return <Activity game={game} prompt={prompt+' Touche les images dans l’ordre.'} won={won} restart={next}>
    <div className="pet-row timeline">{order.map((stage,i)=><span key={stage}>
      {i<placed?<Picture scene={scene} stage={stage}/>:i===placed?'?':''}
    </span>)}</div>
    <div className="stock scene-stock">{choices.map(stage=>
      <button key={stage} className="tile" disabled={order.indexOf(stage)<placed} aria-label={names[stage]} onClick={()=>pick(stage)}>
        <Picture scene={scene} stage={stage}/>
      </button>)}</div>
    {story && right && <div className="lesson-note"><button onClick={()=>say(narration)}>{narration}</button></div>}
    <div className="feedback"  aria-live="polite">
      {right ? !won && <button className="engins-link" onClick={next}>Bravo ! Suite →</button> : hint}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && right)}/>)}</div>
  </Activity>;
}
