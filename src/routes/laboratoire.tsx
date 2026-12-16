import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {say} from '../components/Activity';
import {lessonArt} from '../components/LessonArt';
import {read,skills} from '../components/progress';
import {classics,topics,investigations,resume} from '../components/science';
import {ScienceArt} from '../components/ScienceArt';

export const Route=createFileRoute('/laboratoire')({component:Laboratory,head:()=>({meta:[{title:'Bidule · Mon laboratoire'}]})});

function Laboratory(){
  const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  return <main className="hub activity lab-hub">
    <nav className="game-nav"><Link className="engins-link" to="/apprendre">‹ J’apprends</Link>
      <Link to="/" className="engins-link">Accueil</Link></nav>
    <h1>Mon laboratoire</h1>
    <nav className="doors library" aria-label="Expériences">
      {topics.map(id=>{
        const title=investigations[id].title;
        const trial=resume(mounted?read('lab.'+id):null);
        return <Link key={id} id={'lesson-'+id} className="world" to="/experience/$id" params={{id}} onClick={()=>say(title)}>
          <ScienceArt topic={id} k={.72} second={id!=='paint'}/>
          <div className="world-title"><h2>{title}</h2><b aria-hidden="true"/></div>
          {(trial.guess!==null||trial.second)&&<span className="review">{trial.second&&trial.observed?'✓':'Reprendre'}</span>}
        </Link>;
      })}
      {classics.map(id=><Link key={id} id={'lesson-'+id} className="world" to="/experience/$id" params={{id}} onClick={()=>say(skills[id][1])}>
        {lessonArt(id)}
        <div className="world-title"><h2>{skills[id][1]}</h2><b aria-hidden="true"/></div>
      </Link>)}
    </nav>
  </main>;
}
