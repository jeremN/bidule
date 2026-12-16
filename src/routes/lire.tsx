import { AtlasEntry } from '../components/Atlas';
import { MyTales } from '../components/MyTales';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { AlbumArt } from '../components/AlbumArt';
import { books, bookmark, lengthOf } from '../components/stories';
import { say } from '../components/Activity';

export const Route = createFileRoute('/lire')({
  head: () => ({meta:[{title:'Bidule · Je lis'}]}),
  component: Library
});

const shelves=[['aventure','Je choisis la suite'],['lecture','Mes premières lectures'],['documentaire','Mes documentaires']];
function Library() {
  const [marks,setMarks] = useState<Record<string,number>>({});
  useEffect(() => {setMarks(Object.fromEntries(books.map(s => [s.id,bookmark(s).page])));},[]);
  return <main className="hub activity shelf">
    <Link to="/" className="engins-link">‹ Accueil</Link>
    <h1>Je lis</h1>
    <div><Link className="engins-link invent-link" to="/inventer">✎ J’invente une histoire</Link></div>
    <AtlasEntry/>
    <MyTales/>
    {shelves.map(([kind,title])=><section key={kind}>
      <h2>{title}</h2>
      <nav className="doors library" aria-label={title}>
        {books.filter(s=>('kind' in s?s.kind:'aventure')===kind).map(story =>
          <Link className="world" key={story.id} to="/livre/$id" params={{id:story.id}} onClick={()=>say(story.title)}>
            <AlbumArt book={story} eager={kind==='aventure'}/>
            <div className="world-title"><h3>{story.title}</h3><b aria-hidden="true"/></div>
            {!!marks[story.id] && <span className="review">Reprendre · {marks[story.id]+1}/{lengthOf(story)}</span>}
          </Link>)}
      </nav>
    </section>)}
  </main>;
}
