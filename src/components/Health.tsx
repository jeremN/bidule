import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Item } from './Errands';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { brushing, families, foodChoices, foodNames, route, teethToBrush } from './health';

function Food({id}:{id:number}){
  if(id===0 || id===1 || id===3)return <Item id={id===3?2:id}/>;
  return <svg viewBox="0 0 80 80" aria-hidden="true" stroke="#282443" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    {id===2 && <g fill="#a97aef">
      <path d="M37 24Q39 9 52 5M40 17Q18 22 17 6Q36 4 40 17Z" fill="#78cd69"/>
      {[[40,62],[29,46],[51,46],[18,29],[62,29],[40,29]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="12"/>)}
    </g>}
    {id===4 && <><path d="M38 31Q4 7 32 13Q44 -9 48 14Q76 8 46 32Z" fill="#6ac770"/>
      <path d="M39 26C5 23 10 63 36 63L42 75L45 63C75 59 69 21 39 26Z" fill="white"/>
      <path d="M18 48C12 15 69 18 63 49Q41 58 18 48Z" fill="#ff5179"/></>}
    {id===5 && <><path d="M16 38L29 54L28 71H51L50 54L64 36Z" fill="#abdf66"/>
      <path d="M13 44Q0 24 20 21Q20 9 32 12Q46 -2 57 16Q70 15 68 27Q82 42 61 47Q46 42 38 51Q29 42 13 44Z" fill="#4ab972"/>
      <path d="M26 27Q32 17 42 26M42 35Q46 28 54 32" fill="none"/></>}
    {id===6 && <g transform="rotate(-32 40 40)"><path fill="#f3a746" d="M4 42C4 10 76 9 76 42Q76 60 40 60Q4 60 4 42Z"/>
      <path d="M23 27L29 39M38 24L44 36M53 26L59 38" stroke="#ffedaf" strokeWidth="6"/></g>}
    {id===7 && [0,1,2].map(n=><g key={n} transform={'translate('+(n===1?8:0)+' '+(n*22)+')'}>
      <path fill="#ffcf48" d="M12 7L35 13L60 7L57 14L61 21L59 26L36 21L12 26L15 20L11 14Z"/>
      <path d="M32 13V20M39 13V20"/></g>)}
    {id===8 && <><path fill="#fffdf3" d="M11 42Q8 30 17 29Q15 16 28 18Q38 5 48 17Q65 15 64 29Q73 30 69 42Z"/>
      <path d="M23 29L27 27M36 22L39 26M51 31L56 28M40 35H44" stroke="#c3a575"/>
      <path d="M6 39H74Q70 69 40 69Q10 69 6 39Z" fill="#59b9ff"/><path d="M14 48H66" stroke="white"/></>}
  </svg>;
}

type Board={remaining:number[];hint:boolean;choose:(i:number)=>void};
function Digest({current,done,hint,choose}:Omit<Board,"remaining"> & {current:number;done:boolean}){
  return <div className="digest">
    <svg viewBox="0 0 260 360" aria-hidden="true" stroke="#282443" strokeWidth="4" strokeLinejoin="round">
      <path fill="#ffc297" d="M98 102C40 70 72 4 130 4S220 70 162 102V127Q234 132 241 212L220 348Q130 365 40 348L19 212Q26 132 98 127Z"/>
      <path fill="#5b3841" d="M70 56Q64 2 130 4T190 56L164 31Q131 51 98 37Z"/>
      <path d="M106 56V63M154 56V63" strokeWidth="8" strokeLinecap="round"/>
      <path fill="#53b7f4" d="M98 127Q130 153 162 127Q232 134 242 201L213 215L220 348Q130 365 40 348L47 215L18 201Q28 134 98 127Z"/>
      <path d="M130 88V184Q130 198 158 206" fill="none" strokeWidth="23"/>
      <path d="M130 88V184Q130 198 158 206" fill="none" stroke="#ff9284" strokeWidth="15"/>
      <path d="M103 77H157Q152 105 130 105T103 77Z" fill="#cf4469"/>
      <path d="M111 82H149" stroke="white" strokeWidth="6"/>
      <path d="M147 204C202 156 222 264 143 242Q94 230 101 270H80Q76 217 121 220Q147 222 147 204Z" fill="#ff8fa3"/>
      {['#282443','#ffc19b'].map((stroke,i)=><path key={stroke} d="M90 264H173Q202 276 173 288H87Q58 300 87 312H167Q188 312 176 331" fill="none" stroke={stroke} strokeWidth={i?16:23} strokeLinecap="round"/>)}
      <path d="M39 86H104M216 155H141M237 216H195M34 292H80" fill="none" strokeWidth="3"/>
    </svg>
    {route.map(([name],i)=><div className="digest-row" key={name} style={{top:[24,43,60,81][i]+'%'}}>
      <button aria-label={name} disabled={done || i<current} data-guide={hint && i===current}
        style={{left:[15,83,91,13][i]+'%'}} onClick={()=>choose(i)}>{i<current?'✓':'?'}</button>
      <button aria-label={name} tabIndex={-1} aria-hidden="true" className="organ-hit" disabled={done || i<current}
        style={{left:[50,50,59,50][i]+'%',width:[26,20,44,48][i]+'%'}} onClick={()=>choose(i)}/>
    </div>)}
  </div>;
}

function Brush({remaining,hint,choose,hard,step}:Board & {hard:boolean;step:number}){
  const [drag,setDrag]=useState(false);
  const count=hard?6:4;
  return <div className="grin" style={{gridTemplateColumns:'repeat('+count+',1fr)'}}
    onPointerDown={e=>{if(e.isPrimary && e.button===0){setDrag(true);e.currentTarget.setPointerCapture(e.pointerId);}}}
    onLostPointerCapture={()=>setDrag(false)}
    onPointerMove={e=>{
      if(!drag || !e.isPrimary)return;
      const button=document.elementFromPoint(e.clientX,e.clientY)?.closest('button');
      if(button && e.currentTarget.contains(button))choose(Number(button.dataset.tooth));
    }}>
    {Array.from({length:count*2},(_,i)=>{
      const dirty=remaining.includes(i);
      return <button key={i} data-bottom={i>=count} data-tooth={i} data-guide={hint && remaining[0]===i} disabled={!dirty}
        aria-label={'Dent du '+(i<count?'haut':'bas')+' '+(1+i%count)}
        onPointerDown={e=>{if(e.isPrimary && e.button===0)choose(i);}}
        onClick={e=>{if(e.detail===0)choose(i);}}>
        <svg viewBox="0 0 52 74" aria-hidden="true">
          <path d="M3 9Q26 -1 49 9L48 60Q47 71 26 70Q5 71 4 60Z" fill={dirty?'#fff2c2':'white'} stroke="#282443" strokeWidth="3"/>
          {dirty?<g fill="#d78c47"><circle cx="18" cy="27" r="7"/><circle cx="33" cy="45" r="9"/><circle cx="18" cy="54" r="4"/></g>:
            (step===2 || step===Number(i>=count)) && <path d="M26 17L31 32L43 38L31 42L26 58L21 42L9 38L21 32Z" fill="#75cfff"/>}
        </svg>
      </button>;
    })}
  </div>;
}

type Game='digestion'|'teeth'|'foods';
export function Health({game}:{game:Game}){
  const [level,setLevel]=useState<boolean>();
  const [step,advance]=useState(0);
  const [selected,select]=useState<number[]>([]);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [options,setOptions]=useState<number[]>([]);
  useEffect(()=>{
    const hard=challenge(game);
    setLevel(hard);
    if(game==='foods')setOptions(shuffle(foodChoices(0,hard)));
  },[game]);
  if(level===undefined)return null;
  const digest=game==='digestion',brush=game==='teeth';
  const targets=digest?[step]:brush?teethToBrush(step,level):[step*3,step*3+1,step*3+2];
  const remaining=targets.filter(i=>!selected.includes(i));
  const done=remaining.length===0;
  const won=done && step===(digest?3:2);
  const success=digest?route[step][2]:brush?brushing[step][1]:families[step][1];
  const prompt=digest?(level?route[step][1]:'Touche '+route[step][0].toLowerCase()+'. '+route[step][1]):
    brush?brushing[step][0]+' Glisse le doigt ou touche chaque dent tachée.':'Trouve '+families[step][0]+'.';
  const clue=digest?route[step][0]+'.':brush?'Frotte la dent entourée.':'Cherche cet aliment. '+foodNames[remaining[0]]+'.';
  function help(){assist(true);guide(true);say(clue);}
  function choose(i:number){
    if(done || selected.includes(i))return;
    if(!remaining.includes(i)){if(!brush)help();return;}
    select([...selected,i]);guide(false);
    if(remaining.length===1 && step===(digest?3:2))complete(game,helped);
  }
  function next(){
    const nextStep=won?0:step+1;
    const hard=won?challenge(game):Boolean(level);
    if(won){setLevel(hard);assist(false);}
    if(game==='foods')setOptions(shuffle(foodChoices(nextStep,hard)));
    advance(nextStep);select([]);guide(false);
  }
  const board={remaining,hint,choose};
  return <Activity game={game} prompt={done?success:prompt} won={won} restart={next} praise={success}>
    {digest?<Digest {...board} current={done?step+1:step} done={done}/>:
      brush?<Brush {...board} hard={level} step={step}/>:
      <div className="food-grid">{options.map(i=><button key={i} disabled={done || selected.includes(i)}
        aria-label={foodNames[i]} data-guide={hint && remaining[0]===i} data-picked={selected.includes(i)} onClick={()=>choose(i)}>
        <Food id={i}/></button>)}</div>}
    {won && <p className="health-note">{success}</p>}
    <div className="feedback">{done?!won && <button className="engins-link" onClick={next}>Suite →</button>:
      <button onClick={help}>{hint?clue:'Un indice ?'}</button>}</div>
    <div className="steps">{Array.from({length:digest?4:3},(_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
