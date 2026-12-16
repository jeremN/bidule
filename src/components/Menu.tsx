import { AtlasEntry } from './Atlas';
import { lessonArt } from './LessonArt';
import { Link } from '@tanstack/react-router';
import { useState, useEffect, type ReactNode } from 'react';
import { games, skills, sections, review, type Game } from './progress';
import { say } from './Activity';

import { groups, middleGroups, upperGroups } from './lessons';

export function Menu({ section, children }: {section: keyof typeof sections; children?:ReactNode}) {
  const [due, suggest] = useState<Game>();
  useEffect(() => { suggest(review(section)); }, [section]);
  const rows: [string,Game[]][] = section === 'apprendre' ? groups : section === 'moyenne' ? middleGroups : section === 'grande' ? upperGroups :
    [['',games.filter(id => skills[id][0] === section)]];
  const school=section==='apprendre'||section==='moyenne'||section==='grande';
  return <main className="hub activity">
    <Link className="engins-link" to="/">‹ Accueil</Link>
    <h1>{sections[section]}</h1>
    {school && <nav className="school-level" aria-label="Classe">
      <Link to="/apprendre" activeProps={{'aria-current':'page'}} onClick={()=>say('Petite section')}>Petite section</Link>
      <Link to="/moyenne" activeProps={{'aria-current':'page'}} onClick={()=>say('Moyenne section')}>Moyenne section</Link>
      <Link to="/grande" activeProps={{'aria-current':'page'}} onClick={()=>say('Grande section')}>Grande section</Link>
      <Link to="/cp" onClick={()=>say('Cours préparatoire')}>CP</Link>
    </nav>}
    {school&&<div className="school-discover"><Link className="engins-link lab-entry" to="/laboratoire" onClick={()=>say('Mon laboratoire')}>
      <svg width="32" height="36" viewBox="0 0 42 46" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" fill="white" aria-hidden="true">
        <path d="M14 4H28V17L39 35Q42 43 33 43H9Q0 43 3 35L14 17Z"/>
        <path d="M9 26Q17 22 22 26T33 26L39 35Q42 43 33 43H9Q0 43 3 35Z" fill="#50deb2"/>
        <rect x="11" y="2" width="20" height="6" rx="3"/><circle cx="17" cy="33" r="2"/><circle cx="24" cy="19" r="1"/>
      </svg>Mon laboratoire →</Link><AtlasEntry/></div>}
    {children}
    {rows.map(([heading,ids])=><section className="lessons" key={heading}>
      {heading && <h2>{heading}</h2>}
      <nav aria-label={heading || 'Activités'} className="doors library">
        {ids.map(id => {
          const [,title] = skills[id];
          const preview=lessonArt(id);
          return <Link id={'lesson-'+id} key={id} to="/mission/$jeu" params={{jeu:id}} className="world" onClick={() => say(title)}>
            {preview}
            <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
            {due === id && <span className="review">À revoir</span>}
          </Link>;
        })}
      </nav>
    </section>)}
  </main>;
}
