import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Apple, Fir, Parcel } from './Manipulate';
import { cargo } from './manipulation';
import { quantities } from './middle';
import { Pilot } from './Pilot';
import { challenge, complete } from './progress';
import { directions, hintDirection, meadows, motifs, moves, splits, type MathsGame } from './maths';

function Nest(){
  return <svg viewBox="0 0 100 100" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round">
      <ellipse cx="50" cy="61" rx="43" ry="16" fill="#9e5537"/>
      {[32,62].map(x=><ellipse key={x} cx={x} cy="48" rx="16" ry="24" fill="#fffbed"/>)}
      <path d="M7 59Q49 75 93 59Q86 93 49 90Q15 92 7 59Z" fill="#ed9f4d"/>
      <path d="M17 65L51 84M42 70L70 85M83 64L57 77" stroke="#975133"/>
    </g>
  </svg>;
}

const apples=(n:number)=>n===1?'une pomme':quantities[n]+' pommes';

export function Maths({game}:{game:MathsGame}){
  const [level,setLevel]=useState<number>();
  const [step,advance]=useState(0);
  const [selection,setValue]=useState<number>();
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [done,solve]=useState(false);
  useEffect(()=>{setLevel(Number(challenge(game)));},[game]);
  if(level===undefined)return null;
  const [total,red]=splits[level][step];
  const motif=motifs[level][step];
  const board=meadows[level][step];
  const value=selection??(game==='split' && step===2?total:0);
  const at=game==='nest'?(selection??board.start):board.start;
  const path=moves(board,at);
  const direction=hintDirection(board,at);
  const won=done && step===2;
  const prompt=game==='split'?'Il faut '+apples(red)+' dans le panier rouge. Touche les pommes pour les déplacer.':
    game==='motif'?'Continue la guirlande. Recommence le même motif.':
    'Avec les flèches, guide le piaf jusqu’au nid.';
  const clue=game==='split'?(total-value>red?'Touche une pomme du panier rouge.':'Touche une pomme du panier bleu.'):
    game==='motif'?'Regarde le modèle. Cherche le '+cargo[motif[value]]+'.':
    'Va '+directions[direction]+'.';
  const success=game==='split'?apples(red)+' et '+apples(total-red)+', ça fait '+apples(total)+' !':
    game==='motif'?'Bravo, le motif se répète !':'Le piaf a retrouvé son nid !';
  function help(){assist(true);guide(true);say(clue);}
  function play(n:number,correct:boolean){
    setValue(n);guide(false);
    if(!correct)return;
    solve(true);
    if(step===2)complete(game,helped);
    else say(success);
  }
  function next(){
    if(won){setLevel(Number(challenge(game)));assist(false);}
    advance(won?0:step+1);setValue(undefined);guide(false);solve(false);
  }
  return <Activity game={game} prompt={prompt} won={won} restart={next} praise={success}>
    {game==='split'?<div className="apple-crates">
      {[total-value,value].map((n,i)=><div key={i} data-guide={hint && i===Number(total-value<red)}>
        <div>{Array.from({length:n},(_,j)=><button key={j} disabled={done}
          aria-label={'Pomme du panier '+(i?'bleu':'rouge')}
          onClick={()=>{const moved=value+(i?-1:1);play(moved,total-moved===red);}}><Apple/></button>)}</div>
        <b>{n}</b>
      </div>)}
    </div>:game==='motif'?<>
      <div className="garland">
        {[0,1,2].map(row=><div key={row}>{motif.map((kind,i)=>
          <span key={i} data-guide={(row===2 || hint) && i===value}>
            {row<2 || i<value?<Parcel kind={kind}/>:i===value?'?':''}
          </span>)}</div>)}
      </div>
      <div className="oral-grid pattern-options">
        {cargo.map((name,i)=><button key={name} className="tile" disabled={done} aria-label={name}
          onClick={()=>i===motif[value]?play(value+1,value+1===motif.length):help()}><Parcel kind={i}/></button>)}
      </div>
    </>:<>
      <div className="meadow" style={{gridTemplateColumns:'repeat('+board.size+',1fr)'}}>
        {Array.from({length:board.size**2},(_,i)=><span key={i} data-guide={hint && i===path[direction]}>
          {board.trees.includes(i)?<Fir size={2}/>:i===board.goal?<Nest/>:null}
          {i===at && <svg viewBox="0 0 100 100" aria-label="Le piaf" role="img"><Pilot x={57} y={done?60:85} size={done ? .72 : 1}/></svg>}
        </span>)}
      </div>
      <div className="flight-pad">{directions.map((label,i)=><button key={label} aria-label={label}
        data-guide={hint && i===direction} disabled={done || path[i]<0} onClick={()=>play(path[i],path[i]===board.goal)}>
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
            <path transform={'rotate('+(-90*i)+' 16 16)'} d="M16 28V4M5 15L16 4L27 15" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>)}</div>
    </>}
    <div className="feedback" aria-live="polite">
      {done?<><strong>{success}</strong>{!won && <button className="engins-link" onClick={next}>Suite →</button>}</>:
        <button onClick={help}>{hint?clue:'Un indice ?'}</button>}
    </div>
    <div className="steps">{[0,1,2].map(i=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
