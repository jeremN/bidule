import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { AlbumArt } from '../components/AlbumArt';
import { wordParts } from '../components/albums';
import { bookmark, books, lengthOf, type Book as Story } from '../components/stories';
import { WorldArt, worlds } from '../components/WorldArt';
import { read, save } from '../components/progress';

export const Route = createFileRoute('/livre/$id')({component: Book});

function Book() {
  const {id} = Route.useParams();
  const story = books.find(s=>s.id === id);
  return story ? <Reader key={story.id} story={story}/> : <Link to="/lire">Mes histoires</Link>;
}

function Reader({story}:{story: Story}) {
  const [mark,setMark] = useState<ReturnType<typeof bookmark>>();
  const [active,highlight] = useState(-1);
  const [canSpeak,enable] = useState(false);
  const generation = useRef(0);
  const page = mark?.page ?? 0;
  const branch = mark?.branch ?? 0;
  const path = 'paths' in story ? story.paths[branch] : null;
  const reading='kind' in story && story.kind==='lecture';
  const [word,setWord]=useState('');
  const [scene,first,second] = 'pages' in story ? [story.world,...story.pages[page]] as const
    : [story.start,story.fork,path![1],path![2],path![3]][page];
  const world = worlds.find(w=>w.to === scene)!;
  const total=lengthOf(story);
  const last = page === total-1;
  function stop() {
    generation.current++;
    window.speechSynthesis?.cancel();
    setWord('');
    highlight(-1);
  }
  function narrate(single?:string,key='') {
    stop();
    if (!window.speechSynthesis || read('voice') === 'off') return;
    const run = generation.current;
    const sentences = single?[single]:[first,second];
    function speak(i:number) {
      if (run !== generation.current) return;
      if (i === sentences.length) { setWord(''); highlight(-1); return; }
      const line = new SpeechSynthesisUtterance(sentences[i]);
      line.lang = 'fr-FR';
      line.rate = reading ? .76 : .87;
      line.onstart = () => {if (run === generation.current) {if(single)setWord(key);else highlight(i);}};
      line.onend = () => speak(i+1);
      line.onerror = () => {if (run === generation.current) stop();};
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
    if (next === total-1) save('story.'+story.id, '1');
    save('page.'+story.id, next === total-1 ? '0:0' : next+':'+choice);
    setMark({page:next,branch:choice});
  }
  return <main className="hub reader">
    <nav className="game-nav"><Link className="engins-link" to="/lire">‹ Histoires</Link>
      <button className="engins-link" onClick={()=>turn(0,0)}>↻ Début</button></nav>
    <h1>{story.title}</h1>
    {mark && <>
      <article className="story-page world">
         {'pages' in story?<AlbumArt key={page} book={story} page={page}/>:<WorldArt key={scene} world={world} eager/>}
        <div className={'story-copy'+(reading?' short-lines':'')} aria-live="polite">
          {[first,second].map((line,i)=><span key={i} className={active===i?'spoken':''}>
            {reading && canSpeak ? wordParts(line).map(({text,word:isWord},j)=>{
              const key=i+'-'+j;
              return isWord?<button key={key} className={word===key?'spoken':''} onClick={()=>narrate(text,key)}>{text}</button>:text;
            }) : line}{' '}
          </span>)}
        </div>
      </article>
      <div className="story-bar">
        <button disabled={!page} aria-label="Page précédente" onClick={()=>turn(page-1)}>←</button>
        <span>{page+1} / {total}</span>
        {canSpeak && <button className="listen" onClick={active < 0 && !word ? ()=>narrate() : stop}>{active < 0 && !word ? '▶ Écouter' : '■ Arrêter'}</button>}
        {(!path || page !== 1) && !last && <button className="forward" aria-label="Page suivante" onClick={()=>turn(page+1)}>→</button>}
      </div>
      {reading && canSpeak && <p className="word-tip">Touche un mot pour l’écouter.</p>}
      {'paths' in story && page === 1 && <div className="fork">{story.paths.map(([label,entry],i)=>
        <button key={i} className="world" onClick={()=>turn(2,i)}>
          <WorldArt world={worlds.find(w=>w.to===entry[0])!} eager/>
          <strong>{label}</strong>
        </button>)}</div>}
      {last && <div className="story-end">
        {path&&<button className="engins-link" onClick={()=>turn(1)}>L’autre chemin ↻</button>}
        <Link className="engins-link" to={scene}>Explorer en 3D →</Link>
      </div>}
    </>}
  </main>;
}
