import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { grades, sources } from './curriculum';
import { skills } from './progress';

export function Cycle(){
  const [selected,choose]=useState('PS');
  const {name,cycle,topics}=grades[selected];
  return <section className="settings cycle" aria-labelledby="grade-guide">
    <h2 id="grade-guide">Repères par classe</h2>
    <div role="group" aria-label="Classe" className="grade-buttons">
      {Object.keys(grades).map(id=><button key={id} aria-pressed={id===selected}
        onClick={()=>choose(id)}>{id}</button>)}
    </div>
    <h3 aria-live="polite">{name} · Cycle {cycle}</h3>
    <p>{cycle===1?'Les enfants avancent à leur rythme. Choisissez une idée à essayer ensemble.':'Des idées à pratiquer en famille. Les liens des rubriques permettent de revoir les premières notions.'}</p>
    {selected==='CE1'&&<Link className="engins-link" to="/ce1">Ouvrir le CE1 →</Link>}
    {selected==='CE2'&&<Link className="engins-link" to="/ce2">Ouvrir le CE2 →</Link>}
    {selected==='CM1'&&<Link className="engins-link" to="/cm1">Ouvrir le CM1 →</Link>}
    {selected==='CM2'&&<Link className="engins-link" to="/cm2">Ouvrir le CM2 →</Link>}
    {selected==='CP'&&<Link className="engins-link" to="/cp">Ouvrir le CP →</Link>}
    {topics.map(({title,games,goal,idea,practice})=><details key={selected+title}>
      <summary>{title}</summary>
      <p>{goal}</p>
      {games.length>0 && <div className="grade-links">
        <strong>{practice?'Pour s’entraîner':'Pour découvrir'}</strong>
        {games.map(id=><Link key={id} to="/mission/$jeu" params={{jeu:id}}>{skills[id][1]}</Link>)}
      </div>}
      <p className="family-idea"><strong>En famille</strong>{idea}</p>
    </details>)}
    <small>Sélection pour 2026–2027, sans évaluation individuelle. Sources consultées le 15 décembre 2026.</small>
    <a href={sources[cycle-1]}>Programmes du cycle {cycle} sur Éduscol ↗</a>
  </section>;
}
