import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { FoodArt } from './ItemArt';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { brushing, families, foodChoices, foodNames, route, teethToBrush } from './health';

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
        <svg viewBox="0 0 80 80" aria-hidden="true"><FoodArt id={i}/></svg></button>)}</div>}
    {won && <p className="health-note">{success}</p>}
    <div className="feedback">{done?!won && <button className="engins-link" onClick={next}>Suite →</button>:
      <button onClick={help}>{hint?clue:'Un indice ?'}</button>}</div>
    <div className="steps">{Array.from({length:digest?4:3},(_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
