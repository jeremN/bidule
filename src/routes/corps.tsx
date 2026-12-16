import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { BodyMap } from '../components/BodyMap';
import { Replay, useAtlasVoice } from '../components/Atlas';
import { say } from '../components/Activity';
import { anatomy, explanation, riddles, type Part } from '../components/anatomy';
import { skills } from '../components/progress';

export const Route=createFileRoute('/corps')({
  head:()=>({meta:[{title:'Bidule · Le corps humain'}]}),component:Body
});

function Body(){
  useAtlasVoice();
  const [part,select]=useState<Part>(anatomy[3]);
  const [deck,setDeck]=useState<Part[]>([]);
  const [hint,setHint]=useState(false);
  const [found,setFound]=useState(false);
  const target=deck[0];
  const searching=target&&!found;
  const board=useRef<HTMLElement>(null);
  useEffect(()=>{
    if(!target||!board.current)return;
    const rect=board.current.getBoundingClientRect();
    if(rect.top<0||rect.bottom>window.innerHeight)board.current.scrollIntoView({block:'start'});
  },[target]);
  const question=target?target.question+(hint?' '+target.hint:''):'';
  const spoken=searching?question:(found?'Bravo ! ':'')+explanation(part);
  function show(next:Part){
    setDeck([]);setHint(false);setFound(false);select(next);say(explanation(next));
  }
  function ask(cards:Part[]){
    setDeck(cards);setFound(false);setHint(false);say(cards[0].question);
  }
  function choose(next:Part){
    if(!target)return show(next);
    if(found){say(spoken);return;}
    if(target.id!==next.id){
      setHint(true);say(target.question+' '+target.hint);return;
    }
    setFound(true);select(next);say('Bravo ! '+explanation(next));
  }
  return <main className="hub activity atlas body-atlas">
    <nav className="game-nav"><Link className="engins-link" to="/encyclopedie">‹ Encyclopédie</Link>
      <Link className="engins-link" to="/">Accueil</Link></nav>
    <h1>Le corps humain</h1>
    <section ref={board} className="atlas-spread" aria-label="Explore ton corps">
      <BodyMap active={searching?undefined:part.id} choose={choose}/>
      <div className="atlas-note">
        <div className="atlas-copy" aria-live="polite">
          <Replay text={spoken}/>
          {target&&<small>Devinette {anatomy.length-deck.length+1} sur {anatomy.length}</small>}
          {searching?<><h2>{target.question}</h2><p>{hint?target.hint:'Touche un dessin pour répondre.'}</p></>:
            <><h2>{found?'Bravo ! ':''}{part.name}</h2>
              <p>{part.role}</p><p className="atlas-try">{part.tryIt}</p></>}
        </div>
        <div className="atlas-actions">
          {target?<>{found?<button className="engins-link" onClick={()=>deck.length===1?show(part):ask(deck.slice(1))}>
            {deck.length===1?'Terminé ✓':'Suite →'}</button>:
            <button className="engins-link" onClick={()=>{setHint(true);say(target.hint);}}>Indice</button>}
            {(!found||deck.length>1)&&<button className="plain" onClick={()=>show(part)}>Explorer</button>}</>:
            <button className="engins-link" onClick={()=>ask(riddles())}>Jouer aux devinettes →</button>}
        </div>
        {!target&&<details key={part.id}>
          <summary>En savoir plus</summary>
          <p>{part.more}</p>
          <small>Repère pour les adultes · OpenStax, <i lang="en">Anatomy and Physiology 2e</i>, § {part.chapter}. Dessin simplifié, proportions adaptées.</small>
        </details>}
      </div>
    </section>
    {!target&&<nav className="atlas-related" aria-label="Continuer la découverte">
      <Link className="engins-link" to="/mission/$jeu" params={{jeu:part.game}}>{skills[part.game][1]} →</Link>
      <Link className="engins-link" to="/hopital">Doudou à l’hôpital →</Link>
    </nav>}
  </main>;
}
