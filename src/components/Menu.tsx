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

const groups: [string,Game[]][] = [
  ['J’écoute et je parle',['animals','actions','transport','words','syllables','rhymes','echo','episodes','letters']],
  ['Ma journée',['objects','moments']],
  ['Mon corps et mes émotions',['emotions','senses','body']],
  ['Je compte et je compare',['count','compare','basket','add','snack','height']],
  ['Formes et modèles',['shapes','colors','pattern','build','train','rows','socks','sort']],
  ['Je me repère et je trace',['position','trace','arches','loops','guided']],
  ['Je découvre la nature',['babies','living','sequence','water','bulletin','seasons']]
];

const middleGroups: [string,Game[]][] = [
  ['Je compte et je mesure',['wagon','measure','harvest','split','ordinal']],
  ['Je me repère',['days','nest','motif','mosaic']],
  ['J’écoute et je raconte',['orders','riddles','beats','initial','tell','melody','petCount']],
  ['Les lettres et les tracés',['cases','zigzag','capitals']],
  ['Mon corps et les autres',['friends','organs','crossing']],
  ['Je découvre le monde',['butterfly','magnet']]
];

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
          return <Link key={id} to="/mission/$jeu" params={{jeu:id}} className="world" onClick={() => say(title)}>
            {id==='rhymes' ? <span className="art pets"><Animal kind="mouton"/><Animal kind="canard"/></span> :
              id==='seasons' ? <span className="art pets"><Season index={0}/><Season index={2}/></span> :
              id==='body' ? <span className="art pets body-art"><Child/></span> :
              id==='objects' || id==='homeWords' ? <span className="art pets senses"><ObjectCard index={2}/><ObjectCard index={5}/></span> :
              id==='moments' ? <span className="art pets"><Moment index={0}/><Moment index={2}/></span> :
              id==='friends' ? <span className="art pets"><Face mood={3}/><Face mood={0}/></span> :
              id==='emotions' ? <span className="art pets"><Face mood={0}/><Face mood={1}/></span> :
              id==='senses' ? <span className="art pets senses"><Sense index={0}/><Sense index={1}/></span> :
              id==='animals' || id==='farmWords' ? <span className="art pets"><Animal kind="chat"/><Animal kind="chien"/></span> :
              <WorldArt world={worlds.find(w => w.to === '/' + scene)!}/>}
            <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
            {due === id && <span className="review">À revoir</span>}
          </Link>;
        })}
      </nav>
    </section>)}
  </main>;
}
