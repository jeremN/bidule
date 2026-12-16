import {subjects,discoveryStep} from '../components/ce1Discovery';
import {DiscoverCover} from '../components/CEFieldArt';
import {mathsProgress,topics} from '../components/ce1Maths';
import {MathsCover} from '../components/AbacusArt';
import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {SchoolNav} from '../components/SchoolNav';
import {say} from '../components/Activity';
import {read} from '../components/progress';
import {QuestionArt} from '../components/QuestionArt';
import {phases,storyStep,tales} from '../components/ce1French';

export const Route=createFileRoute('/ce1')({
  head:()=>({meta:[{title:'Bidule · Cours élémentaire 1'}]}),
  component:Primary
});

function Primary(){
  const [world,setWorld]=useState<number[]>([]);
  useEffect(()=>setWorld(subjects.map((_,i)=>discoveryStep(read('ce1.world.'+i)))),[]);
  const [maths,setMaths]=useState<number[]>([]);
  useEffect(()=>setMaths(topics.map((_,i)=>mathsProgress(read('ce1.math.'+i)))),[]);
  const [steps,show]=useState<number[]>([]);
  useEffect(()=>show(tales.map((_,i)=>storyStep(read('ce1.fr.'+i)))),[]);
  return <main className="hub activity atlas primary">
    <nav className="game-nav"><Link className="engins-link" to="/">‹ Accueil</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Mon CE1</h1>
    <SchoolNav/>
    <nav className="subject-tabs" aria-label="Matières"><a href="#francais">Français</a><a href="#maths">Maths</a><a href="#monde">Monde et anglais</a></nav>
    <h2 id="francais">Français</h2>
    <p>Lis une aventure du piaf et invente la suite.</p>
    <nav className="atlas-books" aria-label="Français">
      {tales.map(({title,art},i)=><Link className="world" key={title} to="/ce1-francais" search={{recit:i+1}}
        onClick={()=>say(title)}>
        <QuestionArt id={art}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{i+1} · {steps[i]===5?'Terminé · Rejouer':phases[steps[i]||0]}</p>
      </Link>)}
    </nav>
    <h2 id="maths">Mathématiques</h2>
    <p>Du boulier aux premières fractions.</p>
    <nav className="atlas-books" aria-label="Mathématiques">
      {topics.map((title,i)=><Link className="world" key={title} to="/ce1-maths" search={{atelier:i+1}} onClick={()=>say(title)}>
        <MathsCover track={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{maths[i]===6?'Terminé · Rejouer':'Exercice '+((maths[i]||0)+1)+' sur 6'}</p>
      </Link>)}
    </nav>
    <h2 id="monde">Découverte du monde et anglais</h2>
    <p>Observe les changements, parle anglais et crée à deux.</p>
    <nav className="atlas-books" aria-label="Découverte du monde et anglais">
      {subjects.map((title,i)=><Link className="world" key={title} to="/ce1-decouverte" search={{theme:i+1}} onClick={()=>say(title,i===3?'en-GB':'fr-FR')}>
        <DiscoverCover topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{world[i]===4?'Terminé · Rejouer':'Étape '+((world[i]||0)+1)+' sur 4'}</p>
      </Link>)}
    </nav>
  </main>;
}
