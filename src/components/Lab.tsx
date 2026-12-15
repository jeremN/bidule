import { useEffect, useRef, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete, read } from './progress';
import { fits, paths, pitches, puzzles, shapes, specimens } from './lab';

function Steps({step,total,done}:{step:number;total:number;done:boolean}){
  return <div className="steps">{Array.from({length:total},(_,i)=>
    <i key={i} data-filled={i<step || (i===step && done)}/>)}</div>;
}

function Piece({kind,turn,empty=false}:{kind:number;turn:number;empty?:boolean}){
  return <g transform={'rotate('+turn*90+')'} stroke="#282443" strokeWidth="4" strokeLinejoin="round"
    strokeDasharray={empty?'7 6':undefined} fill={empty?'#fffdf3':['#ff7059','#ffcb32','#46ceac'][kind]}>
    {kind===0?<path d="M-78 32L0 -32L78 32Z"/>:kind===1?<rect x="-54" y="-29" width="108" height="58" rx="4"/>:
      <path d="M-66 0A66 66 0 0 1 66 0Z"/>}
  </g>;
}

export function Picture({scene,done}:{scene:number;done:boolean}){
  const {piece,turn,x,y}=puzzles[scene];
  return <svg className="lab-scene" viewBox="0 0 320 214" aria-label={puzzles[scene].title} role="img">
    <rect width="320" height="214" fill="#abe6ff"/>
    <circle cx="45" cy="41" r="24" fill="#ffdb42"/>
    <path d="M0 166Q80 125 165 166T320 147V214H0Z" fill={scene===2?'#42baff':'#8cdb77'}/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round">
      {scene===0?<g fill="#ffda75">
        <rect x="98" y="90" width="124" height="92" rx="3"/>
        <path d="M117 181V124Q135 107 153 124V181Z" fill="#b87853"/>
        <circle cx="144" cy="152" r="2"/><rect x="170" y="112" width="34" height="34" fill="#6ecbff"/>
        <path d="M187 112V146M170 129H204"/>
      </g>:scene===1?<g fill="#ff725b">
        <path d="M87 102V69H118V102M79 69V56H126V69Z" fill="#684e82"/>
        <rect x="65" y="95" width="126" height="60" rx="14"/>
        <rect x="177" y="34" width="86" height="14" rx="6" fill="#46ceac"/>
        <rect x="51" y="147" width="211" height="14" rx="5"/>
        {[90,151,220].map(cx=><g key={cx}><circle cx={cx} cy="169" r="21" fill="#66618b"/><circle cx={cx} cy="169" r="9" fill="#fff9cd"/></g>)}
      </g>:<g>
        <path d="M159 136V19M159 21L202 32L159 44" fill="#ffda36"/>
        <path d="M151 44L91 123H151Z" fill="#fffdf3"/><path d="M167 53L223 123H167Z" fill="#ff775e"/>
      </g>}
      <g transform={'translate('+x+' '+y+')'}><Piece kind={piece} turn={turn} empty={!done}/></g>
    </g>
  </svg>;
}

export function Mosaic(){
  const [hard,level]=useState(false);
  const [step,advance]=useState(0);
  const [selected,select]=useState<number>();
  const [turn,rotate]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [done,solve]=useState(false);
  useEffect(()=>level(challenge('mosaic')),[]);
  const target=puzzles[step];
  const won=done && step===2;
  const angle=(kind:number,n=selected===kind?turn:0)=>hard?((step===2?0:target.turn+1)+n)%4:kind===target.piece?target.turn:0;
  const success='Bravo, le '+shapes[target.piece]+' complète '+target.title+' !';
  const correct=selected===target.piece;
  const clue=correct?'Tourne la pièce pour la mettre dans le bon sens.':'Cherche le '+shapes[target.piece]+'.';
  function help(){guide(true);assist(true);say(clue);}
  function choose(kind:number,n:number){
    if(kind!==target.piece)return help();
    select(kind);guide(false);rotate(n);
    if(!fits(step,kind,angle(kind,n)))return;
    solve(true);
    if(step===2)complete('mosaic',helped);

  }
  function next(){
    if(won){level(challenge('mosaic'));assist(false);}
    advance(won?0:step+1);select(undefined);solve(false);rotate(0);guide(false);
  }
  return <Activity game="mosaic" praise={success} prompt={done?success:correct?'Fais tourner le '+shapes[target.piece]+'.':'Quelle pièce complète '+target.title+' ?'} won={won} restart={next}>
    <Picture scene={step} done={done}/>
    <div className="oral-grid shape-tray">{shapes.map((name,i)=>
      <button key={name} className="tile" disabled={done || correct} aria-label={name}
        data-active={selected===i || (hint && i===target.piece)} onClick={()=>choose(i,0)}>
        <svg viewBox="-88 -88 176 176" aria-hidden="true"><Piece kind={i} turn={angle(i)}/></svg>
      </button>)}</div>
    <div className="feedback">{done?!won && <button className="engins-link" onClick={next}>Suite →</button>:
      correct?<button className="engins-link" onClick={()=>choose(target.piece,turn+1)}>↻ Tourner</button>:
      <button onClick={help}>{hint?clue:'Un indice ?'}</button>}</div>
    <Steps step={step} total={3} done={done}/>
  </Activity>;
}

function Sample({index}:{index:number}){
  return <g stroke="#282443" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    {[
      <path d="M-20 1H16C38 1 37 -17 17 -17H-24C-53 -17 -53 16 -24 16H24C48 16 48 -8 24 -8H-16" fill="none" strokeWidth="5"/>,
      <g fill="#df9e59"><path d="M-26 -21H26V11H-26Z"/><ellipse cy="-21" rx="26" ry="7" fill="#ffcd84"/><path d="M-16 -9H-10M3 -3H9M14 -12H18"/></g>,
      <g fill="#baccdd"><path d="M-28 -10H16L43 0L16 10H-28Z"/><rect x="-38" y="-18" width="12" height="36" rx="3"/>{[-18,-7,4,15].map(x=><path key={x} d={'M'+x+' -12l7 24'}/>)}</g>,
      <g fill="#f3b35c"><rect x="-23" y="-32" width="46" height="46" rx="4"/><path d="M-15 -19Q-2 -23 15 -18M-14 3Q-2 -2 14 4" stroke="#ad6736"/></g>,
      <path d="M-36 0a36 15 0 1 0 72 0a36 15 0 1 0 -72 0M-13 0a13 6 0 1 0 26 0a13 6 0 1 0 -26 0" fill="#abbdcc" fillRule="evenodd"/>,
      <g><path d="M-43 5L-23 -20L38 -12L25 13Z" fill="#d2e8fc"/><path d="M-28 1L-14 -12M-14 2L-2 -10" stroke="white" strokeWidth="6"/></g>
    ][index]}
  </g>;
}

function samples(){return shuffle(challenge('magnet')?[0,1,2,3,4,5]:[0,1,2,3]);}
export function MagnetArt({tested}:{tested:boolean}){
  return <g stroke="#282443" strokeWidth="4" strokeLinejoin="round">
    <path d="M117 104V60A43 43 0 0 1 203 60V104H175V60A15 15 0 0 0 145 60V104Z" fill="#ff6055"/>
    {[117,175].map(x=><rect key={x} x={x} y="83" width="28" height="21" fill="#fffdf6"/>)}
    {tested && <path d="M91 80L68 70M90 100H65M229 80L252 70M230 100H255" stroke="#e79018"/>}
  </g>;
}

export function Magnet(){
  const [order,setOrder]=useState<number[]>([]);
  const [step,advance]=useState(0);
  const [guess,predict]=useState<boolean>();
  useEffect(()=>setOrder(samples()),[]);
  if(!order.length)return null;
  const index=order[step];
  const [name,sticks,why]=specimens[index];
  const tested=guess!==undefined;
  const won=tested && step===order.length-1;
  const result=name+(sticks?' est attiré par l’aimant.':' reste sur la table.')+' '+why;
  function test(value:boolean){
    predict(value);
    if(step===order.length-1)complete('magnet');
  }
  function next(){
    if(won)setOrder(samples());
    advance(won?0:step+1);predict(undefined);
  }
  return <Activity game="magnet" prompt={tested?result:name+'. L’aimant va-t-il soulever cet objet ?'} won={won} praise={result} restart={next}>
    <svg className="lab-scene" viewBox="0 0 320 225" role="img" aria-label={tested?result:name}>
      <rect width="320" height="225" fill="#cff4ff"/>
      <path d="M0 187H320V225H0Z" fill="#ffbf70" stroke="#282443" strokeWidth="4"/>
      <MagnetArt tested={tested}/>
      <g key={step} className="magnet-item" style={{transform:'translate(160px,'+(tested && sticks?[121,0,122,0,119][index]:[171,176,169,173,172,174][index])+'px)'}}><Sample index={index}/></g>
    </svg>
    {!tested?<div className="lab-vote"><button className="engins-link" onClick={()=>test(true)}>↑ Il monte</button>
      <button className="engins-link" onClick={()=>test(false)}>↓ Il reste</button></div>:
      <div className="feedback magnet-answer"><strong>{guess===sticks?'Tu avais deviné !':'Quelle surprise !'}</strong>
        {won?<button onClick={()=>say(result)}>{result}</button>:<button className="engins-link" onClick={next}>Objet suivant →</button>}</div>}
    <Steps step={step} total={order.length} done={tested}/>
  </Activity>;
}

export function Line({notes,lit=3}:{notes:number[];lit?:number}){
  return <svg viewBox="0 0 170 112" aria-hidden="true">
    {[0,1,2].map(n=><path key={n} d={'M12 '+(22+34*n)+'h146'} stroke="#a2bccd" strokeWidth="2" strokeDasharray="5 6"/>)}
    <polyline points={notes.slice(0,lit+1).map((n,i)=>(25+i*60)+','+(90-34*n)).join(' ')}
      stroke="#282443" strokeWidth="5" fill="none" strokeLinejoin="round"/>
    {notes.slice(0,lit+1).map((n,i)=><circle key={i} cx={25+i*60} cy={90-34*n} r={i===lit?16:11} stroke="#282443" strokeWidth="3" fill={['#58c8ff','#ffcd38','#ff7363'][n]}/>)}
  </svg>;
}

function melodies(){
  const hard=challenge('melody');
  return {hard,order:hard?shuffle([0,1,2,3]):[...shuffle([0,1]),Math.random()<.5?0:1]};
}
export function Melody(){
  const audio=useRef<AudioContext|null>(null);
  const timer=useRef<number|undefined>(undefined);
  const [task,setTask]=useState<ReturnType<typeof melodies>>();
  const [step,advance]=useState(0);
  const [lit,light]=useState(-1);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [done,solve]=useState(false);
  useEffect(()=>{
    setTask(melodies());
    return ()=>{clearTimeout(timer.current);void audio.current?.close();};
  },[]);
  if(!task)return null;
  const target=task.order[step];
  const {name,notes}=paths[target];
  const last=step===task.order.length-1;
  const won=done && last;
  const playing=lit>=0 && lit<3;
  function listen(){
    window.speechSynthesis?.cancel();
    const ctx=window.AudioContext && read('voice')!=='off'?(audio.current??=new AudioContext()):null;
    if(ctx?.state==='suspended')void ctx.resume();
    function beat(n:number){
      light(n);
      if(n===3)return;
      if(ctx){
        const note=ctx.createOscillator(), gain=ctx.createGain(), now=ctx.currentTime;
        note.frequency.value=pitches[notes[n]];
        gain.gain.setValueAtTime(0,now);
        gain.gain.linearRampToValueAtTime(.15,now+.015);
        gain.gain.exponentialRampToValueAtTime(.001,now+.46);
        note.connect(gain).connect(ctx.destination);note.start(now);note.stop(now+.47);
      }
      timer.current=window.setTimeout(()=>beat(n+1),540);
    }
    beat(0);
  }
  function choose(i:number){
    if(i!==target){guide(true);assist(true);say('Suis les points de gauche à droite.');return;}
    solve(true);
    if(last)complete('melody',helped);
    else say(name);
  }
  function next(){
    if(won){setTask(melodies());assist(false);}
    advance(won?0:step+1);solve(false);light(-1);guide(false);
  }
  return <Activity game="melody" prompt="Écoute les notes. Quel chemin fait la mélodie ?" won={won} restart={next} praise={name+' ! Bravo !'}>
    <div className="pitch-board"><Line notes={notes} lit={task.hard && !hint && !done && lit===3?-1:lit}/></div>
    <div className="feedback">
      {done?(!won && <button className="engins-link" onClick={next}>Suite →</button>):
        <button className="engins-link" disabled={playing} onClick={listen}>{playing?'Écoute…':lit<0?'▶ Écouter':'↻ Réécouter'}</button>}
    </div>
    <div className="pitch-options">{paths.slice(0,task.hard?4:2).map((path,i)=>
      <button key={i} className="tile" data-active={done && target===i} disabled={lit!==3 || done}
        aria-label={path.name} onClick={()=>choose(i)}><Line notes={path.notes}/></button>)}</div>
    <div aria-live="polite">{done?name:hint?'Suis les points de gauche à droite.':''}</div>
    <Steps step={step} total={task.order.length} done={done}/>
  </Activity>;
}
