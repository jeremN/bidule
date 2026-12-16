import {discoveryStep} from '../components/ce1Discovery';
import {subjects as ce2Subjects} from '../components/ce2Discovery';
import {CoastCover} from '../components/CE2Coast';
import {mathsProgress} from '../components/ce1Maths';
import {topics as ce2Topics} from '../components/ce2Maths';
import {WorkshopArt} from '../components/CE2MathArt';
import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {SchoolNav} from '../components/SchoolNav';
import {say} from '../components/Activity';
import {read} from '../components/progress';
import {QuestionArt} from '../components/QuestionArt';
import {stages as phases,stories as tales} from '../components/ce2French';
import {storyStep} from '../components/ce1French';

export const Route=createFileRoute('/ce2')({
  head:()=>({meta:[{title:'Bidule · Cours élémentaire 2'}]}),
  component:Primary
});

function Primary(){
  const [world,setWorld]=useState<number[]>([]);
  useEffect(()=>setWorld(ce2Subjects.map((_,i)=>discoveryStep(read('ce2.world.'+i)))),[]);
  const [maths,setMaths]=useState<number[]>([]);
  useEffect(()=>setMaths(ce2Topics.map((_,i)=>mathsProgress(read('ce2.math.'+i)))),[]);
  const [steps,show]=useState<number[]>([]);
  useEffect(()=>show(tales.map((_,i)=>storyStep(read('ce2.fr.'+i)))),[]);
  return <main className="hub activity atlas primary">
    <nav className="game-nav"><Link className="engins-link" to="/">‹ Accueil</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Mon CE2</h1>
    <SchoolNav/>
    <nav className="subject-tabs" aria-label="Matières"><a href="#francais">Français</a><a href="#maths">Maths</a><a href="#monde">Monde et anglais</a></nav>
    <h2 id="francais">Français</h2>
    <p>Cherche les indices, transforme une phrase puis écris et relis ton texte.</p>
    <nav className="atlas-books" aria-label="Français">
      {tales.map(({title,art},i)=><Link className="world" key={title} to="/ce2-francais" search={{recit:i+1}}
        onClick={()=>say(title)}>
        <QuestionArt id={art}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{i+1} · {steps[i]===5?'Terminé · Rejouer':phases[steps[i]||0]}</p>
      </Link>)}
    </nav>
    <h2 id="maths">Mathématiques</h2>
    <p>Compte jusqu’à 10 000, résous des problèmes, mesure et construis.</p>
    <nav className="atlas-books" aria-label="Mathématiques">
      {ce2Topics.map((title,i)=><Link className="world" key={title} to="/ce2-maths" search={{atelier:i+1}} onClick={()=>say(title)}>
        <WorkshopArt topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{maths[i]===6?'Terminé · Rejouer':'Exercice '+((maths[i]||0)+1)+' sur 6'}</p>
      </Link>)}
    </nav>
    <h2 id="monde">Découverte du monde et anglais</h2>
    <p>Explore la baie et prépare une émission en équipe.</p>
    <nav className="atlas-books" aria-label="Découverte du monde et anglais">
      {ce2Subjects.map((title,i)=><Link className="world" key={title} to="/ce2-decouverte" search={{theme:i+1}} onClick={()=>say(title,i===3?'en-GB':'fr-FR')}>
        <CoastCover topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{world[i]===4?'Terminé · Rejouer':'Étape '+((world[i]||0)+1)+' sur 4'}</p>
      </Link>)}
    </nav>
  </main>;
}
