import { useState, useEffect } from 'react';
import { Activity } from './Activity';
import { challenge, complete } from './progress';
import { shuffle } from './Games';
import { Pilot } from './Pilot';

const objects = [
  {name:'Le ballon gonflé', floats:true, art:<g>
    <circle r="25" fill="#ff6656"/><path d="M-23 -10Q0 3 23 -10M-22 12Q0 25 22 12" fill="none" stroke="#fffdf6" strokeWidth="6"/>
    <circle r="25" fill="none"/></g>},
  {name:'Le galet', floats:false, art:<path d="M-26 6Q-22 -14 -3 -17Q21 -19 28 5Q30 19 3 19T-26 6Z" fill="#8696b2"/>},
  {name:'Le bouchon de liège', floats:true, art:<g transform="rotate(-20)">
    <rect x="-23" y="-15" width="46" height="30" rx="6" fill="#f3b063"/>
    <ellipse cx="17" rx="7" ry="15" fill="#d88e50"/><path d="M-15 -6h3M-7 6h2M2 -5h2"/></g>},
  {name:'La cuillère en métal', floats:false, art:<g transform="rotate(-25)">
    <rect x="-33" y="-4" width="50" height="8" rx="4" fill="#e1e9fa"/>
    <ellipse cx="20" rx="17" ry="12" fill="#a2b7d2"/><path d="M15 -4Q21 -7 27 -3" stroke="white" fill="none"/></g>}
];

function samples() {
  const pairs = shuffle([0,2]);
  return shuffle(pairs.slice(0,challenge('water') ? 2 : 1).flatMap(i => [i,i+1]));
}

export function Water() {
  const [order,setOrder] = useState<number[]>([]);
  const [step,advance] = useState(0);
  const [guess,predict] = useState<boolean>();
  const [won,finish] = useState(false);
  useEffect(() => {setOrder(samples());},[]);
  if (!order.length) return null;
  const item = objects[order[step]];
  const tested = guess !== undefined;
  const final = step === order.length - 1;
  const result = item.name + (item.floats ? ' flotte à la surface.' : ' coule au fond.');
  function next() {
    if (final) {
      // The goal is to observe every outcome, regardless of the initial prediction.
      complete('water');
      finish(true);
    } else {
      advance(step+1);
      predict(undefined);
    }
  }
  return <Activity game="water" prompt={tested ? result : item.name + ' va flotter ou couler ?'}
    won={won} restart={() => {setOrder(samples()); advance(0); predict(undefined); finish(false);}}>
    <svg viewBox="0 0 360 238" className="water-tank" role="img" aria-label={tested ? result : item.name}>
      <rect width="360" height="238" fill="#fff6da"/>
      <Pilot x={62} y={81} size={.92} outfit="sailor" gesture={tested?"cheer":"point"}/>
      <path d="M12 85H348V214Q348 225 332 225H28Q12 225 12 214Z" fill="#97e2fa"/>
      <path d="M16 208Q49 187 101 207T228 211T344 196V221H16Z" fill="#f6ce7b"/>
      <g fill="#fff" opacity=".8">{[0,1,2,3].map(i => <circle key={i} cx={280+12*(i%2)} cy={173-18*i} r={7-i}/>)}</g>
      <g key={step} stroke="#282443" strokeWidth="3.5" strokeLinecap="round" className="sample"
        style={{transform:'translate(180px,' + (!tested ? 39 : item.floats ? 79 : 193) + 'px)'}}>
        {item.art}
      </g>
      <path d="M12 85Q33 78 54 85T96 85T138 85T180 85T222 85T264 85T306 85T348 85V225H12Z" fill="#0098cc" opacity=".19"/>
      <path d="M12 62V212Q12 225 28 225H332Q348 225 348 212V62" fill="none" stroke="#282443" strokeWidth="6" strokeLinecap="round"/>
      <path d="M24 89H336" stroke="#fff" strokeWidth="3" strokeDasharray="22 10"/>
    </svg>
    {!tested ? <div className="predictions">{[true,false].map(floats =>
      <button key={String(floats)} onClick={() => predict(floats)}>
        <svg viewBox="0 0 80 50" aria-hidden="true">
          <rect y="14" width="80" height="36" rx="6" fill="#79d8f8"/>
          <circle cx="40" cy={floats ? 14 : 38} r="10" stroke="#282443" strokeWidth="3" fill="#ffad36"/>
        </svg>{floats ? 'Flotter' : 'Couler'}
      </button>)}</div> :
      <div className="feedback" aria-live="polite">
        {won ? 'Avec un adulte, essaie avec une cuillère et un citron entier dans un saladier d’eau.' :
          <><span>{guess === item.floats ? 'Tu avais deviné !' : 'Une surprise !'}</span>
          <button className="engins-link" onClick={next}>{final ? 'Terminer ✓' : 'Objet suivant →'}</button></>}
      </div>}
    <div className="steps">{order.map((_,i) => <i key={i} data-filled={i<step || (i===step && tested)}/>)}</div>
  </Activity>;
}
