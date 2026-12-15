import { Link } from '@tanstack/react-router';
import { useRef, useState, type PointerEvent } from 'react';
import { Activity } from './Activity';
import { drawings, Marks, type Stroke } from './Sketch';
import { complete, save } from './progress';

const models=[
  {name:'Maison',steps:[
    ['Trace les murs de ta maison.','M170 230V475H630V230Z','#258aed'],
    ['Dessine le toit pointu.','M115 230L400 50L685 230','#f14d42'],
    ['Ajoute une porte.','M340 475V310H460V475','#2b975e']
  ]},
  {name:'Voilier',steps:[
    ['Dessine la coque du bateau.','M80 355H720L610 480H190Z','#9158dd'],
    ['Monte tout droit pour faire le mât.','M370 355V50','#282443'],
    ['Ajoute une grande voile.','M370 50L650 305H370','#f14d42']
  ]},
  {name:'Fleur',steps:[
    ['Trace la tige de la fleur.','M400 495V210','#2b975e'],
    ['Dessine un rond au cœur de la fleur.','M400 145A65 65 0 1 1 399 145','#ff9820'],
    ['Dessine les pétales autour du rond.','M400 145C200 -75 125 205 335 210C120 315 320 455 400 275C520 460 665 295 465 210C710 160 495 -60 400 145','#e94a86']
  ]}
] as const;

export function Guided() {
  const [model,select]=useState(0);
  const [step,advance]=useState(0);
  const [layers,paint]=useState<Stroke[][]>([[]]);
  const [saved,mark]=useState('');
  const [error,warn]=useState(false);
  const pointer=useRef<number|null>(null);
  const {steps}=models[model];
  const [prompt,line,ink]=steps[step];
  const won=!!saved || error;
  const strokes=layers.flat();
  function draw(e:PointerEvent<SVGSVGElement>,start:boolean) {
    if(won || (start ? pointer.current!==null || e.button!==0 : pointer.current!==e.pointerId)) return;
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix) return;
    const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const point=Math.round(x)+','+Math.round(y);
    if(start){
      pointer.current=e.pointerId;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    paint(prev=>{
      const layer=prev[step];
      const last=layer.at(-1);
      const next=start || !last ? [...layer,{ink,size:16,points:point}] :
        [...layer.slice(0,-1),{...last,points:last.points+' '+point}];
      return [...prev.slice(0,step),next];
    });
  }
  function next() {
    if(won || pointer.current!==null || !layers[step].length) return;
    if(step+1<steps.length){paint([...layers,[]]);advance(step+1);return;}
    const id='art-'+Date.now();
    if(!save('drawings',JSON.stringify([{id,strokes},...drawings()]))){
      warn(true);complete('guided');return;
    }
    mark(id);complete('guided');
  }
  function reset(i:number) {
    if(pointer.current!==null) return;
    select(i);paint([[]]);advance(0);mark('');warn(false);
  }
  return <Activity game="guided" prompt={prompt} won={won} restart={()=>reset((model+1)%models.length)}>
    {won && saved && <Link className="engins-link" to="/creer" search={{dessin:saved}}>Décorer mon dessin →</Link>}
    <div className="models">{models.map(({name,steps:sample},i)=>
      <button disabled={!!strokes.length && !won} key={name} aria-pressed={model===i} onClick={()=>reset(i)}>
        <svg viewBox="0 0 800 550" aria-hidden="true">{sample.map(([,d,color])=>
          <path key={d} d={d} fill="none" stroke={color} strokeWidth="38" strokeLinejoin="round"/>)} </svg>
        {name}
      </button>)} </div>
    <svg className="paper" viewBox="0 0 800 550" aria-label="Dessin guidé"
      onPointerDown={e=>draw(e,true)} onPointerMove={e=>draw(e,false)}
      onLostPointerCapture={e=>{if(pointer.current===e.pointerId) pointer.current=null;}}>
      <Marks strokes={strokes}/>
      {!won && <path d={line} stroke={ink} opacity=".42" strokeWidth="14" strokeDasharray="10 25" strokeLinecap="round" fill="none"/>}
    </svg>
    <div className="story-end">
      {!won && <>
        <button className="engins-link" disabled={!layers[step].length} onClick={()=>{
          if(pointer.current===null) paint([...layers.slice(0,step),layers[step].slice(0,-1)]);
        }}>Annuler</button>
        <button className="engins-link" disabled={!layers[step].length} onClick={next}
          onPointerUp={e=>{
            // A tap immediately after drawing can lose its compatibility click.
            if(e.pointerType==='touch' && e.isPrimary && document.elementFromPoint(e.clientX,e.clientY)===e.currentTarget) next();
          }}>
          {step===steps.length-1?'Garder au carnet':'Suite →'}</button>
      </>}
    </div>
    {error && <p role="alert">Impossible de garder le dessin. Vérifie le stockage du navigateur.</p>}
    <div className="steps">{steps.map((_,i)=><i key={i} data-filled={i<step || won}/>)} </div>
  </Activity>;
}
