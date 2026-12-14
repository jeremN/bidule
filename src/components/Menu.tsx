import { Link } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { games, skills, sections, review, type Game } from './progress';
import { WorldArt, worlds } from './WorldArt';
import { say } from './Activity';

export function Menu({ section }: {section: keyof typeof sections}) {
  const [due, suggest] = useState<Game>();
  useEffect(() => { suggest(review(section)); }, [section]);
  return <main className="hub activity">
    <Link className="engins-link" to="/">‹ Accueil</Link>
    <h1>{sections[section]}</h1>
    <nav aria-label="Activités" className="doors library">
      {games.filter(id => skills[id][0] === section).map(id => {
        const [,title,,scene] = skills[id];
        return <Link key={id} to="/mission/$jeu" params={{jeu:id}} className="world" onClick={() => say(title)}>
          <WorldArt world={worlds.find(w => w.to === '/' + scene)!} eager/>
          <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
          {due === id && <span className="review">À revoir</span>}
        </Link>;
      })}
    </nav>
  </main>;
}
