import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete } from './progress';

const parts=[
  ['la tête','Hoche doucement la tête.',[[150,68]]],
  ['une main','Ouvre et ferme tes mains.',[[36,166],[264,166]]],
  ['le ventre','Pose les mains sur ton ventre et respire.',[[150,202]]],
  ['un genou','Plie un peu les genoux.',[[108,295],[192,295]]],
  ['un pied','Tape doucement du pied.',[[100,372],[200,372]]],
  ['une épaule','Monte et baisse les épaules.',[[95,135],[205,135]]]
] as const;

export function Child() {
  return <svg viewBox="0 0 300 410" aria-hidden="true">
    <ellipse cx="150" cy="390" rx="119" ry="13" fill="#61adad" opacity=".3"/>
    <g stroke="#282443" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="#e99f71">
      {[false,true].map(flip=><g key={String(flip)} transform={flip?'translate(300 0) scale(-1 1)':undefined}>
        <path d="M104 122L53 146Q36 119 32 141L36 148Q5 132 14 162Q24 206 62 179L117 153Z"/>
        <path d="M85 227L78 352Q98 371 127 353L150 246V220Z" fill="#558de4"/>
        <ellipse cx="108" cy="295" rx="19" ry="21" fill="#94c7ff" strokeDasharray="4 6" strokeWidth="3"/>
        <path d="M78 348Q52 352 54 379Q55 393 125 386L128 351Z" fill="#ff685b"/>
        <path d="M55 378L124 376M79 352L85 361M97 353L102 362" stroke="white"/>
        <circle cx="87" cy="76" r="13"/>
      </g>)}
      <path d="M145 109Q91 100 65 135L84 174L99 165L85 235Q146 254 215 235L201 165L216 174L235 135Q211 101 145 109Z" fill="#ffce36"/>
      <path d="M151 172L160 190L181 194L166 208L169 228L151 218L132 228L135 208L120 194L141 190Z" fill="#fff6c1" strokeWidth="3"/>
      <rect x="128" y="98" width="44" height="43" rx="20"/>
      <rect x="88" y="15" width="124" height="111" rx="52"/>
      <path d="M89 79C58 51 84 7 110 16Q124 -1 153 12Q186 -4 200 25Q228 28 211 78L188 45Q149 69 105 53Z" fill="#633c36"/>
      {[124,176].map(x=><g key={x}>
        <ellipse cx={x} cy="79" rx="7" ry="10" fill="#282443"/>
        <circle cx={x+2} cy="75" r="3" stroke="none" fill="white"/>
      </g>)}
      <path d="M137 101Q150 113 163 101" fill="none"/>
    </g>
  </svg>;
}

function rounds() {
  const count=challenge('body')?4:2;
  const pool=parts.map((_,i)=>i);
  return shuffle(pool).slice(0,3).map(target=>({
    target,choices:shuffle([target,...shuffle(pool.filter(i=>i!==target)).slice(0,count-1)])
  }));
}

export function Body() {
  const [tasks,setTasks]=useState<ReturnType<typeof rounds>>([]);
  const [step,advance]=useState(0);
  const [helped,assist]=useState(false);
  const [hint,show]=useState(false);
  const [right,solve]=useState(false);
  useEffect(()=>{setTasks(rounds());},[]);
  if(!tasks.length) return null;
  const {target,choices}=tasks[step];
  const [part,action]=parts[target];
  const prompt='Montre '+part+'.';
  const won=right && step===tasks.length-1;

  function pick(id:number) {
    if(id!==target) {
      assist(true);show(true);say('Tu as touché '+parts[id][0]+'. '+prompt);
      return;
    }
    solve(true);
    if(step===tasks.length-1) complete('body',helped);
  }
  function next() {
    if(won){setTasks(rounds());assist(false);}
    solve(false);show(false);advance(won?0:step+1);
  }
  return <Activity game="body" prompt={right?action:prompt} won={won} praise={'Bravo ! '+action} restart={next}>
    <div className="body-board">
      <Child/>
      {choices.map(id=>parts[id][2].map(([x,y])=><button key={x+'-'+y} aria-label={parts[id][0]}
        disabled={right} data-highlight={id===target && (hint || right)}
        style={{left:x/3+'%',top:y/410*100+'%'}} onClick={()=>pick(id)}/>))}
    </div>
    <div className="feedback">
      {!right ? <button onClick={()=>{assist(true);show(true);say(prompt);}}>Un indice ?</button> :
        won ? <button onClick={()=>say(action)}>{action}</button> :
          <button className="engins-link" onClick={next}>Suite →</button>}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && right)}/>)}</div>
  </Activity>;
}
