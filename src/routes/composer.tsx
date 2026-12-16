import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, useRef, useEffect } from 'react';
import { notes, paint, tunes, instruments, tempos, intervals } from '../components/tunes';
import { say } from '../components/Activity';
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
  const [instrument,setInstrument]=useState(0);
  const [tempo,setTempo]=useState(1);
  const [playing,play]=useState(-1);
  const [status,tell]=useState('');
  const [ready,enable]=useState(false);
  const navigate=useNavigate();
  const audio=useRef<AudioContext|null>(null);
  const timer=useRef<number|undefined>(undefined);
  useEffect(()=>{
    const saved=tunes().find(t=>t.id===id);
    const initial=saved?.keys || [];
    const settings=read('music-settings') || '';
    if(!id && /^[012]{2}$/.test(settings)){
      setInstrument(Number(settings[0]));setTempo(Number(settings[1]));
    }else{
      setInstrument(saved?.instrument??0);setTempo(saved?.tempo??1);
    }
    const draft=read('music-draft');
    write(!id && draft && /^[0-7]{1,24}$/.test(draft) ? Array.from(draft,Number) : initial);
    if (initial.length) tell('Mélodie dans ton carnet !');
    enable(true);
    return ()=>{
      clearTimeout(timer.current);
      audio.current?.close(); audio.current=null;
    };
  },[id]);
  function sound(index:number,voice=instrument) {
    if (!window.AudioContext) {tell('Le son est indisponible sur cet appareil.');return;}
    const ctx=audio.current ??= new AudioContext();
    if (ctx.state==='suspended') void ctx.resume();
    const now=ctx.currentTime;
    const hz=261.63 * 2 ** ([0,2,4,5,7,9,11,12][index]/12);
    // Ratios, amplitudes and decay times for each timbre.
    const partials=[
      [[1,.14,.68],[3,.016,.23]],
      [[1,.09,1.25],[2.76,.035,.68],[5.4,.009,.32]],
      [[1,.085,.52],[2,.014,.47]]
    ];
    for(const [harmonic,volume,duration] of partials[voice]){
      const oscillator=ctx.createOscillator(), gain=ctx.createGain();
      oscillator.frequency.value=hz*harmonic;
      gain.gain.setValueAtTime(0,now);
      gain.gain.linearRampToValueAtTime(volume,now+(voice===2?.055:.012));
      if(voice===2)gain.gain.setValueAtTime(volume,now+.20);
      gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
      oscillator.connect(gain);gain.connect(ctx.destination);
      oscillator.start(now);oscillator.stop(now+duration+.01);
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
    timer.current=window.setTimeout(()=>listen(i+1),intervals[tempo]);
  }
  function adjust(voice:number,speed:number){
    stop();setInstrument(voice);setTempo(speed);tell('');
    if(!id)save('music-settings',String(voice)+speed);
  }
  function keep(){
    const key=id || 'air-'+Date.now();
    const others=tunes().filter(t=>t.id!==key);
    if(!save('tunes',JSON.stringify([{id:key,keys,tempo,instrument},...others]))){
      tell('Mémoire pleine. Cet air n’a pas pu être enregistré.');return;
    }
    if (!id) navigate({to:'/composer',search:{air:key},replace:true});
    if(!id) save('music-draft','');
    tell('Mélodie dans ton carnet !');
  }
  return <main className="hub studio">
    <nav className="game-nav"><Link className="engins-link" to="/ateliers">‹ Ateliers</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Ma mélodie</h1>
    <div className="sound-options" role="group" aria-label="Instrument">
      {instruments.map((label,i)=><button key={label} aria-pressed={i===instrument}
        onClick={()=>{adjust(i,tempo);sound(keys[0]??0,i);}}>
        <svg width="26" viewBox="0 0 32 32" stroke="currentColor" fill="#ffb466" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
          <path d={['M3 8H29V24H3ZM7 12H25M7 18H20','M13 5Q16-2 19 5Q26 7 26 20L30 25H2L6 20Q6 7 13 5M12 26Q16 34 20 26','M2 25L24 3L30 9L8 31ZM9 24L12 21M15 18L18 15M21 12L24 9'][i]}/>
        </svg>{label}
      </button>)}
    </div>
    <div className="score" aria-label="Ma partition">
      {!keys.length && <span>Touche les couleurs pour inventer un air !</span>}
      {keys.map((k,i)=><span key={i} style={{background:paint[k]}} aria-current={i===playing}>{notes[k].split(' ')[0]}</span>)}
    </div>
    <div className="xylo">{notes.map((note,i)=>
      <button key={note} aria-label={note} aria-pressed={keys[playing]===i} disabled={!ready}
        style={{background:paint[i],height:128-(i%4)*11}} onClick={()=>hit(i)}>{note.split(' ')[0]}</button>)}
    </div>
    <div className="sound-options" role="group" aria-label="Vitesse">
      {tempos.map((label,i)=><button key={label} aria-pressed={i===tempo}
        onClick={()=>{adjust(instrument,i);say(label);}}>
        <span aria-hidden="true">{'›'.repeat(i+1)}</span>{label}
      </button>)}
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
