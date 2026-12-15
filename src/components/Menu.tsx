import { lessonArt } from './LessonArt';
import { Link } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { games, skills, sections, review, type Game } from './progress';
import { say } from './Activity';

import { groups, middleGroups } from './lessons';

export function Menu({ section }: {section: keyof typeof sections}) {
  const [due, suggest] = useState<Game>();
  useEffect(() => { suggest(review(section)); }, [section]);
  const rows: [string,Game[]][] = section === 'apprendre' ? groups : section === 'moyenne' ? middleGroups :
    [['',games.filter(id => skills[id][0] === section)]];
  return <main className="hub activity">
    <Link className="engins-link" to="/">‹ Accueil</Link>
    <h1>{sections[section]}</h1>
    {(section==='apprendre'||section==='moyenne') && <nav className="school-level" aria-label="Section de maternelle">
      <Link to="/apprendre" activeProps={{'aria-current':'page'}} onClick={()=>say('Petite section')}>Petite section</Link>
      <Link to="/moyenne" activeProps={{'aria-current':'page'}} onClick={()=>say('Moyenne section')}>Moyenne section</Link>
    </nav>}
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
