import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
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
  const angle=useRef(.43);
  const machine=machines[index];
  useEffect(()=>{
    let alive=true;
    import('../kit/garage-view.js').then(({garageView})=>{
      if(!alive || !canvas.current)return;
      view.current=garageView(canvas.current);
      setReady(true);
    }).catch(()=>{if(alive)setFailed(true);});
    return ()=>{alive=false;view.current?.dispose();view.current=null;window.speechSynthesis?.cancel();};
  },[]);
  function move(next:number,yaw=angle.current){
    const v=Math.max(0,Math.min(100,Math.round(next)));
    setValue(v);angle.current=yaw;view.current?.move(v/100,yaw);
  }
  useEffect(()=>{
    if(!ready)return;
    drag.current=null;
    window.speechSynthesis?.cancel();
    const data=view.current?.select(machine.id);
    setInfo(machine.role ?? (data ? data.use+' '+data.how : ''));
    move(35,.43);
  },[machine,ready]);
  function listen(){
    const message=new SpeechSynthesisUtterance(machine.name+'. '+info+' '+machine.action+' !');
    message.lang='fr-FR';message.rate=.91;
    speechSynthesis.cancel();speechSynthesis.speak(message);
  }
  return <main className="machines">
    <header><Link to="/explorer">‹ Mondes</Link><h1><Flight/>Les engins</h1></header>
    <section className="workbench">
      <div className="model">
        <canvas ref={canvas} aria-label={machine.name+' en 3D'}
          onPointerDown={e=>{
            if(!e.isPrimary || e.button!==0)return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current={x:e.clientX,y:e.clientY,k:value,angle:angle.current,pointer:e.pointerId};
          }}
          onLostPointerCapture={()=>{drag.current=null;}}
          onPointerMove={e=>{
            const d=drag.current;
            if(d?.pointer!==e.pointerId)return;
            move(d.k+(d.y-e.clientY)*155/e.currentTarget.clientHeight,
              d.angle+(e.clientX-d.x)*5/e.currentTarget.clientWidth);
          }}/>
        {!ready && <p role="status">{failed?'La 3D est indisponible sur cet appareil.':'Chargement…'}</p>}
        <button className="reset" aria-label="Recentrer" onClick={()=>move(35,.43)}>↺</button>
      </div>
      <div className="manual">
        <div><h2>{machine.name}</h2>
          {typeof window!=='undefined' && ready && 'speechSynthesis' in window && <button className="listen" onClick={listen} aria-label="Écouter l’explication">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>
          </button>}
        </div>
        <p>{info}</p>
        <label>↕ {machine.action}
          <input type="range" min="0" max="100" value={value} onChange={e=>move(+e.target.value)}/>
        </label>
        <button onClick={()=>move(value,angle.current+Math.PI/4)}>↔ Tourner l’engin</button>
      </div>
    </section>
    <nav aria-label="Choisir un engin">
      {machines.map((m,i)=><button key={m.id} aria-pressed={i===index} onClick={()=>{select(i); window.scrollTo(0,0);}}>
        <span style={{backgroundImage:'url('+strips['../art/dock/'+m.strip+'.webp']+')',backgroundPosition:'center '+100*m.panel/(m.count-1)+'%'}}/>
        {m.name}
      </button>)}
    </nav>
  </main>;
}
