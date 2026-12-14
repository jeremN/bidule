import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { WorldArt, worlds } from '../components/WorldArt';
import { stories, bookmark } from '../components/stories';
import { say } from '../components/Activity';

export const Route = createFileRoute('/lire')({
  head: () => ({meta:[{title:'Bidule · Je lis'}]}),
  component: Library
});

function Library() {
  const [marks,setMarks] = useState<number[]>([]);
  useEffect(() => {setMarks(stories.map(s => bookmark(s).page));},[]);
  return <main className="hub activity shelf">
    <Link to="/" className="engins-link">‹ Accueil</Link>
    <h1>Je lis</h1>
    <p>Choisis une histoire et décide de la suite !</p>
    <nav className="doors library" aria-label="Histoires">
      {stories.map((story,i) => <Link className="world" key={story.id} to="/livre/$id" params={{id:story.id}} onClick={()=>say(story.title)}>
        <WorldArt world={worlds.find(w=>w.to === story.start[0])!} eager/>
        <div className="world-title"><h2>{story.title}</h2><b aria-hidden="true"/></div>
        {!!marks[i] && <span className="review">Reprendre · {marks[i]+1}/5</span>}
      </Link>)}
    </nav>
  </main>;
}
