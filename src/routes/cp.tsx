import { createFileRoute,Link } from '@tanstack/react-router';
import { useState,useEffect } from 'react';
import { say } from '../components/Activity';
import { read } from '../components/progress';
import { WordArt } from '../components/UpperArt';
import { frenchStep,readings,stages,units } from '../components/cpFrench';

export const Route=createFileRoute('/cp')({
  head:()=>({meta:[{title:'Bidule · Cours préparatoire'}]}),
  component:Primary
});

function Primary(){
  const [steps,show]=useState<number[]>([]);
  useEffect(()=>show(readings.map((_,i)=>frenchStep(read('cp.fr.'+i)))),[]);
  return <main className="hub activity atlas primary">
    <nav className="game-nav"><Link className="engins-link" to="/apprendre">‹ Maternelle</Link>
      <Link to="/" className="engins-link">Accueil</Link></nav>
    <h1>Mon CP</h1>
    <h2>Français</h2>
    <p>Des syllabes à la phrase, en cinq étapes.</p>
    <nav className="atlas-books" aria-label="Français">
      {readings.map(({word},i)=><Link className="world" key={word} to="/cp-francais" search={{lecon:i+1}}
        onClick={()=>say('Leçon '+(i+1)+'. '+word)}>
        <WordArt word={word}/>
        <div className="world-title"><h2>{units(word).join(' · ')}</h2><b aria-hidden="true"/></div>
        <p>{i+1} · {steps[i]===5?'Terminé · Rejouer':stages[steps[i]||0]}</p>
      </Link>)}
    </nav>
    <div className="story-end"><Link className="engins-link" to="/lire">Je lis</Link>
      <Link className="engins-link" to="/carnet">Mon carnet</Link></div>
  </main>;
}
