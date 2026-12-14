import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, useRef, useEffect } from 'react';
import { notes, paint, tunes } from '../components/tunes';
import { save, read } from '../components/progress';

export const Route = createFileRoute('/composer')({
  validateSearch: (s: Record<string,unknown>): {air?:string} => typeof s.air === 'string' ? {air:s.air} : {},
  component: Composer
});

function Composer() {
  const {air}=Route.useSearch();
  return <Keyboard key={air || 'new'} id={air}/>;
}

function Keyboard({id}:{id?:string}) {
  const [keys,write]=useState<number[]>([]);
  const [playing,play]=useState(-1);
  const [status,tell]=useState('');
  const [ready,enable]=useState(false);
  const navigate=useNavigate();
  const audio=useRef<AudioContext|null>(null);
  const timer=useRef<number|undefined>(undefined);
  useEffect(()=>{
    const initial=tunes().find(t=>t.id===id)?.keys || [];
    const draft=read('music-draft');
    write(!id && draft && /^[0-7]{1,24}$/.test(draft) ? Array.from(draft,Number) : initial);
    if (initial.length) tell('Mélodie dans ton carnet !');
    enable(true);
    return ()=>{
      clearTimeout(timer.current);
      audio.current?.close(); audio.current=null;
    };
  },[id]);
  function sound(index:number) {
    if (!window.AudioContext) {tell('Le son est indisponible sur cet appareil.');return;}
    const ctx=audio.current ??= new AudioContext();
    if (ctx.state==='suspended') void ctx.resume();
    const now=ctx.currentTime;
    const hz=261.63 * 2 ** ([0,2,4,5,7,9,11,12][index]/12);
    for(const harmonic of [1,3]){
      const oscillator=ctx.createOscillator(), gain=ctx.createGain();
      oscillator.frequency.value=hz*harmonic;
      gain.gain.setValueAtTime(0,now);
      gain.gain.linearRampToValueAtTime(.14/(harmonic*harmonic),now+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,now+.68/harmonic);
      oscillator.connect(gain);gain.connect(ctx.destination);
      oscillator.start(now);oscillator.stop(now+.7);
    }
  }
  function stop(){
    clearTimeout(timer.current);play(-1);
  }
  function change(next:number[]) {
    stop();write(next);tell('');
    if (!id) save('music-draft',next.join(''));
  }
  function hit(index:number){
    stop();
    if(keys.length<24) change([...keys,index]);
    else tell('Ton air est complet. Écoute-le ou enlève une note.');
    sound(index);
  }
  function listen(i:number){
    if (i===keys.length) {stop();return;}
    play(i);sound(keys[i]);
    timer.current=window.setTimeout(()=>listen(i+1),440);
  }
  function keep(){
    const key=id || 'air-'+Date.now();
    const others=tunes().filter(t=>t.id!==key);
    if(!save('tunes',JSON.stringify([{id:key,keys},...others]))){
      tell('Mémoire pleine. Cet air n’a pas pu être enregistré.');return;
    }
    if (!id) navigate({to:'/composer',search:{air:key},replace:true});
    if(!id) save('music-draft','');
    tell('Mélodie dans ton carnet !');
  }
  return <main className="hub studio">
    <nav className="game-nav"><Link className="engins-link" to="/">‹ Accueil</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Ma mélodie</h1>
    <Link className="switch-art" to="/creer">Passer au dessin →</Link>
    <div className="score" aria-label="Ma partition">
      {!keys.length && <span>Touche les couleurs pour inventer un air !</span>}
      {keys.map((k,i)=><span key={i} style={{background:paint[k]}} aria-current={i===playing}>{notes[k].split(' ')[0]}</span>)}
    </div>
    <div className="xylo">{notes.map((note,i)=>
      <button key={note} aria-label={note} aria-pressed={keys[playing]===i} disabled={!ready}
        style={{background:paint[i],height:128-(i%4)*11}} onClick={()=>hit(i)}>{note.split(' ')[0]}</button>)}
    </div>
    <div className="story-end">
      <button className="engins-link" disabled={!keys.length} onClick={()=>change(keys.slice(0,-1))}>↶ Annuler</button>
      <button className="engins-link" disabled={!keys.length} onClick={()=>playing===-1 ? listen(0) : stop()}>{playing===-1?'▶ Écouter':'■ Arrêter'}</button>
      <button className="engins-link" disabled={!keys.length} onClick={keep}>Garder</button>
    </div>
    {id && status === 'Mélodie dans ton carnet !' && <Link className="switch-art" to="/composer" search={{}}>Nouvelle mélodie →</Link>}
    <p role="status">{status}</p>
  </main>;
}
