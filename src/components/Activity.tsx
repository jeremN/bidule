import { Pilot } from './Pilot';
import { Link, useMatch } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';

import { skills, read, type Game } from './progress';

export function say(text: string, lang = 'fr-FR') {
  if (!window.speechSynthesis || read('voice') === 'off') return;
  const line = new SpeechSynthesisUtterance(text);
  line.lang = lang;
  line.rate = .88;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(line);
}

// A quick tap after a drag can lose the compatibility click on touch screens.
export function ContinueButton({next,replay=false}:{next:()=>void;replay?:boolean}) {
  return <button className="engins-link" onClick={next} onPointerUp={e=>{
    if (e.pointerType==='touch' && e.isPrimary &&
        document.elementFromPoint(e.clientX,e.clientY)===e.currentTarget) next();
  }}>{replay && <svg className="bravo-bird" aria-hidden="true" viewBox="0 0 100 80" width="46"><Pilot x={52} y={74} angle={-5} gesture="cheer"/></svg>}{replay?'Bravo ! Rejouer ↻':'Bravo ! Suite →'}</button>;
}

export function Activity({ game, prompt, spoken=prompt, lang, children, won, praise='Bravo !', praiseLang='fr-FR', restart }: {
  game: Game; prompt: string; spoken?: string; lang?: string; children: ReactNode; won: boolean; praise?: string; praiseLang?: string; restart: () => void
}) {
  const lab=useMatch({from:'/experience/$id',shouldThrow:false});
  const [voice, setVoice] = useState(false);
  useEffect(() => {
    setVoice(!!window.speechSynthesis && read('voice') !== 'off');
    if (won) say(praise,praiseLang);
    else say(spoken, lang);
    return () => window.speechSynthesis?.cancel();
  }, [spoken, lang, won, praise, praiseLang]);
  return <main className="hub activity">
    <nav className="game-nav">
      {lab?<Link to="/laboratoire" hash={'lesson-'+game} className="engins-link">‹ Laboratoire</Link>:<Link to={`/${skills[game][0]}`} hash={'lesson-'+game} className="engins-link">‹ Activités</Link>}
      <Link to="/" className="engins-link">Accueil</Link>
    </nav>
    <h1>{skills[game][1]}</h1>
    <div className="instruction" aria-live="polite">
      {won ? <ContinueButton next={restart} replay/> :
        !voice ? <span lang={lang}>{prompt}</span> : <button lang={lang} onClick={() => say(spoken, lang)}>{prompt}
          <svg aria-hidden="true" viewBox="0 0 24 24" width="26" fill="currentColor">
            <path d="M2 9h4l6-5v16l-6-5H2z"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
          </svg>
        </button>}
    </div>
    {children}
  </main>;
}
