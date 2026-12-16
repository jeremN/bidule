import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { family, rhythm } from '../components/family';
import { choicesForToday, interests, read, skills } from '../components/progress';
import { say } from '../components/Activity';
import { DrawingSpace, FamilyArt } from '../components/FamilyArt';
import { WorldArt, worlds } from '../components/WorldArt';

export const Route=createFileRoute('/famille')({
  head:()=>({meta:[{title:'Bidule · En famille'}]}),
  component:Family
});

const levels=['Petite section','Moyenne section','Grande section'];
function Rhythm(){
  const audio=useRef<AudioContext|null>(null);
  const [unavailable,fail]=useState(false);
  useEffect(()=>()=>{void audio.current?.close();},[]);
  async function play(){
    window.speechSynthesis?.cancel();
    void audio.current?.close();
    audio.current=null;
    try{
      const ctx=new AudioContext();
      audio.current=ctx;
      await ctx.resume();
      if(ctx!==audio.current)return;
      const start=ctx.currentTime+.06;
      rhythm.forEach((gesture,i)=>{
        const high=gesture==='mains';
        const beat=ctx.createOscillator(),gain=ctx.createGain(),t=start+i*.68;
        beat.type=high?'triangle':'sine';
        beat.frequency.setValueAtTime(high?850:240,t);
        beat.frequency.exponentialRampToValueAtTime(high?450:105,t+.1);
        gain.gain.setValueAtTime(.001,t);
        gain.gain.linearRampToValueAtTime(.18,t+.005);
        gain.gain.exponentialRampToValueAtTime(.001,t+.17);
        beat.connect(gain);gain.connect(ctx.destination);
        beat.start(t);beat.stop(t+.18);
      });
    }catch{fail(true);}
  }
  return <button className="engins-link" onClick={play} disabled={unavailable}>
    {unavailable?'Son indisponible':'♫ Jouer le rythme'}
  </button>;
}
function Family(){
  const [index,select]=useState(0);
  const [level,setLevel]=useState(0);
  const [voice,enable]=useState(false);
  const main=useRef<HTMLElement>(null);
  useEffect(()=>{
    const today=choicesForToday();
    select(today.theme);
    setLevel(['apprendre','moyenne','grande'].indexOf(today.grade));
    enable(!!window.speechSynthesis && read('voice')!=='off');
    function reset(){main.current?.removeAttribute('data-all');}
    window.addEventListener('afterprint',reset);
    return ()=>{window.removeEventListener('afterprint',reset);window.speechSynthesis?.cancel();};
  },[]);
  const current=family[index];
  function listen(){
    window.speechSynthesis.cancel();
    for(const text of [current.title,current.material,current.start,current.steps[level],current.prompt]){
      const line=new SpeechSynthesisUtterance(text);
      line.lang='fr-FR';
      line.rate=.88;
      window.speechSynthesis.speak(line);
    }
  }
  function print(all:boolean){
    main.current?.toggleAttribute('data-all',all);
    window.print();
  }
  return <main className="hub family" ref={main}>
    <nav className="game-nav"><Link className="engins-link" to="/carnet">‹ Carnet</Link>
      <Link className="engins-link" to="/parents">Parents</Link></nav>
    <header>
      <h1>En famille</h1>
      <p className="lead">Choisissez une idée à deux, puis posez l’écran. Vous pouvez jouer sans imprimer.</p>
    </header>
    <nav className="family-themes" aria-label="Thèmes des fiches">
      {interests.map((theme,i)=><button key={theme.name} aria-pressed={i===index} className="world"
        onClick={()=>{select(i);say(family[i].title);}}>
        <WorldArt world={worlds.find(w=>w.to===theme.cover)!}/>{theme.name}
      </button>)}
    </nav>
    <div className="family-tools">
      <label>Pour jouer en <select value={level} onChange={e=>{window.speechSynthesis?.cancel();setLevel(Number(e.target.value));}}>
        {levels.map((name,i)=><option key={i} value={i}>{name}</option>)}
      </select></label>
      {voice&&<button className="engins-link" onClick={listen}>▶︎ Écouter</button>}
      {index===3&&<><Rhythm/><small>Son aigu pour les mains, son grave pour les genoux.</small></>}
    </div>
    {family.map((activity,i)=><section className="family-sheet" data-selected={i===index} key={activity.title}>
      <div className="family-heading"><span>Bidule · {interests[i].name}</span><span>{i+1} / 6</span></div>
      <h2>{activity.title}</h2>
      <FamilyArt i={i}/>
      <p><b>Objectif</b> · {activity.goal}</p>
      <p><b>Matériel</b> · {activity.material}</p>
      <p>{activity.start}</p>
      <div className="family-levels">
        {activity.steps.map((step,j)=><div key={j} aria-current={j===level?'true':undefined}>
          <h3>{levels[j]}</h3><p>{step}</p>
        </div>)}
      </div>
      <p className="family-talk">{activity.prompt}</p>
      <h3>À toi de dessiner</h3>
      <p>{activity.trace}</p>
      <DrawingSpace i={i}/>
    </section>)}
    <div className="family-tools">
      <button className="engins-link" onClick={()=>print(false)}>Imprimer la fiche</button>
      <button className="engins-link" onClick={()=>print(true)}>Imprimer les 6 fiches</button>
    </div>
    <footer>Pour prolonger le jeu
      <Link className="engins-link" to="/mission/$jeu" params={{jeu:current.games[level]}}>{skills[current.games[level]][1]} →</Link>
      {index===2&&<Link className="engins-link" to="/experience/$id" params={{id:'wind'}}>Au labo · Le vent →</Link>}
    </footer>
  </main>;
}
