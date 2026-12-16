import { family } from './family';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { lessonArt } from './LessonArt';
import { WorldArt, worlds } from './WorldArt';
import { say } from './Activity';
import { favourites, interests, save, skills, type Game, type choicesForToday } from './progress';

function GameCard({id}:{id:Game}){
  return <Link className="world" to="/mission/$jeu" params={{jeu:id}} onClick={()=>say(skills[id][1])}>
    {lessonArt(id)}<span className="pick-title">{skills[id][1]}</span>
  </Link>;
}
const grades={apprendre:'Petite section',moyenne:'Moyenne section',grande:'Grande section'};

export function ReviewShelf({today,refresh}:{today:ReturnType<typeof choicesForToday>;refresh:()=>void}){
  const [likes,setLikes]=useState(favourites);
  const [failed,warn]=useState(false);
  function toggle(i:number){
    const remove=likes.includes(i);
    const next=remove?likes.filter(n=>n!==i):[...likes,i];
    if(!save('interests',next.join(','))){warn(true);return;}
    warn(false);
    setLikes(next);
    refresh();
    say((remove?'Je retire le thème ':'Je choisis le thème ')+interests[i].name+'.');
  }
  return <>
    {today.revisit.length>0&&<section className="again-list">
      <h2>On réessaie ?</h2>
      <div className="library notebook-picks">
        {today.revisit.map(g=><GameCard key={g.id} id={g.id}/>)}
      </div>
    </section>}
    <section className="my-interests">
      <h2>Ce que j’aime</h2>
      <p>Touche les images de tes thèmes préférés.</p>
      <div className="interest-grid">
        {interests.map(({name,cover},i)=><button type="button" className="world" key={cover}
          aria-pressed={likes.includes(i)} onClick={()=>toggle(i)}>
          <WorldArt world={worlds.find(w=>w.to===cover)!}/>
          <svg width="30" height="28" viewBox="0 0 32 30" aria-hidden="true">
            <path d="M16 27C8 21 2 15 2 9C2 1 12 0 16 7C20 0 30 1 30 9C30 15 24 21 16 27Z"
              stroke="#282443" strokeWidth="2.6" strokeLinejoin="round"/>
          </svg>
          <span className="pick-title">{name}</span>
        </button>)}
      </div>
      {failed&&<p role="alert">Tes choix n’ont pas pu être enregistrés.</p>}
      {today.suggestion&&<div className="discovery-pick library" aria-live="polite">
        <h3>À découvrir <small>{grades[today.grade]}</small></h3>
        <GameCard id={today.suggestion}/>
      </div>}
      <Link className="engins-link family-choice" to="/famille" onClick={()=>say(family[today.theme].title)}>
        En famille · {family[today.theme].title} →
      </Link>
    </section>
  </>;
}
