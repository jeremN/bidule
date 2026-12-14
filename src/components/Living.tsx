import { useState,useEffect } from 'react';
import { Animal } from './Animal';
import { Activity,say } from './Activity';
import { Fir } from './Manipulate';
import { shuffle } from './Games';
import { challenge,complete } from './progress';

function ObjectArt({kind}:{kind:'ball'|'rock'|'umbrella'|'flower'|'boat'}) {
  return <svg viewBox="0 0 140 130" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {kind==='ball' && <>
        <circle cx="70" cy="65" r="52" fill="#ff6558"/>
        <path d="M56 15Q30 69 84 115Q100 111 108 100Q53 71 74 13Z" fill="#ffdc40"/>
        <path d="M21 50Q64 68 108 30L119 48Q94 86 19 75Z" fill="#fffcf1"/>
      </>}
      {kind==='rock' && <>
        <path d="M10 92L30 43L63 26L102 34L129 93L113 110H31Z" fill="#939fba"/>
        <path d="M31 43L55 64L97 59L102 34L63 26Z" fill="#ced7e5"/>
        <path d="M55 64L31 110M97 59L113 110" fill="none"/>
      </>}
      {kind==='umbrella' && <>
        <path d="M70 12V106C70 130 40 122 42 106" strokeWidth="7" fill="none"/>
        <path d="M9 77C12 0 128 0 131 77Q116 64 101 77Q70 61 39 77Q24 64 9 77Z" fill="#46baff"/>
        <path d="M39 77Q41 35 70 19Q99 35 101 77Q70 61 39 77Z" fill="#ffdc40"/>
      </>}
      {kind==='flower' && <>
        <path d="M70 122V45M70 119Q30 118 26 86Q65 82 70 119M70 111Q105 112 115 83Q79 80 70 111" fill="#63cb72"/>
        {Array.from({length:6},(_,i)=><ellipse key={i} cx="70" cy="23" rx="14" ry="19" transform={`rotate(${i*60} 70 46)`} fill="#fd799f"/>)}
        <circle cx="70" cy="46" r="18" fill="#ffdc40"/>
      </>}
      {kind==='boat' && <>
        <path d="M68 90V8" strokeWidth="6"/>
        <path d="M59 22L17 76H59Z" fill="#ffdf4c"/>
        <path d="M77 12L122 76H77Z" fill="#57ccf7"/>
        <path d="M10 88H130L104 116H35Z" fill="#ff6c54"/>
      </>}
    </g>
  </svg>;
}

const living=[
  ['Le sapin','Le sapin pousse et fait des graines.',<Fir size={2}/>],
  ['La fleur','La plante grandit et fleurit.',<ObjectArt kind="flower"/>],
  ['Le chat','Le chat mange, respire et grandit.',<Animal kind="chat"/>],
  ['Le canard','Le caneton grandit et devient un canard.',<Animal kind="canard"/>]
] as const;
const objects=[
  ['Le ballon','Il peut rouler, mais il ne respire pas.',<ObjectArt kind="ball"/>],
  ['La pierre','Une pierre ne pousse pas comme une plante.',<ObjectArt kind="rock"/>],
  ['Le parapluie','On fabrique le parapluie pour se protéger de la pluie.',<ObjectArt kind="umbrella"/>],
  ['Le bateau','Le vent peut faire avancer le bateau.',<ObjectArt kind="boat"/>]
] as const;

function rounds(){
  const plants=shuffle([0,1]), fauna=shuffle([2,3]), other=shuffle([0,1,2,3]);
  const hard=challenge('living');
  return [plants[0],fauna[0],hard?plants[1]:fauna[1]].map((id,i)=>{
    const targets=i===2 && hard ? [id,fauna[1]] : [id];
    const items=[...targets,other[i]+4];
    if (hard && i!==2) items.push(other[i+1]+4);
    return {options:shuffle(items),targets};
  });
}

export function Living() {
  const [tasks,setTasks]=useState<ReturnType<typeof rounds>>([]);
  const [step,advance]=useState(0);
  const [found,select]=useState<number[]>([]);
  const [helped,assist]=useState(false);
  const [last,show]=useState<number>();
  useEffect(()=>{setTasks(rounds());},[]);
  if (!tasks.length) return null;
  const {options,targets}=tasks[step];
  const cards=[...living,...objects];
  const right=found.length===targets.length;
  const won=right && step===tasks.length-1;
  const prompt=targets.length===1 ? 'Trouve ce qui est vivant.' : 'Trouve les deux êtres vivants.';
  function pick(id:number) {
    show(id);
    if (!targets.includes(id)) assist(true);
    else select([...found,id]);
    say(cards[id][1]);
    if (step===2 && targets.includes(id) && found.length+1===targets.length) complete('living',helped);
  }
  function next() {
    if (won) {assist(false);setTasks(rounds());}
    else if (tasks[step+1].targets.length===targets.length) say(prompt);
    show(undefined);select([]);advance(won?0:step+1);
  }
  return <Activity game="living" prompt={prompt} won={won} restart={next}>
    <div className="listening nature" key={step}>
      {options.map(id=><button key={id} disabled={right || found.includes(id)}
        className={'tile '+(found.includes(id)?'right':last===id?'again':'')}
        aria-label={cards[id][0]} onClick={()=>pick(id)}>{cards[id][2]}</button>)}
    </div>
    {last!==undefined && <div className="lesson-note" aria-live="polite">
      <button onClick={()=>say(cards[last][1])}>{cards[last][1]}</button>
    </div>}
    {!won && right && <div className="feedback"><button className="engins-link" onClick={next}>Suite →</button></div>}
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && right)}/>)}</div>
  </Activity>;
}
