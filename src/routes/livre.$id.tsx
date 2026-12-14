import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { bookmark, stories, type Story } from '../components/stories';
import { WorldArt, worlds } from '../components/WorldArt';
import { read, save } from '../components/progress';

export const Route = createFileRoute('/livre/$id')({component: Book});

function Book() {
  const {id} = Route.useParams();
  const story = stories.find(s=>s.id === id);
  return story ? <Reader key={story.id} story={story}/> : <Link to="/lire">Mes histoires</Link>;
}

function Reader({story}:{story: Story}) {
  const [mark,setMark] = useState<ReturnType<typeof bookmark>>();
  const [active,highlight] = useState(-1);
  const [canSpeak,enable] = useState(false);
  const generation = useRef(0);
  const page = mark?.page ?? 0;
  const branch = mark?.branch ?? 0;
  const path = story.paths[branch];
  const [scene,first,second] = [story.start,story.fork,path[1],path[2],path[3]][page];
  const world = worlds.find(w=>w.to === scene)!;
  const last = page === 4;
  function stop() {
    generation.current++;
    window.speechSynthesis?.cancel();
    highlight(-1);
  }
  function narrate() {
    stop();
    if (!window.speechSynthesis || read('voice') === 'off') return;
    const run = generation.current;
    const sentences = [first,second];
    function speak(i:number) {
      if (run !== generation.current) return;
      if (i === sentences.length) { highlight(-1); return; }
      const line = new SpeechSynthesisUtterance(sentences[i]);
      line.lang = 'fr-FR';
      line.rate = .87;
      line.onstart = () => {if (run === generation.current) highlight(i);};
      line.onend = () => speak(i+1);
      line.onerror = () => {if (run === generation.current) highlight(-1);};
      window.speechSynthesis.speak(line);
    }
    speak(0);
  }
  useEffect(()=>{
    enable(!!window.speechSynthesis && read('voice') !== 'off');
    setMark(bookmark(story));
  },[story]);
  useEffect(()=>{
    if (mark) narrate();
    return () => {generation.current++;window.speechSynthesis?.cancel();};
  },[mark]);
  function turn(next:number,choice=branch) {
    stop();
    if (next === 4) save('story.'+story.id, '1');
    save('page.'+story.id, next === 4 ? '0:0' : next+':'+choice);
    setMark({page:next,branch:choice});
  }
  return <main className="hub reader">
    <nav className="game-nav"><Link className="engins-link" to="/lire">‹ Histoires</Link>
      <button className="engins-link" onClick={()=>turn(0,0)}>↻ Début</button></nav>
    <h1>{story.title}</h1>
    {mark && <>
      <article className="story-page world">
        <WorldArt key={scene} world={world} eager/>
        <div className="story-copy" aria-live="polite">
          <span className={active === 0 ? 'spoken' : ''}>{first}</span>{' '}
          <span className={active === 1 ? 'spoken' : ''}>{second}</span>
        </div>
      </article>
      <div className="story-bar">
        <button disabled={!page} aria-label="Page précédente" onClick={()=>turn(page-1)}>←</button>
        <span>{page+1} / 5</span>
        {canSpeak && <button className="listen" onClick={active < 0 ? narrate : stop}>{active < 0 ? '▶ Écouter' : '■ Arrêter'}</button>}
        {page !== 1 && !last && <button className="forward" aria-label="Page suivante" onClick={()=>turn(page+1)}>→</button>}
      </div>
      {page === 1 && <div className="fork">{story.paths.map(([label,entry],i)=>
        <button key={i} className="world" onClick={()=>turn(2,i)}>
          <WorldArt world={worlds.find(w=>w.to===entry[0])!} eager/>
          <strong>{label}</strong>
        </button>)}</div>}
      {last && <div className="story-end">
        <button className="engins-link" onClick={()=>turn(1)}>L’autre chemin ↻</button>
        <Link className="engins-link" to={scene}>Explorer en 3D →</Link>
      </div>}
    </>}
  </main>;
}
