import {subjects as scienceTopics} from '../components/cm1Science';
import {FieldLabArt} from '../components/FieldLabArt';
import {discoveryStep} from '../components/ce1Discovery';
import {subjects as culture} from '../components/cm1Culture';
import {CultureArt} from '../components/CultureArt';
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
  const [sciences,setSciences]=useState<number[]>([]);
  useEffect(()=>setSciences(scienceTopics.map((_,i)=>discoveryStep(read('cm1.sciences.'+i)))),[]);
  const [progress,setProgress]=useState<number[]>([]);
  useEffect(()=>setProgress(culture.map((_,i)=>discoveryStep(read('cm1.culture.'+i)))),[]);
  const [maths,setMaths]=useState<number[]>([]);
  useEffect(()=>setMaths(topics.map((_,i)=>mathsProgress(read('cm1.math.'+i)))),[]);
  const [steps,show]=useState<number[]>([]);
  useEffect(()=>show(tales.map((_,i)=>storyStep(read('cm1.fr.'+i)))),[]);
  return <main className="hub activity atlas primary">
    <nav className="game-nav"><Link className="engins-link" to="/">‹ Accueil</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Mon CM1</h1>
    <SchoolNav/>
    <nav className="subject-tabs" aria-label="Matières"><a href="#francais">Français</a><a href="#maths">Maths</a><a href="#culture">Histoire, géo et arts</a><a href="#sciences">Sciences, débat et anglais</a></nav>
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
    <h2 id="culture">Histoire, géographie et arts</h2>
    <p>Observe les documents et prépare ton petit musée.</p>
    <nav className="atlas-books" aria-label="Histoire, géographie et arts">
      {culture.map((title,i)=><Link className="world" key={title} to="/cm1-culture" search={{theme:i+1}} onClick={()=>say(title)}>
        <CultureArt topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{progress[i]===4?'Terminé · Rejouer':'Étape '+((progress[i]||0)+1)+' sur 4'}</p>
      </Link>)}
    </nav>
    <h2 id="sciences">Sciences, citoyenneté et anglais</h2>
    <p>Explore le pré, participe au conseil de classe et joue en anglais.</p>
    <nav className="atlas-books" aria-label="Sciences, citoyenneté et anglais">
      {scienceTopics.map((title,i)=><Link className="world" key={title} to="/cm1-sciences" search={{theme:i+1}} onClick={()=>say(title,i===3?'en-GB':'fr-FR')}>
        <FieldLabArt topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{sciences[i]===4?'Terminé · Rejouer':'Étape '+((sciences[i]||0)+1)+' sur 4'}</p>
      </Link>)}
    </nav>
  </main>;
}
