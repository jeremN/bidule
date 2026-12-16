import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { say } from '../components/Activity';
import { read } from '../components/progress';
import { steps } from '../kit/earthwork.js';
import { Flight } from '../components/Pilot';
import type { garageView } from '../kit/garage-view.js';

const strips = import.meta.glob<string>('../art/dock/*.webp', { eager: true, import: 'default' });
type Machine = {id:string; name:string; action:string; strip:string; panel:number; count:number; role?:string};
const machines: Machine[] = [
  ['pelleteuse','Pelleteuse','Lève le godet'], ['camion','Camion-benne','Bascule la benne'],
  ['tractopelle','Tractopelle','Replie le bras'], ['dumper','Dumper','Vide la benne'],
  ['chargeuse','Chargeuse','Lève la pelle'], ['grue','Grue','Remonte le crochet'],
  ['pompe','Pompe à béton','Déplie le bras'], ['toupie','Toupie','Tourne la cuve'],
  ['nacelle','Nacelle','Monte la plateforme'], ['bulldozer','Bulldozer','Lève la lame'],
  ['niveleuse','Niveleuse','Lève la lame'], ['rouleau','Rouleau','Fais-le rouler'],
  ['finisseur','Finisseur','Replie les côtés']
].map(([id,name,action],panel,list)=>({id,name,action,strip:'chantier',panel,count:list.length}));
machines.push(
  {id:'avion',name:'Avion',action:'Rentre les roues',strip:'aeroport',panel:0,count:8,role:'Il emmène les voyageurs très loin. Une fois en l’air, il range ses roues pour mieux glisser dans le ciel.'},
  {id:'helice',name:'Avion à hélice',action:'Tourne l’hélice',strip:'aeroport',panel:1,count:8,role:'Ce petit avion peut se poser sur une piste courte. Son hélice pousse l’air vers l’arrière pour le faire avancer.'},
  {id:'helico',name:'Hélicoptère',action:'Fais-le décoller',strip:'secours',panel:6,count:8,role:'Il va chercher les blessés là où une ambulance ne passe pas. Son grand rotor lui permet de monter tout droit.'},
  {id:'tgv',name:'TGV',action:'Lève le pantographe',strip:'rail',panel:0,count:7,role:'Il transporte des voyageurs de ville en ville. Le bras sur son toit touche le fil qui lui donne du courant.'},
  {id:'shinkansen',name:'Shinkansen',action:'Ouvre les portes',strip:'ville',panel:7,count:9,role:'C’est un train rapide du Japon. Ses portes coulissent pour laisser monter les voyageurs à la gare.'}
);
export const Route=createFileRoute('/engins')({
  head:()=>({meta:[{title:'Bidule · Les engins'}]}),component:Engins
});

function Engins(){
  const canvas=useRef<HTMLCanvasElement>(null);
  const view=useRef<ReturnType<typeof garageView> | null>(null);
  const drag=useRef<{x:number;y:number;k:number;angle:number;pointer:number} | null>(null);
  const [index,select]=useState(0);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  const [info,setInfo]=useState('');
  const [value,setValue]=useState(35);
  const [step,setStep]=useState(-1);
  const [progress,setProgress]=useState(0);
  const frame=useRef(0);
  const position=useRef(0);
  const playing=step>=0;
  const command=steps[step];
  const title=command?.[0] ?? 'Bravo, la terre est livrée !';
  const angle=useRef(.43);
  const machine=machines[index];
  useEffect(()=>{
    let alive=true;
    import('../kit/garage-view.js').then(({garageView})=>{
      if(!alive || !canvas.current)return;
      view.current=garageView(canvas.current);
      setReady(true);
    }).catch(()=>{if(alive)setFailed(true);});
    return ()=>{alive=false;cancelAnimationFrame(frame.current);view.current?.dispose();view.current=null;window.speechSynthesis?.cancel();};
  },[]);
  function move(next:number,yaw=angle.current){
    const v=Math.max(0,Math.min(100,Math.round(next)));
    setValue(v);angle.current=yaw;view.current?.move(v/100,yaw);
  }
  useEffect(()=>{
    if(!ready||playing)return;
    drag.current=null;
    window.speechSynthesis?.cancel();
    const data=view.current?.select(machine.id);
    setInfo(machine.role ?? (data ? data.use+' '+data.how : ''));
    move(35,.43);
  },[machine,ready,playing]);
  function listen(){
    say(playing?title:machine.name+'. '+info+' '+machine.action+' !');
  }
  function stop(){
    cancelAnimationFrame(frame.current);
    frame.current=0;
    drag.current=null;
  }
  function begin(next:number){
    stop();
    if(!playing)view.current?.site();
    setStep(next);
    position.current=0;
    setProgress(0);
    view.current?.work(next,0);
    say(steps[next]?.[0] ?? 'Bravo, la terre est livrée !');
  }
  function scrub(next:number){
    const percent=Math.max(0,Math.min(100,Math.round(next)));
    position.current=percent;
    setProgress(percent);
    view.current?.work(step,percent/100);
  }
  function play(){
    if(frame.current)return;
    if(!command){begin(0);return;}
    stop();
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){begin(step+1);return;}
    const start=performance.now();
    function tick(time:number){
      const t=Math.max(0,(time-start)/Math.max(300,1900*(1-progress/100)));
      if(t>=1){begin(step+1);return;}
      scrub(progress+(100-progress)*t*t*(3-2*t));
      frame.current=requestAnimationFrame(tick);
    }
    frame.current=requestAnimationFrame(tick);
  }
  return <main className="machines">
    <header><Link to="/explorer">‹ Mondes</Link><h1><Flight/>Les engins</h1></header>
    <section className="machine-bench">
      <div className="model">
        <canvas ref={canvas} aria-label={playing?title:machine.name+' en 3D'}
          onPointerDown={e=>{
            if(!ready || !e.isPrimary || e.button!==0 || (playing&&!command))return;
            stop();
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current={x:e.clientX,y:e.clientY,k:playing?progress:value,angle:angle.current,pointer:e.pointerId};
          }}
          onPointerUp={e=>{
            if(playing&&drag.current?.pointer===e.pointerId&&position.current>=95)begin(step+1);
          }}
          onLostPointerCapture={()=>{drag.current=null;}}
          onPointerMove={e=>{
            const d=drag.current;
            if(d?.pointer!==e.pointerId)return;
            if(playing){
              const delta=command[1]==='↑'?d.y-e.clientY:e.clientX-d.x;
              scrub(d.k+delta*100/Math.min(145,e.currentTarget.clientHeight*.5));
              return;
            }
            move(d.k+(d.y-e.clientY)*155/e.currentTarget.clientHeight,
              d.angle+(e.clientX-d.x)*5/e.currentTarget.clientWidth);
          }}/>
        {!ready && <p role="status">{failed?'La 3D est indisponible sur cet appareil.':'Chargement…'}</p>}
        <button className="reset" disabled={!ready} aria-label={playing?"Recommencer":"Recentrer"} onClick={()=>playing?begin(0):move(35,.43)}>↺</button>
      </div>
      <div className="manual">
        {playing&&<ol className="earth-steps" aria-label="Étapes">{steps.map(([name],i)=>
          <li key={name} aria-label={name} aria-current={step===i?'step':undefined}>{step>i?'✓':i+1}</li>)}</ol>}
        <div className={playing?"earth-title":undefined}><h2 aria-live="polite">{playing?title:machine.name}</h2>
          {typeof window!=='undefined' && ready && read('voice')!=='off' && 'speechSynthesis' in window && <button className="listen" onClick={listen} aria-label="Écouter l’explication">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>
          </button>}
        </div>
        {playing?<section className="earth-controls">
          {command&&<input type="range" min="0" max="100" aria-label={title} value={progress}
            onPointerDown={stop}
            onKeyDown={e=>{if(e.repeat&&e.key==='End')e.preventDefault();}}
            onChange={e=>{
              stop();
              const v=+e.target.value;
              if(v===100)begin(step+1);
              else scrub(v);
            }}/> }
          <button className="earth-action" onClick={play} onKeyDown={e=>{if(e.repeat)e.preventDefault();}}>
            <span aria-hidden="true">{command?.[1]??'↺'}</span> {command?title:'Rejouer'}
          </button>
          <button onClick={()=>{stop();setStep(-1);}}>‹ Jeu libre</button>
        </section>:<>
        <p>{info}</p>
        <label>↕ {machine.action}
          <input type="range" min="0" max="100" value={value} onChange={e=>move(+e.target.value)}/>
        </label>
        <section className="machine-actions">
          <button disabled={!ready} onClick={()=>move(value,angle.current+Math.PI/4)}>↔ Tourner</button>
          <button disabled={!ready} className="earth-action" onClick={()=>begin(0)}>★ Au chantier !</button>
        </section></> }
      </div>
    </section>
    {!playing&&<nav aria-label="Choisir un engin">
      {machines.map((m,i)=><button key={m.id} aria-pressed={i===index} onClick={()=>{select(i); window.scrollTo(0,0);}}>
        <span style={{backgroundImage:'url('+strips['../art/dock/'+m.strip+'.webp']+')',backgroundPosition:'center '+100*m.panel/(m.count-1)+'%'}}/>
        {m.name}
      </button>)}
    </nav>}
  </main>;
}
