import {mathStep,tracks} from '../components/cpMaths';
import {OrchardArt} from '../components/OrchardArt';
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
  const [math,setMath]=useState<number[]>([]);
  useEffect(()=>setMath(tracks.map((_,i)=>mathStep(read('cp.math.'+i)))),[]);
  const [steps,show]=useState<number[]>([]);
  useEffect(()=>show(readings.map((_,i)=>frenchStep(read('cp.fr.'+i)))),[]);
  return <main className="hub activity atlas primary">
    <nav className="game-nav"><Link className="engins-link" to="/apprendre">‹ Maternelle</Link>
      <Link to="/" className="engins-link">Accueil</Link></nav>
    <h1>Mon CP</h1>
    <nav className="subject-tabs" aria-label="Matières"><a href="#francais">Français</a><a href="#maths">Maths</a></nav>
    <h2 id="francais">Français</h2>
    <p>Des syllabes à la phrase, en cinq étapes.</p>
    <nav className="atlas-books" aria-label="Français">
      {readings.map(({word},i)=><Link className="world" key={word} to="/cp-francais" search={{lecon:i+1}}
        onClick={()=>say('Leçon '+(i+1)+'. '+word)}>
        <WordArt word={word}/>
        <div className="world-title"><h2>{units(word).join(' · ')}</h2><b aria-hidden="true"/></div>
        <p>{i+1} · {steps[i]===5?'Terminé · Rejouer':stages[steps[i]||0]}</p>
      </Link>)}
    </nav>
    <h2 id="maths">Mathématiques</h2>
    <p>Des pommes et des caisses pour compter jusqu’à 100.</p>
    <nav className="atlas-books" aria-label="Mathématiques">
      {tracks.map((name,i)=><Link className="world" key={name} to="/cp-maths" search={{atelier:i+1}} onClick={()=>say(name)}>
        <OrchardArt track={i}/>
        <div className="world-title"><h2>{name}</h2><b aria-hidden="true"/></div>
        <p>{math[i]===5?'Terminé · Rejouer':'Exercice '+((math[i]||0)+1)+' sur 5'}</p>
      </Link>)}
    </nav>
    <div className="story-end"><Link className="engins-link" to="/lire">Je lis</Link>
      <Link className="engins-link" to="/carnet">Mon carnet</Link></div>
  </main>;
}
