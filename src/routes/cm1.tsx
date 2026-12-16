import {topics} from '../components/cm1Maths';
import {mathsProgress} from '../components/ce1Maths';
import {CMGeometry} from '../components/CMGeometry';
import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {SchoolNav} from '../components/SchoolNav';
import {say} from '../components/Activity';
import {read} from '../components/progress';
import {ReadingArt} from '../components/CMReadingArt';
import {stages as phases,stories as tales} from '../components/cm1French';
import {storyStep} from '../components/ce1French';

export const Route=createFileRoute('/cm1')({
  head:()=>({meta:[{title:'Bidule · Cours moyen 1'}]}),
  component:Primary
});

function Primary(){
  const [maths,setMaths]=useState<number[]>([]);
  useEffect(()=>setMaths(topics.map((_,i)=>mathsProgress(read('cm1.math.'+i)))),[]);
  const [steps,show]=useState<number[]>([]);
  useEffect(()=>show(tales.map((_,i)=>storyStep(read('cm1.fr.'+i)))),[]);
  return <main className="hub activity atlas primary">
    <nav className="game-nav"><Link className="engins-link" to="/">‹ Accueil</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Mon CM1</h1>
    <SchoolNav/>
    <nav className="subject-tabs" aria-label="Matières"><a href="#francais">Français</a><a href="#maths">Maths</a></nav>
    <h2 id="francais">Français</h2>
    <p>Lis entre les lignes et raconte la scène avec les mots du personnage.</p>
    <nav className="atlas-books" aria-label="Français">
      {tales.map(({title,art},i)=><Link className="world" key={title} to="/cm1-francais" search={{recit:i+1}}
        onClick={()=>say(title)}>
        <ReadingArt id={art}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{i+1} · {steps[i]===5?'Terminé · Rejouer':phases[steps[i]||0]}</p>
      </Link>)}
    </nav>
    <h2 id="maths">Mathématiques</h2>
    <p>Relie les fractions aux décimaux, calcule et construis.</p>
    <nav className="atlas-books" aria-label="Mathématiques">
      {topics.map((title,i)=><Link className="world" key={title} to="/cm1-maths" search={{atelier:i+1}} onClick={()=>say(title)}>
        <CMGeometry topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{maths[i]===6?'Terminé · Rejouer':'Exercice '+((maths[i]||0)+1)+' sur 6'}</p>
      </Link>)}
    </nav>
  </main>;
}
