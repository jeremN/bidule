import { useEffect, useRef, useState } from 'react';
import { Activity, say } from './Activity';
import { Animal } from './Animal';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { Bird, Domino, Star } from './LogicArt';
import { connect, dominoRounds, mazeRound, neighbours, peers, puzzle, species, type LogicGame } from './logic';

type Props={step:number;hard:boolean;hint:boolean;done:boolean;clear:()=>void;help:()=>void;finish:()=>void};

function Maze({clear,step,hard,hint,done,help,finish}:Props){
  const [board]=useState(()=>mazeRound(step,hard));
  const {size,start,goal,exits,parent}=board;
  const [path,setPath]=useState([start]);
  const here=path[path.length-1];
  const drag=useRef<number|null>(null);
  const links=neighbours(here,size);
  function go(to:number,sliding=false){
    if(done || to===here)return;
    if(!exits[here][links.indexOf(to)]){
      if(!sliding)help();
      return;
    }
    clear();
    const back=path.indexOf(to);
    setPath(back<0?[...path,to]:path.slice(0,back+1));
    if(to===goal)finish();
  }
  return <div className="hedge" style={{gridTemplateColumns:'repeat('+size+',1fr)'}}
    onKeyDown={e=>{
      const dir=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);
      if(dir<0)return;
      e.preventDefault();
      if(exits[here][dir])e.currentTarget.querySelector<HTMLButtonElement>('[data-cell="'+links[dir]+'"]')?.focus();
      go(links[dir]);
    }}
    onPointerDown={e=>{
      if(!done && e.isPrimary && e.button===0 && (e.target as Element).closest('[data-bird=true]')){
        drag.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);
      }
    }}
    onLostPointerCapture={()=>{drag.current=null;}}
    onPointerMove={e=>{
      if(drag.current!==e.pointerId)return;
      const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]');
      if(cell && e.currentTarget.contains(cell))go(Number(cell.getAttribute('data-cell')),true);
    }}>
    {exits.map((open,i)=><button key={i} data-cell={i} tabIndex={i===here?0:-1} data-bird={here===i} disabled={done}
      aria-label={'Ligne '+(1+Math.floor(i/size))+' case '+(i%size+1)+(here===i?', piaf':i===goal?', étoile':'')}
      data-near={!done && !!exits[here][links.indexOf(i)]} data-guide={hint && i===parent[here]} className={path.includes(i)?'visited':''}
      style={{borderWidth:open.map(ok=>ok?'0':'3px').join(' ')}}
      onClick={()=>go(i)}>
      {here===i?<Bird/>:i===goal?<Star/>:path.includes(i)?<i/>:null}
    </button>)}
  </div>;
}

function Dominoes({step,hard,hint,done,help,finish}:Props){
  const {start,choices}=dominoRounds[Number(hard)][step];
  const [tiles]=useState(()=>shuffle(choices));
  const [joined,join]=useState<number[]>();
  return <div className="domino-table">
    <div className="domino-line">
      <Domino tile={start} open={!done}/>
      {joined?<Domino tile={joined}/>:<span>?</span>}
    </div>
    {!done && <div className="domino-tray">{tiles.map(tile=>{
      const match=connect(start[1],tile);
      return <button key={tile.join('-')} aria-label={tile.join(' et ')} data-guide={hint && !!match}
        onClick={()=>{if(!match)return help();join(match);finish();}}><Domino tile={tile}/></button>;
    })}</div>}
  </div>;
}

function Sudoku({clear,step,hard,hint,done,help,finish}:Props){
  const [{given,order,values}]=useState(()=>puzzle(step,hard));
  const [filled,fill]=useState(0);
  const current=order[filled];
  const placed=order.slice(0,filled);
  return <>
    <div className="animal-grid">
      {values.map((n,i)=>{
        const visible=given[i]>=0 || placed.includes(i);
        return <span key={i} data-target={i===current} data-peer={!done && peers(i,current)}
          aria-label={visible?species[n]:i===current?'Case à compléter':'Case vide'}>
          {visible?<Animal kind={species[n]} cutout/>:i===current?'?':null}
        </span>;
      })}
    </div>
    {!done && <div className="animal-choices">{species.map((kind,i)=>
      <button key={kind} aria-label={kind} data-guide={hint && i===values[current]} onClick={()=>{
        if(i!==values[current])return help();
        clear();fill(filled+1);
        if(filled+1===order.length)finish();
      }}><Animal kind={kind} cutout/></button>)}</div>}
  </>;
}

const instructions={
  maze:['Aide le piaf à rejoindre l’étoile. Glisse ou touche la case suivante.','Suis la case entourée. Tu peux revenir en arrière.','Le piaf a trouvé l’étoile !'],
  dominoes:['Choisis un domino avec autant de points que sur le côté jaune.','Compte les points sur le côté jaune et cherche le même nombre de points sur un côté.','Les deux côtés qui se touchent ont autant de points !'],
  sudoku:['Quel animal manque dans la case jaune ?','Un de chaque par ligne, par colonne et par carré de quatre cases.','Chaque animal est là une seule fois par ligne, colonne et petit carré !']
};

export function Logic({game}:{game:LogicGame}){
  const [hard,level]=useState<boolean>();
  const [step,advance]=useState(0);
  const [done,solve]=useState(false);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>level(challenge(game)),[game]);
  if(hard===undefined)return null;
  const won=done && step===2;
  const [prompt,clue,success]=instructions[game];
  function help(){assist(true);guide(true);say(clue);}
  function finish(){
    solve(true);guide(false);
    if(step===2)complete(game,helped);
  }
  function next(){
    if(won){level(challenge(game));assist(false);}
    advance(won?0:step+1);solve(false);guide(false);
  }
  const Board=game==='maze'?Maze:game==='dominoes'?Dominoes:Sudoku;
  return <Activity game={game} prompt={done?success:prompt} won={won} restart={next} praise={success}>
    <Board key={step} {...{step,hard,hint,done,help,finish,clear:()=>guide(false)}}/>
    <div className="feedback">{done?!won && <button className="engins-link" onClick={next}>Suite →</button>:
      <button onClick={help}>{hint?clue:'Un indice ?'}</button>}</div>
    <div className="steps">{[0,1,2].map(i=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
