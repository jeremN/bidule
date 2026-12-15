import { lessonArt } from './LessonArt';
import { Bird, Domino, Star } from './LogicArt';
import { Link } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { games, skills, sections, review, type Game } from './progress';
import { WorldArt, worlds } from './WorldArt';
import { say } from './Activity';
import { Face, Sense } from './Discovery';
import { ObjectCard, Moment } from './Everyday';
import { Season } from './Seasons';
import { Child } from './Body';
import { Animal } from './Animal';

import { EnglishArt } from './EnglishArt';
import { isTheme } from './english';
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
          const [,title,,scene] = skills[id];
          const preview=lessonArt(id);
          return <Link id={'lesson-'+id} key={id} to="/mission/$jeu" params={{jeu:id}} className="world" onClick={() => say(title)}>
            {preview ?? (id==='maze'?<span className="art pets"><Bird/><Star/></span>:
              id==='dominoes'?<span className="art pets senses"><Domino tile={[1,3]}/><Domino tile={[3,5]}/></span>:
              id==='sudoku'?<span className="art pets"><Animal kind="cochon"/><Animal kind="canard"/></span>:
              isTheme(id) ? <span className="art pets"><EnglishArt game={id} index={0}/><EnglishArt game={id} index={id==='actionWords'?5:1}/></span> :
              id==='rhymes' ? <span className="art pets"><Animal kind="mouton"/><Animal kind="canard"/></span> :
              id==='seasons' ? <span className="art pets"><Season index={0}/><Season index={2}/></span> :
              id==='body' ? <span className="art pets body-art"><Child/></span> :
              id==='objects' || id==='homeWords' ? <span className="art pets senses"><ObjectCard index={2}/><ObjectCard index={5}/></span> :
              id==='moments' ? <span className="art pets"><Moment index={0}/><Moment index={2}/></span> :
              id==='friends' ? <span className="art pets"><Face mood={3}/><Face mood={0}/></span> :
              id==='emotions' ? <span className="art pets"><Face mood={0}/><Face mood={1}/></span> :
              id==='senses' ? <span className="art pets senses"><Sense index={0}/><Sense index={1}/></span> :
              id==='animals' || id==='farmWords' ? <span className="art pets"><Animal kind="chat"/><Animal kind="chien"/></span> :
              <WorldArt world={worlds.find(w => w.to === '/' + scene)!}/>)}
            <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
            {due === id && <span className="review">À revoir</span>}
          </Link>;
        })}
      </nav>
    </section>)}
  </main>;
}
