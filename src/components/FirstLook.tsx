import {useState} from 'react';
import {Activity} from './Activity';
import {Balance, Basin, Changes, Scale} from './Experiments';

// A prediction is never counted as help in the following classroom activity.
export function FirstLook({game}:{game:'balance'|'changes'}){
  const [stage,next]=useState<'predict'|'observe'|'practice'>('predict');
  const weighing=game==='balance';
  if(stage==='practice')return weighing?<Balance/>:<Changes/>;
  const observed=stage==='observe';
  const question=weighing?'Si on ajoute un poids à droite, le plateau va monter ou descendre ?':
    'Après une nuit au congélateur, l’eau va rester liquide ou devenir de la glace ?';
  const result=weighing?'Le plateau de droite descend. Il porte maintenant plus lourd que la pomme.':
    'L’eau a gelé. Quand il fait assez froid, l’eau liquide devient de la glace.';
  const guesses=weighing?['Monter','Descendre']:['Eau liquide','Glace'];
  return <Activity game={game} prompt={observed?result:question} won={false} restart={()=>next('predict')}>
    {weighing?<Scale fruit={0} mass={2} load={observed?3:2}/>:<Basin state={observed?'ice':'liquid'}/>}
    {observed?<button className="engins-link lab-practice" onClick={()=>next('practice')}>À toi de jouer →</button>:
      <div className="lab-guesses">{guesses.map((label,i)=>
        <button key={label} onClick={()=>next('observe')}>
          <svg aria-hidden="true" viewBox="0 0 86 48" stroke="#282443" strokeWidth="3" fill="#6ecdfa" strokeLinejoin="round">
            {weighing?<path d="M43 4L64 25H51V44H35V25H22Z" transform={i?'rotate(180 43 24)':undefined} fill="#ffda38"/>:
             i?<path d="M24 7H62V42H24ZM30 24L41 13M34 33L53 14" fill="#acf1ff"/>:<path d="M43 3Q10 43 43 45Q76 43 43 3Z"/>}
          </svg>{label}
        </button>)}</div>}
  </Activity>;
}
