import {subjects as projects} from '../components/cm2Project';
import {ProjectArt} from '../components/ProjectArt';
import {subjects as inquiries} from '../components/cm2Inquiry';
import {InquiryArt} from '../components/Valley';
import {discoveryStep} from '../components/ce1Discovery';
import {topics} from '../components/cm2Maths';
import {mathsProgress} from '../components/ce1Maths';
import {CM2MathArt} from '../components/CM2MathArt';
import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {SchoolNav} from '../components/SchoolNav';
import {say} from '../components/Activity';
import {read} from '../components/progress';
import {DossierArt} from '../components/DossierArt';
import {stages as phases,stories as tales} from '../components/cm2French';
import {storyStep} from '../components/ce1French';

export const Route=createFileRoute('/cm2')({
  head:()=>({meta:[{title:'Bidule · Cours moyen 2'}]}),
  component:Primary
});

function Primary(){
  const [project,showProject]=useState<number[]>([]);
  useEffect(()=>showProject(projects.map((_,i)=>discoveryStep(read('cm2.culture.'+i)))),[]);
  const [science,showScience]=useState<number[]>([]);
  useEffect(()=>showScience(inquiries.map((_,i)=>discoveryStep(read('cm2.sciences.'+i)))),[]);
  const [maths,setMaths]=useState<number[]>([]);
  useEffect(()=>setMaths(topics.map((_,i)=>mathsProgress(read('cm2.math.'+i)))),[]);
  const [steps,show]=useState<number[]>([]);
  useEffect(()=>show(tales.map((_,i)=>storyStep(read('cm2.fr.'+i)))),[]);
  return <main className="hub activity atlas primary">
    <nav className="game-nav"><Link className="engins-link" to="/">‹ Accueil</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Mon CM2</h1>
    <SchoolNav/>
    <nav className="subject-tabs" aria-label="Matières"><a href="#francais">Français</a><a href="#maths">Maths</a><a href="#sciences">Enquêtes</a><a href="#culture">Mon projet</a></nav>
    <h2 id="francais">Français</h2>
    <p>Compare deux témoignages, cite tes sources et défends ton avis.</p>
    <nav className="atlas-books" aria-label="Français">
      {tales.map(({title,art},i)=><Link className="world" key={title} to="/cm2-francais" search={{recit:i+1}}
        onClick={()=>say(title)}>
        <DossierArt id={art}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{i+1} · {steps[i]===5?'Terminé · Rejouer':phases[steps[i]||0]}</p>
      </Link>)}
    </nav>
    <h2 id="maths">Mathématiques</h2>
    <p>Compare les méthodes, calcule et vérifie tes constructions.</p>
    <nav className="atlas-books" aria-label="Mathématiques">
      {topics.map((title,i)=><Link className="world" key={title} to="/cm2-maths" search={{atelier:i+1}} onClick={()=>say(title)}>
        <CM2MathArt topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{maths[i]===6?'Terminé · Rejouer':'Exercice '+((maths[i]||0)+1)+' sur 6'}</p>
      </Link>)}
    </nav>
    <h2 id="sciences">Histoire, géographie et sciences</h2>
    <p>Explore une vallée au fil du temps et mène deux expériences.</p>
    <nav className="atlas-books" aria-label="Enquêtes">
      {inquiries.map((title,i)=><Link className="world" key={title} to="/cm2-sciences" search={{theme:i+1}} onClick={()=>say(title)}>
        <InquiryArt topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{science[i]===4?'Terminé · Rejouer':'Étape '+((science[i]||0)+1)+' sur 4'}</p>
      </Link>)}
    </nav>
    <h2 id="culture">Mon projet au collège</h2>
    <p>Vérifie une annonce, crée ton exposition, guide en anglais et prépare ton sac.</p>
    <nav className="atlas-books" aria-label="Projet">
      {projects.map((title,i)=><Link className="world" key={title} to="/cm2-culture" search={{theme:i+1}} onClick={()=>say(title,i===2?'en-GB':'fr-FR')}>
        <ProjectArt topic={i}/>
        <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
        <p>{project[i]===4?'Terminé · Rejouer':'Étape '+((project[i]||0)+1)+' sur 4'}</p>
      </Link>)}
    </nav>
  </main>;
}
