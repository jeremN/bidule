import {subjects as projects} from '../components/cm2Project';
import {ProjectArt} from '../components/ProjectArt';
import {subjects as inquiries} from '../components/cm2Inquiry';
import {InquiryArt} from '../components/Valley';
import {topics as cm2Topics} from '../components/cm2Maths';
import {CM2MathArt} from '../components/CM2MathArt';
import {stories as cm2Readings,stages as cm2Stages} from '../components/cm2French';
import {DossierArt} from '../components/DossierArt';
import {subjects as scienceTopics} from '../components/cm1Science';
import {FieldLabArt} from '../components/FieldLabArt';
import {subjects as culture} from '../components/cm1Culture';
import {CultureArt} from '../components/CultureArt';
import {topics as cm1Topics} from '../components/cm1Maths';
import {CMGeometry} from '../components/CMGeometry';
import {stories as cm1Readings,stages as cm1Stages} from '../components/cm1French';
import {ReadingArt} from '../components/CMReadingArt';
import {subjects as ce2Subjects} from '../components/ce2Discovery';
import {CoastCover} from '../components/CE2Coast';
import {topics as ce2Topics} from '../components/ce2Maths';
import {WorkshopArt} from '../components/CE2MathArt';
import {stories as ce2Readings,stages as ce2Stages} from '../components/ce2French';
import {subjects,discoveryStep} from '../components/ce1Discovery';
import {DiscoverCover} from '../components/CEFieldArt';
import {mathsProgress,topics} from '../components/ce1Maths';
import {MathsCover} from '../components/AbacusArt';
import {phases,storyStep,tales} from '../components/ce1French';
import {QuestionArt} from '../components/QuestionArt';
import {trailProgress,trails} from '../components/cpDiscovery';
import {FieldCover} from '../components/CPFieldArt';
import {mathStep,tracks} from '../components/cpMaths';
import {OrchardArt} from '../components/OrchardArt';
import { frenchStep,readings,stages } from '../components/cpFrench';
import { WordArt } from '../components/UpperArt';
import { lights } from '../components/fireflies';
import { CodeGarden } from '../components/CodeGarden';
import { gardens,program,run,won } from '../components/piafCode';
import { RoadScene } from '../components/RoadScene';
import { circuits } from '../components/roadKit';
import { BlockScene } from '../components/BlockScene';
import { models } from '../components/buildingKit';
import { MyTales } from '../components/MyTales';
import {TrialHistory} from '../components/UpperDiscovery';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ReviewShelf } from '../components/ReviewShelf';
import { choicesForToday, read, skills } from '../components/progress';
import { AlbumArt } from "../components/AlbumArt";
import { books } from '../components/stories';
import { tunes, paint } from '../components/tunes';
import { drawings, Marks } from '../components/Sketch';
import { Flight } from '../components/Pilot';
import { say } from '../components/Activity';
import { WorldArt, worlds } from '../components/WorldArt';
import { rememberCard } from '../components/worldTransition';

export const Route = createFileRoute('/carnet')({
  head: () => ({meta:[{title:'Bidule · Mon carnet'}]}),
  component: Notebook
});

function collect() {
  const visits = worlds.map(world => ({world, date:Number(read('visit.'+world.to))}))
    .filter(entry => entry.date > 0).sort((a,b) => b.date-a.date);
  const today=choicesForToday();
  const finished = books.filter(s=>read('story.'+s.id));
  const codes=gardens.map((g,i)=>program(read('garden.'+(i+1))));
  const grids=[2,3,4].map(size=>({size,cells:lights(read('lights.'+size),size)})).filter(g=>g.cells.length);
  const french=readings.map((l,i)=>({i,word:l.word,step:frenchStep(read('cp.fr.'+i))})).filter(l=>l.step);
  const maths=tracks.map((name,i)=>({i,name,step:mathStep(read('cp.math.'+i))})).filter(l=>l.step);
  const discovery=trails.map(({title},i)=>({i,title,step:trailProgress(read('cp.world.'+i))})).filter(l=>l.step);
  const cm2Stories=cm2Readings.map(({title,art},i)=>({i,title,art,step:storyStep(read('cm2.fr.'+i))})).filter(l=>l.step);
  const cm1Stories=cm1Readings.map(({title,art},i)=>({i,title,art,step:storyStep(read('cm1.fr.'+i))})).filter(l=>l.step);
  const ce2Stories=ce2Readings.map(({title,art},i)=>({i,title,art,step:storyStep(read('ce2.fr.'+i))})).filter(l=>l.step);
  const stories=tales.map(({title,art},i)=>({i,title,art,step:storyStep(read('ce1.fr.'+i))})).filter(l=>l.step);
  const cm2Maths=cm2Topics.map((title,i)=>({i,title,step:mathsProgress(read('cm2.math.'+i))})).filter(l=>l.step);
  const cm1Maths=cm1Topics.map((title,i)=>({i,title,step:mathsProgress(read('cm1.math.'+i))})).filter(l=>l.step);
  const ce2Maths=ce2Topics.map((title,i)=>({i,title,step:mathsProgress(read('ce2.math.'+i))})).filter(l=>l.step);
  const ceMaths=topics.map((title,i)=>({i,title,step:mathsProgress(read('ce1.math.'+i))})).filter(l=>l.step);
  const gallery=projects.map((title,i)=>({i,title,step:discoveryStep(read('cm2.culture.'+i))})).filter(l=>l.step);
  const research=inquiries.map((title,i)=>({i,title,step:discoveryStep(read('cm2.sciences.'+i))})).filter(l=>l.step);
  const cmScience=scienceTopics.map((title,i)=>({i,title,step:discoveryStep(read('cm1.sciences.'+i))})).filter(l=>l.step);
  const museum=culture.map((title,i)=>({i,title,step:discoveryStep(read('cm1.culture.'+i))})).filter(l=>l.step);
  const ce2World=ce2Subjects.map((title,i)=>({i,title,step:discoveryStep(read('ce2.world.'+i))})).filter(l=>l.step);
  const ceWorld=subjects.map((title,i)=>({i,title,step:discoveryStep(read('ce1.world.'+i))})).filter(l=>l.step);
  return {visits,today,finished,gallery,research,cm2Maths,cm2Stories,cmScience,museum,cm1Maths,cm1Stories,ce2World,ce2Maths,ce2Stories,ceWorld,ceMaths,stories,discovery,maths,french,grids,codes,roads:circuits(read('circuits')),builds:models(read('builds')),art:drawings(), music:tunes()};
}

function Notebook() {
  const [book,setBook] = useState<ReturnType<typeof collect>>();
  useEffect(() => { setBook(collect()); }, []);
  return <main className="hub notebook">
    <Link to="/" className="engins-link">‹ Accueil</Link>
    <header>
      <h1><Flight/>Mon carnet</h1>
      <p className="lead">Retrouve tes découvertes et tes jeux.</p>
    </header>
    {book && <>
      {book.french.length>0&&<section>
        <h2>Mon CP · Français</h2>
        <div className="stickers">{book.french.map(({i,word,step})=>
          <Link className="world" key={word} to="/cp-francais" search={{lecon:i+1}}>
            <WordArt word={word}/><strong>{word} · {stages[step]||'Terminé'}</strong>
          </Link>)}</div>
      </section>}
      {book.maths.length>0&&<section>
        <h2>Mon CP · Maths</h2>
        <div className="stickers">{book.maths.map(({name,i,step})=>
          <Link className="world" key={name} to="/cp-maths" search={{atelier:i+1}}>
            <OrchardArt track={i}/><strong>{name} · {step===5?'Terminé':(step+1)+'/5'}</strong>
          </Link>)}</div>
      </section>}
      {book.discovery.length>0&&<section>
        <h2>Mon CP · Monde et anglais</h2>
        <div className="stickers">{book.discovery.map(({title,i,step})=>
          <Link className="world" key={title} to="/cp-decouverte" search={{theme:i+1}}>
            <FieldCover topic={i}/><strong>{title} · {step===4?'Terminé':(step+1)+'/4'}</strong>
          </Link>)}</div>
      </section>}
      {book.stories.length>0&&<section>
        <h2>Mon CE1 · Français</h2>
        <div className="stickers">{book.stories.map(({title,art,i,step})=>
          <Link className="world" key={title} to="/ce1-francais" search={{recit:i+1}}>
            <QuestionArt id={art}/><strong>{title} · {phases[step]||'Terminé'}</strong>
          </Link>)}</div>
      </section>}
      {book.ce2Stories.length>0&&<section>
        <h2>Mon CE2 · Français</h2>
        <div className="stickers">{book.ce2Stories.map(({title,art,i,step})=>
          <Link className="world" key={title} to="/ce2-francais" search={{recit:i+1}}>
            <QuestionArt id={art}/><strong>{title} · {ce2Stages[step]||'Terminé'}</strong>
          </Link>)}</div>
      </section>}
      {book.cm1Stories.length>0&&<section>
        <h2>Mon CM1 · Français</h2>
        <div className="stickers">{book.cm1Stories.map(({title,art,i,step})=>
          <Link className="world" key={title} to="/cm1-francais" search={{recit:i+1}}>
            <ReadingArt id={art}/><strong>{title} · {cm1Stages[step]||'Terminé'}</strong>
          </Link>)}</div>
      </section>}
      {book.cm2Stories.length>0&&<section>
        <h2>Mon CM2 · Français</h2>
        <div className="stickers">{book.cm2Stories.map(({title,art,i,step})=>
          <Link className="world" key={title} to="/cm2-francais" search={{recit:i+1}}>
            <DossierArt id={art}/><strong>{title} · {cm2Stages[step]||'Terminé'}</strong>
          </Link>)}</div>
      </section>}
      {book.ceMaths.length>0&&<section>
        <h2>Mon CE1 · Maths</h2>
        <div className="stickers">{book.ceMaths.map(({title,i,step})=>
          <Link className="world" key={title} to="/ce1-maths" search={{atelier:i+1}}>
            <MathsCover track={i}/><strong>{title} · {step===6?'Terminé':(step+1)+'/6'}</strong>
          </Link>)}</div>
      </section>}
      {book.ce2Maths.length>0&&<section>
        <h2>Mon CE2 · Maths</h2>
        <div className="stickers">{book.ce2Maths.map(({title,i,step})=>
          <Link className="world" key={title} to="/ce2-maths" search={{atelier:i+1}}>
            <WorkshopArt topic={i}/><strong>{title} · {step===6?'Terminé':(step+1)+'/6'}</strong>
          </Link>)}</div>
      </section>}
      {book.cm1Maths.length>0&&<section>
        <h2>Mon CM1 · Maths</h2>
        <div className="stickers">{book.cm1Maths.map(({title,i,step})=>
          <Link className="world" key={title} to="/cm1-maths" search={{atelier:i+1}}>
            <CMGeometry topic={i}/><strong>{title} · {step===6?'Terminé':(step+1)+'/6'}</strong>
          </Link>)}</div>
      </section>}
      {book.cm2Maths.length>0&&<section>
        <h2>Mon CM2 · Maths</h2>
        <div className="stickers">{book.cm2Maths.map(({title,i,step})=>
          <Link className="world" key={title} to="/cm2-maths" search={{atelier:i+1}}>
            <CM2MathArt topic={i}/><strong>{title} · {step===6?'Terminé':(step+1)+'/6'}</strong>
          </Link>)}</div>
      </section>}
      {book.research.length>0&&<section>
        <h2>Mon CM2 · Enquêtes</h2>
        <div className="stickers">{book.research.map(({title,i,step})=>
          <Link className="world" key={title} to="/cm2-sciences" search={{theme:i+1}}>
            <InquiryArt topic={i}/><strong>{title} · {step===4?'Terminé':(step+1)+'/4'}</strong>
          </Link>)}</div>
      </section>}
      {book.gallery.length>0&&<section>
        <h2>Mon CM2 · Mon projet</h2>
        <div className="stickers">{book.gallery.map(({title,i,step})=>
          <Link className="world" key={title} to="/cm2-culture" search={{theme:i+1}}>
            <ProjectArt topic={i}/><strong>{title} · {step===4?'Terminé':(step+1)+'/4'}</strong>
          </Link>)}</div>
      </section>}
      {book.ceWorld.length>0&&<section>
        <h2>Mon CE1 · Monde et anglais</h2>
        <div className="stickers">{book.ceWorld.map(({title,i,step})=>
          <Link className="world" key={title} to="/ce1-decouverte" search={{theme:i+1}}>
            <DiscoverCover topic={i}/><strong>{title} · {step===4?'Terminé':(step+1)+'/4'}</strong>
          </Link>)}</div>
      </section>}
      {book.ce2World.length>0&&<section>
        <h2>Mon CE2 · Monde et anglais</h2>
        <div className="stickers">{book.ce2World.map(({title,i,step})=>
          <Link className="world" key={title} to="/ce2-decouverte" search={{theme:i+1}}>
            <CoastCover topic={i}/><strong>{title} · {step===4?'Terminé':(step+1)+'/4'}</strong>
          </Link>)}</div>
      </section>}
      {book.museum.length>0&&<section>
        <h2>Mon CM1 · Histoire, géographie et arts</h2>
        <div className="stickers">{book.museum.map(({title,i,step})=>
          <Link className="world" key={title} to="/cm1-culture" search={{theme:i+1}}>
            <CultureArt topic={i}/><strong>{title} · {step===4?'Terminé':(step+1)+'/4'}</strong>
          </Link>)}</div>
      </section>}
      {book.cmScience.length>0&&<section>
        <h2>Mon CM1 · Sciences, citoyenneté et anglais</h2>
        <div className="stickers">{book.cmScience.map(({title,i,step})=>
          <Link className="world" key={title} to="/cm1-sciences" search={{theme:i+1}}>
            <FieldLabArt topic={i}/><strong>{title} · {step===4?'Terminé':(step+1)+'/4'}</strong>
          </Link>)}</div>
      </section>}
      <ReviewShelf today={book.today} refresh={()=>setBook({...book,today:choicesForToday()})}/>
      <TrialHistory/>
      <MyTales/>
      {book.grids.length>0&&<section>
        <h2>Mes lucioles</h2>
        <div className="stickers">{book.grids.map(({size,cells})=>
          <Link className="world" key={size} to="/lucioles" search={{taille:size}}>
            <svg viewBox={`0 0 ${size*50} ${size*50}`} aria-hidden="true">
              <rect width="100%" height="100%" fill="#342e63"/>
              {Array.from({length:size*size},(_,i)=><circle key={i} cx={25+50*(i%size)} cy={25+50*Math.floor(i/size)}
                r={cells.includes(i)?15:6} fill={cells.includes(i)?'#ffdc55':'#665fa0'}/>)}
            </svg><strong>Grille {size} × {size}</strong>
          </Link>)}</div>
      </section>}
      {book.codes.some(code=>code.length>0)&&<section>
        <h2>Mes programmes</h2>
        <div className="stickers">{book.codes.map((code,i)=>{
          if(!code.length)return null;
          const garden=gardens[i],state=run(garden,code).at(-1)!;
          return <Link className="world" key={i} to="/programmer" search={{jardin:i+1}}>
            <CodeGarden garden={garden} state={state} done={won(garden,state)}/><strong>Jardin {i+1}</strong>
          </Link>;
        })}</div>
      </section>}
      {book.roads.length>0&&<section>
        <h2>Mes circuits</h2>
        <div className="stickers">{book.roads.map((road,i)=>
          <Link className="world" key={road.id} to="/circuits" search={{circuit:road.id}}>
            <RoadScene road={road}/><strong>Mon circuit {book.roads.length-i}</strong>
          </Link>)}</div>
      </section>}
      {book.builds.length>0&&<section>
        <h2>Mes constructions</h2>
        <div className="stickers">{book.builds.map(({id,board},i)=>
          <Link className="world" key={id} to="/construire" search={{modele:id}}>
            <BlockScene board={board}/><strong>Ma construction {book.builds.length-i}</strong>
          </Link>)}</div>
      </section>}
      {book.music.length > 0 && <section>
        <h2>Mes mélodies</h2>
        <div className="stickers">{book.music.map(({id,keys},i)=>
          <Link className="world" key={id} to="/composer" search={{air:id}}>
            <div className="tune-preview">{keys.slice(0,8).map((k,j)=>
              <i key={j} style={{background:paint[k],height:64-5*k}}/>)}</div>
            <strong>Mon air {book.music.length-i}</strong>
          </Link>)}</div>
      </section>}
      {book.art.length > 0 && <section>
        <h2>Mes dessins</h2>
        <div className="stickers">{book.art.map(({id,strokes},i)=>
          <Link className="world" key={id} to="/creer" search={{dessin:id}} aria-label={'Reprendre le dessin '+(i+1)}>
            <svg viewBox="0 0 800 550"><rect width="800" height="550" fill="white"/><Marks strokes={strokes}/></svg>
          </Link>)}</div>
      </section>}
      {book.finished.length > 0 && <section>
        <h2>Mes histoires</h2>
        <div className="stickers">{book.finished.map(s=>
          <Link className="world" key={s.id} to="/livre/$id" params={{id:s.id}}>
            <AlbumArt book={s}/><strong>{s.title}</strong>
          </Link>)}</div>
      </section>}
      <section>
        <h2>Mes mondes</h2>
        {book.visits.length ? <div className="stickers">
          {book.visits.map(({world}) => <Link key={world.to} className="world" to={world.to} onClick={rememberCard}>
            <WorldArt world={world}/><strong>{world.title}</strong>
          </Link>)}
        </div> : <p>Ton premier monde apparaîtra ici quand tu auras appuyé sur le bouton de départ.
          <Link className="engins-link" to="/explorer">Explorer les mondes →</Link></p>}
      </section>
      <section>
        <h2>Mes activités</h2>
        {book.today.played.length ? <div className="stickers">
          {book.today.played.map(id => <Link key={id} className="world" to="/mission/$jeu" params={{jeu:id}}
            onClick={() => say(skills[id][1])}>
            <WorldArt world={worlds.find(w=>w.to === '/'+skills[id][3])!}/>
            <strong>{skills[id][1]}</strong>
          </Link>)}
        </div> : <p>Termine une partie pour ajouter ta première image.
          <Link className="engins-link" to="/jouer">Choisir un jeu →</Link></p>}
      </section>
    </>}
  </main>;
}
