import { QuestionArt } from '../components/QuestionArt';
import { SkyCover } from '../components/SkyArt';
import { Reconstruction } from '../components/FossilArt';
import { fossils } from '../components/fossils';
import { AnimalPortrait } from '../components/AnimalPortrait';
import { createFileRoute, Link } from '@tanstack/react-router';
import { say } from '../components/Activity';
import { Figure } from '../components/BodyMap';
import { Pilot } from '../components/Pilot';
import { Organ } from '../components/Organ';

export const Route=createFileRoute('/encyclopedie')({
  head:()=>({meta:[{title:'Bidule · Mon encyclopédie'}]}),
  component:Encyclopedia
});

function Encyclopedia(){
  return <main className="hub activity atlas">
    <nav className="game-nav"><Link className="engins-link" to="/apprendre">‹ J’apprends</Link>
      <Link className="engins-link" to="/">Accueil</Link></nav>
    <h1>Mon encyclopédie</h1>
    <nav className="atlas-books" aria-label="Thèmes">
      <Link className="world" to="/corps" onClick={()=>say('Le corps humain. Touche un dessin pour découvrir son rôle.')}>
        <div className="atlas-cover" aria-hidden="true">
          <Figure/>
          <svg viewBox="0 0 320 205">
            <Pilot x={251} y={179} size={1.18} flip gesture="point"/>
            <g transform="translate(52 79) rotate(-12)">
              <circle r="39" stroke="#282443" strokeWidth="3" fill="white"/>
              <svg x="-35" y="-32" width="70" height="62" viewBox="0 0 160 140"><Organ kind={0}/></svg>
            </g>
          </svg>
        </div>
        <div className="world-title"><h2>Le corps humain</h2><b aria-hidden="true"/></div>
        <p>Pourquoi mon cœur bat-il ?</p>
      </Link>
      <Link className="world" to="/animaux" onClick={()=>say('Les animaux. Choisis un animal.')}>
        <div className="atlas-cover fauna-cover"><AnimalPortrait id="fox"/></div>
        <div className="world-title"><h2>Les animaux</h2><b aria-hidden="true"/></div>
        <p>Que mangent le renard et le lapin ?</p>
      </Link>
      <Link className="world" to="/fossiles" onClick={()=>say('Les fossiles. Frotte la terre pour découvrir un indice.')}>
        <div className="atlas-cover fauna-cover"><Reconstruction item={fossils[0]}/></div>
        <div className="world-title"><h2>Les fossiles</h2><b aria-hidden="true"/></div>
        <p>À qui appartient cette dent ?</p>
      </Link>
      <Link className="world" to="/ciel" onClick={()=>say('Le ciel et l’espace. Choisis un dessin.')}>
        <div className="atlas-cover"><SkyCover/></div>
        <div className="world-title"><h2>Le ciel et l’espace</h2><b aria-hidden="true"/></div>
        <p>Qui tourne autour de la Terre ?</p>
      </Link>
      <Link className="world" to="/questions" onClick={()=>say('Les grandes questions. Choisis un dessin.')}>
        <div className="atlas-cover fauna-cover"><QuestionArt id="rainbow"/></div>
        <div className="world-title"><h2>Les grandes questions</h2><b aria-hidden="true"/></div>
        <p>Pourquoi il pleut ? Le vent, c’est quoi ?</p>
      </Link>
    </nav>
  </main>;
}
