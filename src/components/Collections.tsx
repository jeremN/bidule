import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Activity, ContinueButton, say } from './Activity';
import { Animal, animals } from './Animal';
import { shuffle } from './Games';
import { challenge, complete } from './progress';

type Kind='rows'|'socks';
const patterns=['à pois','rayée','avec un cœur'];
const colors=['rouge','bleue','jaune'];
function sockName(id:number) {
  return 'Chaussette '+colors[Math.floor(id/3)]+' '+patterns[id%3];
}

export function Sock({id}:{id:number}) {
  const color=['#ff705e','#4dbcfa','#ffcf33'][Math.floor(id/3)];
  return <svg viewBox="0 0 90 116" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" fill={color}>
      <path d="M30 14H74V80Q74 97 55 103L32 110C8 117 -3 84 19 76L30 71Z"/>
      <rect x="25" y="5" width="54" height="17" rx="5" fill="#fffdf3"/>
      <path d="M19 76Q41 81 32 110C8 117 -3 84 19 76ZM74 68Q49 68 55 103Q74 97 74 80Z" fill="#fffdf3"/>
      <g fill="#fffdf3" strokeWidth="2.5">
        {id%3===0 ? [37,58].map(y=><g key={y}><circle cx="42" cy={y} r="5"/><circle cx="62" cy={y} r="5"/></g>) :
          id%3===1 ? <path d="M31 32H73V41H31ZM31 52H73V61H31Z"/> :
          <path d="M52 62C17 40 43 23 52 38C61 23 87 40 52 62Z"/>}
      </g>
    </g>
  </svg>;
}

function deal(game:Kind) {
  const hard=challenge(game);
  const pool=shuffle(animals.map((_,i)=>i));
  return shuffle([0,1,2]).map((round,i)=>{
    const size=hard ? 3 : 2;
    const ids=game==='rows' ? shuffle([pool[i],pool[i+3],pool[(i+1)%3]].slice(0,size)) :
      shuffle([0,1,2].slice(0,size).map(j=>(hard ? round : (round+j)%3)*3+(round+j)%3));
    const lower=[...ids.slice(1),ids[0]];
    const gap=round%size;
    return {ids,lower,gap,options:shuffle(ids)};
  });
}

function Laundry({ids,options,placed,match,hint}:{ids:number[];options:number[];placed:number[];
  match:(id:number,slot:number)=>void;hint:()=>void}) {
  const [selected,select]=useState<number>();
  const pointer=useRef<{id:number;x:number;y:number} | null>(null);
  function drag(e:PointerEvent<HTMLButtonElement>) {
    const start=pointer.current;
    if(!start || start.id!==e.pointerId) return;
    e.currentTarget.style.transform='translate('+(e.clientX-start.x)+'px,'+(e.clientY-start.y)+'px)';
  }
  function release(e:PointerEvent<HTMLButtonElement>,id:number) {
    if(pointer.current?.id!==e.pointerId) return;
    pointer.current=null;
    e.currentTarget.style.transform='';
    if(e.type==='pointerup'){
      const slot=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-pair]');
      if(slot && !slot.matches(':disabled')) {
        match(id,Number(slot.dataset.pair));
        select(undefined);
      }
    } else select(undefined);
  }
  return <>
    <div className="clothesline">{ids.map(id=><button key={id} disabled={placed.includes(id)}
      data-pair={id} aria-label={'Paire '+sockName(id).toLowerCase()}
      onClick={()=>{if(selected===undefined) return hint(); match(selected,id); select(undefined);}}>
      <Sock id={id}/>{placed.includes(id)?<Sock id={id}/>:<span>?</span>}
    </button>)}</div>
    <div className="sock-box">{options.map(id=><button key={id} disabled={placed.includes(id)}
      aria-label={sockName(id)} aria-pressed={selected===id}
      onClick={e=>{if(e.detail===0) select(id);}}
      onPointerDown={e=>{
        if(pointer.current || !e.isPrimary || e.button!==0) return;
        select(id);
        pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY};
        e.currentTarget.setPointerCapture(e.pointerId);
      }} onPointerMove={drag} onPointerUp={e=>release(e,id)} onLostPointerCapture={e=>release(e,id)}>
      <Sock id={id}/>
    </button>)}</div>
  </>;
}

export function Collections({game}:{game:Kind}) {
  const [tasks,setTasks]=useState<ReturnType<typeof deal>>([]);
  const [step,advance]=useState(0);
  const [placed,place]=useState<number[]>([]);
  const [hint,show]=useState('');
  const [helped,assist]=useState(false);
  useEffect(()=>{setTasks(deal(game));},[game]);
  if(!tasks.length) return null;
  const {ids,lower,gap,options}=tasks[step];
  const rows=game==='rows';
  const need=rows?1:ids.length;
  const done=placed.length===need;
  const won=done && step===tasks.length-1;

  function guide(line:string) {
    show(line); say(line); assist(true);
  }
  function match(id:number,slot:number) {
    if(done || placed.includes(id)) return;
    if(id!==slot) return guide(rows?animals[id][1]+' est déjà en bas.': 'Cherche la même couleur et le même dessin.');
    place([...placed,id]);show('');
    if(placed.length+1===need && step===tasks.length-1) complete(game,helped);
    else say(rows?animals[id][1]+' !':'Une paire !');
  }
  function next() {
    if(won){setTasks(deal(game));assist(false);}
    place([]); show(''); advance(won?0:step+1);
  }
  return <Activity game={game} won={won} restart={next} prompt={rows?
    'Qui manque en bas ?':'Glisse chaque chaussette vers sa jumelle.'}>
    {rows ? <>
      {[ids,lower].map((row,r)=><div className="pet-row animal-grid" key={r}>
        {row.map((id,i)=><span key={id} role="img" aria-label={r===1 && i===gap && !done?'Case vide':animals[id][1]}>
          {r===1 && i===gap && !done?'?':<Animal kind={animals[id][0]}/>}
        </span>)}
      </div>)}
      <div className="stock scene-stock">{options.map(id=><button className="tile" key={id} disabled={done}
        aria-label={animals[id][1]} onClick={()=>match(id,lower[gap])}><Animal kind={animals[id][0]}/></button>)}</div>
    </> : <Laundry key={step} ids={ids} options={options} placed={placed} match={match}
      hint={()=>guide('Touche d’abord une chaussette en bas.')}/>}
    <div className="feedback" aria-live="polite">
      {done ? !won && <ContinueButton next={next}/> :
        <button onClick={()=>guide(rows?'Cherche qui est en haut et pas en bas.':'Touche une chaussette en bas, puis sa jumelle en haut.')}>
          {hint || 'Un indice ?'}</button>}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
