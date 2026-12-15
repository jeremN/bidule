import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Activity, ContinueButton, say } from './Activity';
import { challenge, complete } from './progress';
import { Pilot } from './Pilot';

import { capitals, strokePoints } from './firstWords';
import { peaks, zigzag } from './discover';

const prompts = {
  capitals: ['Trace la première lettre.', 'Trace la deuxième lettre.', 'Trace la dernière lettre.'],
  zigzag: ['Monte et redescends en ligne droite.', 'Trace les sommets pointus.', 'Descends dans les creux et remonte.'],
  arches: ['Monte et redescends le grand pont.', 'Passe sur les petits ponts.', 'Descends et remonte avec le piaf.'],
  loops: ['Fais le tour de l’ovale.', 'Suis le rond avec le piaf.', 'Tourne comme une coquille d’escargot.'],
  trace: ['Fais glisser le piaf vers l’étoile.', 'Fais monter le piaf sur la pente.', 'Suis les vagues avec le piaf.']
};
type Trail = keyof typeof prompts;
const last = 40;
function path(game:Trail, step:number, hard:boolean) {
  const heights=game==='zigzag'?peaks(step,hard):null;
  return Array.from({length:last+1},(_,i) => {
    const t = i/last;
    if (heights) return {x:52+316*t,y:zigzag(heights,t)};
    if (game === 'arches') {
      const count = step===0 ? 1 : hard ? 3 : 2;
      const rise = 120*Math.abs(Math.sin(count*Math.PI*t));
      return {x:52+316*t,y:step===2 ? 55+rise : 175-rise};
    }
    if (game === 'loops') {
      const angle = (step===2 ? 2.5 : 1.65)*Math.PI*t + .175*Math.PI;
      const scale = step===2 ? 1-.82*t : 1;
      return {x:210+(step===1 ? 80 : 143)*scale*Math.cos(angle),y:115-79*scale*Math.sin(angle)};
    }
    const y = step === 0 ? 120 : step === 1 ? 180-115*t : 122-50*Math.sin((hard ? 4 : 2)*Math.PI*t);
    return {x:52+316*t,y};
  });
}

export function Trace({game}:{game:Trail}) {
  const [hard,level] = useState<boolean>();
  const [step,advance] = useState(0);
  const [stroke,setStroke]=useState(0);
  const [index,move] = useState(0);
  const [hint,show] = useState(false);
  const [helped,assist] = useState(false);
  const pointer = useRef<number | null>(null);
  const cursor = useRef(0);
  useEffect(() => {level(challenge(game));},[game]);
  if(hard===undefined)return null;
  const model=game==='capitals'?capitals[Number(hard)][step]:undefined;
  const points=model?strokePoints(model.strokes[stroke],last):path(game,step,hard);
  const prompt=model?(stroke?'Lève le doigt et repars du piaf.':'Trace la lettre '+model.letter+'.'):prompts[game][step];
  const line = points.map(p => p.x+','+p.y).join(' ');
  const bird = points[index];
  const star = points[last];
  const done = index === last;
  const won = done && step === 2;
  const radius = model ? (hard ? 16 : 22) : hard ? 23 : 32;

  function update(n:number, guided=false) {
    if (cursor.current === last) return;
    cursor.current = n;
    move(n); show(false);
    if (n === last) {
      pointer.current = null;
      if(model && stroke+1<model.strokes.length){
        cursor.current=0;move(0);setStroke(stroke+1);
        if(stroke>0)say(prompt);
        return;
      }
      if (step === 2) complete(game,helped || guided);
      else say('Bravo !');
    }
  }
  function follow(e:PointerEvent<SVGSVGElement>) {
    if (e.pointerId !== pointer.current) return;
    const matrix = e.currentTarget.getScreenCTM();
    if (!matrix) return;
    const {x,y} = new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const distance = (n:number) => Math.hypot(points[n].x-x,points[n].y-y);
    let n = cursor.current;
    // Only advance along adjacent points. Lifting a finger never loses progress.
    if (distance(n) > radius + 16) {
      show(true); assist(true);
      return;
    }
    while (n < last && distance(n+1) < distance(n)) n++;
    if (distance(n) <= radius) update(n>=last-2 && distance(last) < 14 ? last : n);
  }
  function next() {
    if (cursor.current !== last) return;
    cursor.current = 0;
    pointer.current = null;
    move(0); setStroke(0); show(false);
    if (won) { level(challenge(game)); assist(false); }
    advance(won ? 0 : step + 1);
  }
  return <Activity game={game} prompt={prompt} won={won} restart={next}>
    <svg className="trace-board" viewBox="0 0 420 230" role="slider" aria-label={model?'Lettre '+model.letter+', trait '+(stroke+1):'Chemin du piaf'}
      tabIndex={0} aria-valuenow={index} aria-valuemin={0} aria-valuemax={last}
      onKeyDown={e => {
        if (!done && ['ArrowRight','ArrowUp'].includes(e.key)) {
          e.preventDefault(); assist(true); update(Math.min(last,cursor.current+2),true);
        }
      }}
      onPointerDown={e => {
        if (done || pointer.current !== null || e.button !== 0) return;
        pointer.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        follow(e);
      }}
      onPointerMove={follow}
      onLostPointerCapture={e => { if (pointer.current === e.pointerId) pointer.current = null; }}>
      <rect width="420" height="230" fill="#91dcff"/>
      <path d="M0 39Q22 12 55 38Q75 -9 110 39Q145 37 151 56H0M279 38Q302 3 326 26Q363 -8 386 27Q407 20 420 40" fill="#fffdf6"/>
      <path d="M0 176Q85 120 207 190T420 157V230H0Z" fill="#77c997"/>
      <path d="M0 205Q150 230 280 187T420 194V230H0Z" fill="#b9e890"/>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {model?.strokes.map((segment,i)=>i!==stroke && <polyline key={i}
          points={segment.map(p=>p.join(',')).join(' ')} stroke={i<stroke?'#008769':'#fff6d8'}
          strokeWidth={i<stroke?12:radius*2} opacity={i<stroke?1:.75}/>)}
        <g visibility={model && done?'hidden':'visible'}>
          <polyline data-trail="active" points={line} stroke="#282443" strokeWidth={radius*2+5}/>
          <polyline points={line} stroke="#fff6d8" strokeWidth={radius*2}/>
          <polyline points={line} stroke="#b28861" strokeWidth="5" strokeDasharray="3 13"/>
        </g>
        <polyline points={points.slice(0,index+1).map(p=>p.x+','+p.y).join(' ')} stroke="#008769" strokeWidth="12"/>
      </g>
      {(!model || !done) && <>
        <path transform={'translate('+star.x+' '+star.y+')'} d="M0 -26 8 -9 26 -8 13 5 16 24 0 15 -16 24 -13 5 -26 -8 -8 -9Z" stroke="#282443" strokeWidth="4" fill="#ffda3b" strokeLinejoin="round"/>
        <Pilot x={bird.x} y={bird.y+(model?21:27)} size={model ? .72 : .91}/>
      </>}
    </svg>
    {model && <strong>Lettre {model.letter} · Trait {stroke+1} sur {model.strokes.length}</strong>}
    <div className="feedback" aria-live="polite">
      {done ? !won && <ContinueButton next={next}/> :
        <button onClick={() => say('Pose ton doigt sur le piaf et suis le chemin.')}>
          {hint ? 'Repars du piaf !' : 'Pose ton doigt sur le piaf.'}</button>}
    </div>
    <div className="steps">{prompts[game].map((_,i) => <i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
