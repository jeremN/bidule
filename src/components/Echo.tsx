import { useEffect, useRef, useState } from 'react';
import { Pilot } from './Pilot';
import { Activity } from './Activity';
import { challenge, complete, read } from './progress';

function tune(round:number, hard:boolean) {
  const first = Math.random()<.5 ? 0 : 1;
  const notes = round===1 ? [first,first] : [first,1-first];
  if (round===2) notes.push(first);
  if (hard && round>0) notes.push(1-first);
  return notes;
}

export function Echo() {
  const sound=useRef<AudioContext|null>(null);
  const timer=useRef<number|undefined>(undefined);
  const [round,advance]=useState(0);
  const [notes,setNotes]=useState<number[]>([]);
  const [lit,light]=useState(-1);
  const [playing,play]=useState(false);
  const [count,setCount]=useState(0);
  const [retry,warn]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>()=> {
    clearTimeout(timer.current);
    void sound.current?.close();
    sound.current=null;
  },[]);
  const done=notes.length>0 && count===notes.length;
  const won=done && round===2;

  function hit(i:number) {
    light(i);
    if (!window.AudioContext || read('voice')==='off') return;
    const ctx=sound.current ??= new AudioContext();
    if (ctx.state==='suspended') void ctx.resume();
    const tone=ctx.createOscillator();
    const gain=ctx.createGain();
    const now=ctx.currentTime;
    tone.frequency.setValueAtTime(i ? 780 : 320,now);
    tone.frequency.exponentialRampToValueAtTime(i ? 490 : 155,now+.08);
    gain.gain.setValueAtTime(.001,now);
    gain.gain.linearRampToValueAtTime(.28,now+.008);
    gain.gain.exponentialRampToValueAtTime(.001,now+.34);
    tone.connect(gain).connect(ctx.destination);
    tone.start(now);
    tone.stop(now+.35);
  }

  function listen() {
    window.speechSynthesis?.cancel();
    clearTimeout(timer.current);
    const pattern=notes.length ? notes : tune(round,challenge('echo'));
    setNotes(pattern); setCount(0); warn(false); play(true);
    function beat(n:number) {
      hit(pattern[n]);
      timer.current=window.setTimeout(()=>{
        light(-1);
        if (n+1===pattern.length) play(false);
        else timer.current=window.setTimeout(()=>beat(n+1),260);
      },450);
    }
    if (lit===-1) beat(0);
    else {
      light(-1);
      timer.current=window.setTimeout(()=>beat(0),260);
    }
  }
  function tap(i:number) {
    clearTimeout(timer.current);
    hit(i);
    timer.current=window.setTimeout(()=>light(-1),220);
    warn(i!==notes[count]);
    if (i!==notes[count]) {assist(true); return;}
    setCount(count+1);
    if (round===2 && count+1===notes.length) complete('echo',helped);
  }
  function next() {
    clearTimeout(timer.current); light(-1);
    setNotes([]); setCount(0); advance(won ? 0 : round+1);
    if (won) assist(false);
  }
  return <Activity game="echo" prompt="Écoute et fais comme moi !" won={won} restart={next}>
    <div className="listening drums">
      {['Grand tambour grave','Petit tambour aigu'].map((label,i)=>
        <button className="tile" key={label} aria-label={label} data-lit={lit===i}
          disabled={!notes.length || playing || done} onClick={()=>tap(i)}>
          <svg viewBox="0 0 170 150" aria-hidden="true">
            <g transform={i ? 'translate(24 26) scale(.72)' : undefined} stroke="#282443" strokeWidth="4" strokeLinejoin="round">
              <path d="M22 44V108C22 143 148 143 148 108V44Z" fill={i?'#ff785f':'#42b5ee'}/>
              <path d="M25 57L39 119 58 69 84 130 110 69 131 119 145 57" fill="none" stroke="#fff6cd" strokeWidth="6"/>
              <path d="M21 98C21 132 149 132 149 98V110C149 144 21 144 21 110ZM21 41V53C21 87 149 87 149 53V41Z" fill="#ffbe47"/>
              <ellipse cx="85" cy="41" rx="64" ry="25" fill="#fff5d6"/>
              {lit===i && <path d="M85 13L93 32 116 36 96 48 102 66 85 56 68 66 74 48 54 36 77 32Z" fill="#ffd52f"/>}
            </g>
          </svg>
        </button>)}
    </div>
    <div className="steps">{notes.map((_,i)=><i key={i} data-filled={i<count}/>)}</div>
    <div className="feedback" aria-live="polite">
      {done ? !won && <button className="engins-link" onClick={next}>Bravo ! Suite →</button> :
        <button className="engins-link" disabled={playing} onClick={listen}>
          <svg className="echo-guide" width="56" viewBox="0 0 118 82" aria-hidden="true">
            <Pilot x={60} y={78} outfit="music" gesture={playing||!notes.length?'listen':'point'}/>
          </svg>
          {playing ? 'Écoute…' : !notes.length ? '▶ Écouter' : retry ? 'Encore ? ↻ Réécouter' : 'À toi ! ↻ Réécouter'}
        </button>}
    </div>
    <div className="steps">{[0,1,2].map(i=><i key={i} data-filled={i<round || (i===round && done)}/>)}</div>
  </Activity>;
}
