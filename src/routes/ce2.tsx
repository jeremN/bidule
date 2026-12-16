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
  const [steps,show]=useState<number[]>([]);
  useEffect(()=>show(tales.map((_,i)=>storyStep(read('ce2.fr.'+i)))),[]);
  return <main className="hub activity atlas primary">
    <nav className="game-nav"><Link className="engins-link" to="/">‹ Accueil</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Mon CE2</h1>
    <SchoolNav/>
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
  </main>;
}
