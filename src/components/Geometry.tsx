import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { centerPiece, tangramOrder, mirrors, names, paint, positions, puzzles, reflect, towers } from './geometry';

type Game='tangram'|'mirror'|'cubes';
const tangramPaint=paint.map((color,i)=>i===3?'#f58b36':color);

function Tangram({step,hard,placed,hint,choose}:{
  step:number;hard:boolean;placed:number[];hint:boolean;choose:(i:number)=>void
}){
  const {name,box,pieces}=puzzles[step];
  const order=tangramOrder(step,hard);
  const target=order[placed.length];
  const [tray]=useState(()=>shuffle(order));
  return <>
    <svg viewBox={box} className="tan-board" role="img" aria-label={'Tangram pour former '+name}>
      {pieces.map((p,i)=>{
        const slot=order.indexOf(i);
        const empty=slot>=placed.length;
        return <polygon key={i} points={p.map(pt=>pt.join(',')).join(' ')}
          stroke="#282443" strokeWidth=".085" strokeLinejoin="round"
          fill={empty?i===target?'#ffde48':'#e5e8f1':tangramPaint[slot<0?i:placed[slot]]}/>;
      })}
      {target!==undefined && <polygon points={pieces[target].map(pt=>pt.join(',')).join(' ')}
        fill="none" stroke="#282443" strokeWidth=".11" strokeDasharray=".16 .13"/>}
    </svg>
    {target!==undefined && <div className="tan-tray">{tray.map(i=>
      <button key={i} disabled={placed.includes(i)} aria-label={names[i]}
        data-guide={hint && names[i]===names[target]} onClick={()=>choose(i)}>
        <svg viewBox="-3.2 -3.2 6.4 6.4" aria-hidden="true">
          <polygon transform={'translate('+centerPiece(pieces[i]).join(' ')+')'} points={pieces[i].map(pt=>pt.join(',')).join(' ')}
            fill={tangramPaint[i]} stroke="#282443" strokeLinejoin="round" strokeWidth=".22"/>
        </svg>
      </button>)}</div>}
  </>;
}

function Mirror({step,level,placed,hint,choose}:{
  step:number;level:number;placed:number[];hint:boolean;choose:(i:number)=>void
}){
  const width=level+2;
  const pattern=mirrors[level][step];
  const active=pattern[placed.length];
  const cells=Array.from({length:width*(width+1)},(_,i)=>i);
  return <div className="reflect-board">
    {[false,true].map(right=><div key={String(right)} style={{gridTemplateColumns:'repeat('+width+',1fr)'}}>
      {cells.map(i=>{
        const source=right?reflect(i,width):i;
        const n=pattern.indexOf(source);
        const filled=n>=0 && (!right || n<placed.length);
        const dot=filled && <i style={{background:paint[n]}}/>;
        return right?<button key={i} disabled={filled || active===undefined}
          aria-label={'Ligne '+(1+Math.floor(i/width))+', case '+(i%width+1)}
          data-guide={hint && source===active} onClick={()=>choose(i)}>{dot}</button>:
          <span key={i} data-source={source===active}>{dot}</span>;
      })}
    </div>)}
  </div>;
}

export function Cubes({heights,label}:{heights:number[];label:string}){
  return <svg viewBox="0 0 220 234" role="img" aria-label={label+' '+heights.map((n,i)=>positions[i]+' '+n).join(', ')}>
    {heights.map((height,i)=><g key={i} transform={'translate('+[110,60,160,110][i]+' '+[141,166,166,191][i]+')'}
      stroke="#282443" strokeWidth="3" strokeLinejoin="round">
      <path d="M-50 0L0 -25L50 0L0 25Z" fill={paint[i]} fillOpacity=".25"/>
      {Array.from({length:height},(_,j)=><g key={j} transform={'translate(0 '+(-38*j)+')'} fill={paint[i]}>
        <path d="M-50 0V-38L0 -13V25Z"/>
        <path d="M50 0V-38L0 -13V25Z"/>
        <path d="M50 0V-38L0 -13V25Z" fill="#282443" opacity=".18"/>
        <path d="M-50 -38L0 -63L50 -38L0 -13Z"/>
        <path d="M-50 -38L0 -63L50 -38L0 -13Z" fill="white" opacity=".44"/>
        {j===height-1 && Array.from({length:height},(_,k)=>
          <ellipse key={k} cx={(k-(height-1)/2)*18} cy="-38" rx="5" ry="4" fill="#282443" stroke="none"/>)}
        <path d="M-41 -22V-27L-28 -21" stroke="white" strokeLinecap="round" fill="none"/>
      </g>)}
    </g>)}
  </svg>;
}

function Builder({goal,heights,hint,choose}:{goal:number[];heights:number[];hint:boolean;choose:(i:number)=>void}){
  return <>
    <div className="cube-pair">
      <div>Modèle<Cubes heights={goal} label="Modèle"/></div>
      <div>À toi<Cubes heights={heights} label="Ma construction"/></div>
    </div>
    <div className="cube-controls">{positions.map((name,i)=>
      <button key={name} aria-label={'Ajouter '+name} style={{background:paint[i]}}
        disabled={heights.every((n,j)=>n===goal[j])} data-guide={hint && heights[i]<goal[i]}
        onClick={()=>choose(i)}>+</button>)}</div>
  </>;
}

export function Geometry({game}:{game:Game}){
  const [level,setLevel]=useState<number>();
  const [step,advance]=useState(0);
  const [placed,place]=useState<number[]>([]);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>setLevel(Number(challenge(game))),[game]);
  if(level===undefined)return null;
  const hard=level===1;
  const puzzle=puzzles[step];
  const order=tangramOrder(step,hard);
  const width=level+2;
  const pattern=mirrors[level][step];
  const goal=towers[level][step];
  const heights=goal.map((_,i)=>placed.filter(n=>n===i).length);
  const total=game==='tangram'?order.length:game==='mirror'?pattern.length:goal.reduce((a,b)=>a+b);
  const done=placed.length===total;
  const won=done && step===2;
  const prompt=game==='tangram'?'Choisis la pièce qui va dans la zone jaune pour former '+puzzle.name+'.':
    game==='mirror'?'Touche la case en miroir du point entouré.':'Reproduis le modèle. Touche un bouton pour ajouter un cube.';
  const clue=game==='tangram'?'Cherche le '+names[order[placed.length]]+'.':
    game==='mirror'?'Reste sur la même ligne et compte depuis le trait.':'Ajoute un cube '+positions[heights.findIndex((n,i)=>n<goal[i])]+'.';
  const success=game==='tangram'?'Bravo, voilà '+puzzle.name+' !':game==='mirror'?'Les deux côtés se reflètent !':'Ta construction est identique au modèle !';
  function help(){guide(true);assist(true);say(clue);}
  function choose(i:number){
    if(done)return;
    const valid=game==='tangram'?names[order[placed.length]]===names[i] && !placed.includes(i):
      game==='mirror'?reflect(i,width)===pattern[placed.length]:heights[i]<goal[i];
    if(!valid)return help();
    place([...placed,i]);guide(false);
    if(step===2 && placed.length+1===total)complete(game,helped);
  }
  function next(){
    if(won){setLevel(Number(challenge(game)));assist(false);}
    advance(won?0:step+1);place([]);guide(false);
  }
  return <Activity game={game} prompt={done?success:prompt} won={won} restart={next} praise={success}>
    {game==='tangram'?<Tangram key={step} step={step} hard={hard} placed={placed} hint={hint} choose={choose}/>:
      game==='mirror'?<Mirror step={step} level={level} placed={placed} hint={hint} choose={choose}/>:
      <Builder goal={goal} heights={heights} hint={hint} choose={choose}/>}
    <div className="feedback">{done?!won && <button className="engins-link" onClick={next}>Suite →</button>:
      <button onClick={help}>{hint?clue:'Un indice ?'}</button>}</div>
    <div className="steps">{[0,1,2].map(i=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
