import {Link} from '@tanstack/react-router';
import {useEffect,useRef,useState} from 'react';
import {say} from './Activity';
import {read,save} from './progress';
import {ScienceArt} from './ScienceArt';
import {actionFor,initial,investigations,promptFor,resume,type Investigation,type Trial} from './science';

function PickArt({topic,other}:{topic:Investigation;other:boolean}){
  return <svg viewBox="0 0 86 48" stroke="#282443" strokeWidth="3" strokeLinecap="round" fill="#ffda38" aria-hidden="true">
    {topic==='paint'?<ellipse cx="43" cy="24" rx="26" ry="18" fill={other?'#ff8b21':'#57b745'}/>:
      topic==='shadowSize'?<circle cx="43" cy="24" r={other?10:21} fill="#51456e"/>:
      topic==='solar'?<><circle cx="43" cy="20" r="16" fill={other?'#ffda38':'#a3aec2'}/><path d="M37 41h12M37 46h12"/>{other&&<path d="M15 20h6M65 20h6M21 5l4 4M65 5l-4 4"/>}</>:
      topic==='globe'?other?<path d="M51 4A21 21 0 1 0 63 36A22 22 0 0 1 51 4Z" fill="#5865ba"/>:<><circle cx="43" cy="24" r="14"/><path d="M43 2v3M43 43v3M21 24h3M62 24h3"/></>:
      topic==='ramp'?<><path d="M4 10L32 36H82" fill="none"/><circle cx={other?73:39} cy="28" r="8" fill="#ff6656"/></>:
      topic==='wind'?<path d={other?'M30 7L48 24L30 41':'M10 7L28 24L10 41M32 7L50 24L32 41M54 7L72 24L54 41'} fill="none" strokeWidth="7"/>:
      <path d={other?'M5 24q5-34 10 0t10 0t10 0t10 0t10 0t10 0t10 0':'M5 24q18-34 36 0t36 0'} fill="none"/>}
  </svg>;
}

export function Experiment({topic}:{topic:Investigation}){
  const lab=investigations[topic], key='lab.'+topic;
  const [trial,update]=useState(initial);
  const [ready,mount]=useState(false);
  const [advanced,compare]=useState(false);
  const [progress,move]=useState(0);
  const [moving,animate]=useState(false);
  const [explain,show]=useState(false);
  const frame=useRef(0);
  const audio=useRef<AudioContext|null>(null);
  const {guess,observed,second}=trial;
  const predicting=guess===null;
  const action=actionFor(topic,second);
  const prompt=explain?lab.why:promptFor(topic,trial,advanced);
  const spoken=predicting?prompt+' '+lab.guesses.join(' ou ')+' ?':prompt;
  useEffect(()=>{
    const saved=resume(read(key));
    update(saved);
    move(saved.observed?1:0);
    compare(read('level')==='plus'||(read('level')!=='easy'&&read(key+'.done')==='yes'));
    mount(true);
    return ()=>{cancelAnimationFrame(frame.current);void audio.current?.close();};
  },[key]);
  useEffect(()=>{
    if(ready)say(spoken);
    return ()=>window.speechSynthesis?.cancel();
  },[ready,spoken]);
  function change(next:Trial){
    update(next);
    save(key,JSON.stringify(next));
    show(false);
    move(next.observed?1:0);
    if(next.second&&next.observed)save(key+'.done','yes');
  }
  function pluck(){
    if(topic!=='vibrations'||read('voice')==='off'||!window.AudioContext)return;
    const ctx=audio.current??=new AudioContext();
    void ctx.resume();
    const tone=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
    tone.frequency.value=second?440:220;
    gain.gain.setValueAtTime(.001,now);
    gain.gain.exponentialRampToValueAtTime(.09,now+.015);
    gain.gain.exponentialRampToValueAtTime(.001,now+.85);
    tone.connect(gain).connect(ctx.destination);
    tone.start(now);tone.stop(now+.9);
  }
  function finish(){
    animate(false);
    change({...trial,observed:true});
  }
  function run(){
    if(moving||predicting)return;
    window.speechSynthesis?.cancel();
    pluck();
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced&&topic!=='vibrations'){finish();return;}
    animate(true);
    const start=performance.now();
    function tick(time:number){
      const k=Math.max(0,(time-start)/(topic==='vibrations'?960:1850));
      if(k>=1){finish();return;}
      if(!reduced)move(k);
      frame.current=requestAnimationFrame(tick);
    }
    frame.current=requestAnimationFrame(tick);
  }
  return <main className="hub activity lab-trial">
    <nav className="game-nav"><Link className="engins-link" to="/laboratoire" hash={'lesson-'+topic}>‹ Laboratoire</Link>
      <button className="engins-link" onClick={()=>{cancelAnimationFrame(frame.current);animate(false);change(initial);}}>↺ Début</button></nav>
    <h1>{lab.title}</h1>
    <div className="instruction" aria-live="polite">
      {ready&&window.speechSynthesis&&read('voice')!=='off'?<button onClick={()=>say(spoken)}>{prompt}
        <svg aria-hidden="true" width="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>
      </button>:<span>{prompt}</span>}
    </div>
    <button className="lab-demo" aria-label={action} disabled={!ready||predicting||moving} onClick={run}>
      <ScienceArt topic={topic} second={second} k={progress}/>
      <span>{second?'2':'1'} / 2</span>
    </button>
    {predicting?<div className="lab-guesses">
      {lab.guesses.map((label,i)=><button key={label} disabled={!ready} onClick={()=>change({...trial,guess:i?1:0})}>
        <PickArt topic={topic} other={i===1}/>{label}
      </button>)}
    </div>:!observed?<div className="lab-do">
      <input type="range" min="0" max="100" value={Math.round(progress*100)} aria-label={action} disabled={moving}
        onChange={e=>{const v=+e.target.value;move(v/100);if(v===100){pluck();finish();}}}/>
      <button className="engins-link" disabled={moving} onClick={run}>▶ {action}</button>
    </div>:<div className="lab-results">
      <span>Ton idée · {lab.guesses[guess]}</span>
      <button className="engins-link" disabled={moving} onClick={()=>show(!explain)}>{explain?'Voir le résultat':'Pourquoi ?'}</button>
      <button className="engins-link" disabled={moving} onClick={()=>{if(second&&read('level')!=='easy')compare(true);change({...initial,second:!second});}}>{second?'↺ Rejouer':'Deuxième essai →'}</button>
    </div>}
  </main>;
}
