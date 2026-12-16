import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState,useRef,useEffect,type PointerEvent } from 'react';
import { RoadScene,Vehicle } from '../components/RoadScene';
import { cars,circuits,closed,nextStep,validRoad,type Road } from '../components/roadKit';
import { read,save } from '../components/progress';
import { Replay,useAtlasVoice } from '../components/Atlas';
import { say } from '../components/Activity';

export const Route=createFileRoute('/circuits')({
  head:()=>({meta:[{title:'Bidule · Mes circuits'}]}),
  validateSearch:(s:Record<string,unknown>):{circuit?:string}=>
    typeof s.circuit==='string'&&/^road-\d+$/.test(s.circuit)?{circuit:s.circuit}:{},
  component:Workshop
});

function Workshop(){
  const {circuit}=Route.useSearch();
  return <Track key={circuit||'new'} id={circuit}/>;
}

const hint='Touche une case pour commencer. Suis les petits plus avec ton doigt. Puis appuie sur Rouler !';
function Track({id}:{id?:string}){
  useAtlasVoice();
  const draft='track.'+(id||'new');
  const navigate=useNavigate();
  const [road,setRoad]=useState<Road>({path:[],vehicle:0});
  const [past,undo]=useState<number[][]>([]);
  const [future,redo]=useState<number[][]>([]);
  const [status,tell]=useState('');
  const [ready,enable]=useState(false);
  const [pose,move]=useState<string>();
  const [running,play]=useState(false);
  const line=useRef<SVGPathElement>(null);
  const drag=useRef<number|null>(null);
  const current=useRef(road);
  const {path,vehicle}=road;
  const loop=closed(path);
  const prompt=!path.length?'Touche une case pour partir.':loop?'La boucle est fermée !':
    nextStep(path,path[0])?'Reviens au départ pour fermer la boucle.':
    Array.from({length:25},(_,i)=>nextStep(path,i)).some(Boolean)?'Suis les + pour tracer la route.':'Au bout du chemin ! Essaie « Annuler ».';
  useEffect(()=>{
    const saved=circuits(read('circuits')).find(c=>c.id===id);
    let initial:Road=saved?{path:saved.path,vehicle:saved.vehicle}:{path:[],vehicle:0};
    try{
      const data=JSON.parse(read(draft)||'null');
      if(validRoad(data))initial=data;
    }catch{/* Keep the saved circuit. */}
    undo(initial.path.map((_,i)=>initial.path.slice(0,i)));
    current.current=initial;setRoad(initial);enable(true);say(hint);
  },[draft,id]);

  useEffect(()=>{
    if(!running||!line.current)return;
    const curve=line.current,length=curve.getTotalLength();
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start=performance.now();
    let frame=0,last=-1;
    function tick(now:number){
      const elapsed=Math.max(0,now-start);
      const distance=Math.min(length,(reduced?Math.floor(elapsed/480)*480:elapsed)*.20);
      if(distance!==last){
        const p=curve.getPointAtLength(distance);
        const a=curve.getPointAtLength(Math.max(0,distance-2)),b=curve.getPointAtLength(distance+2);
        move(`translate(${p.x} ${p.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI})`);
        last=distance;
      }
      if(distance<length)frame=requestAnimationFrame(tick);
      else{play(false);tell('Arrivée !');say('Arrivée !');}
    }
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[running]);

  function change(next:Road){
    current.current=next;setRoad(next);move(undefined);
    tell(save(draft,JSON.stringify(next))?'':'Mémoire pleine. Ton circuit reste sur cette page.');
  }
  function draw(cell:number,sliding=false){
    if(!ready||running)return;
    const before=current.current;
    if(!nextStep(before.path,cell)){
      if(!sliding&&cell!==before.path.at(-1)){
        const text=closed(before.path)?'Appuie sur Rouler ou Annuler.':'Choisis un + juste à côté de la route.';
        tell(text);say(text);
      }
      return;
    }
    undo(list=>[...list.slice(-79),before.path]);redo([]);
    change({...before,path:[...before.path,cell]});
  }
  function slide(cell:number){
    const from=current.current.path.at(-1);
    if(from===undefined||cell<0||cell===from)return;
    // Some touch screens skip intermediate cells during a quick straight swipe.
    const delta=cell-from;
    const stride=Math.sign(delta)*(delta%5===0?5:1);
    if(delta%5!==0&&Math.floor(from/5)!==Math.floor(cell/5))return;
    for(let i=from+stride;i!==cell+stride;i+=stride){
      if(!nextStep(current.current.path,i))break;
      draw(i,true);
    }
  }
  function point(e:PointerEvent<HTMLDivElement>){
    const box=e.currentTarget.getBoundingClientRect();
    const x=Math.floor(5*(e.clientX-box.left)/box.width),y=Math.floor(5*(e.clientY-box.top)/box.height);
    return x<0||x>=5||y<0||y>=5?-1:x+5*y;
  }
  function keep(){
    const key=id||'road-'+Date.now();
    const others=circuits(read('circuits')).filter(c=>c.id!==key);
    if(!save('circuits',JSON.stringify([{id:key,...road},...others]))){
      tell('Mémoire pleine. Impossible de garder ce circuit.');return;
    }
    save(draft,'null');
    if(!id)navigate({to:'/circuits',search:{circuit:key},replace:true});
    else tell('Circuit gardé !');
  }
  return <main className="hub studio builder racing">
    <nav className="game-nav"><Link className="engins-link" to="/ateliers">‹ Ateliers</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Mon circuit <Replay text={hint}/></h1>
    <div className="block-workbench">
      <div className="road-board">
        <RoadScene road={road} guide={!running} line={line} pose={pose}/>
        <div className="road-grid" onPointerDown={e=>{
          if(e.button!==0||running||drag.current!==null)return;
          drag.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);draw(point(e));
        }} onPointerMove={e=>{if(e.pointerId===drag.current)slide(point(e));}}
          onLostPointerCapture={e=>{if(e.pointerId===drag.current)drag.current=null;}}>
          {Array.from({length:25},(_,i)=><button key={i} disabled={running||!ready}
            aria-label={'Case '+(i+1)+(nextStep(path,i)?', libre':', indisponible')}
            onClick={e=>{if(!e.detail)draw(i);}}/>)}
        </div>
      </div>
      <div>
        <p role="status">{status||prompt}</p>
        <div className="block-tools road-cars">{cars.map((name,i)=>
          <button key={name} disabled={running} aria-pressed={i===vehicle} onClick={()=>{change({...road,vehicle:i});say(name);}}>
            <svg viewBox="-45 -31 90 62" aria-hidden="true"><Vehicle kind={i}/></svg>{name}
          </button>)}</div>
        <button className="engins-link road-go" disabled={path.length<2} onClick={()=>{
          move(undefined);play(!running);tell(running?'':'En route !');
        }}>{running?'■ Arrêter':'▶ Rouler'}</button>
        <div className="block-tools">
          <button disabled={running||!past.length} onClick={()=>{
            redo([path,...future]);undo(past.slice(0,-1));change({...road,path:past.at(-1)!});
          }}>Annuler</button>
          <button disabled={running||!future.length} onClick={()=>{
            undo([...past,path]);redo(future.slice(1));change({...road,path:future[0]});
          }}>Refaire</button>
          <button disabled={running||!path.length} onClick={()=>{
            undo([...past,path]);redo([]);change({...road,path:[]});
          }}>Effacer</button>
        </div>
        <div className="story-end">
          <button className="engins-link" disabled={running||path.length<2} onClick={keep}>Garder</button>
          {id&&<Link className="engins-link" to="/circuits" search={{}}>Nouveau circuit</Link>}
        </div>
      </div>
    </div>
  </main>;
}
