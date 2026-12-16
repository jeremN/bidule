import {createFileRoute,Link} from '@tanstack/react-router';
import {useState,useEffect} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';

import {read,save} from '../components/progress';
import {discoveryStep} from '../components/ce1Discovery';
import {subjects,news,sources,titles,choices,readShow,display,leaflet,speech,visitors,agenda,items,bag,plan} from "../components/cm2Project";
import {pictures} from "../components/CultureArt";
import {say} from "../components/Activity";

export const Route=createFileRoute('/cm2-culture')({
  head:()=>({meta:[{title:'Bidule · Mon projet au CM2'}]}),
  validateSearch:(s:Record<string,unknown>):{theme:number}=>{
    const n=Number(s.theme);
    return {theme:Number.isInteger(n)&&subjects[n-1]?n:1};
  },
  component:Discovery
});

function Discovery(){
  const {theme}=Route.useSearch();
  return <Lesson key={theme} topic={theme-1}/>;
}

function Lesson({topic}:{topic:number}){
  useAtlasVoice();
  const key='cm2.culture.'+topic;
  const [show,edit]=useState(()=>readShow(null));
  const [lost,flag]=useState(false);
  const title=subjects[topic];
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    edit(readShow(read('cm2.show')));
    const saved=discoveryStep(read(key));
    reach(saved);go(saved===4?0:saved);enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french field-trip">
    <nav className="game-nav"><Link className="engins-link" to="/cm2" hash="culture">‹ Mon CM2</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?title:'Mon projet'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {Array.from({length:4}).map((_,i)=><button key={i} aria-label={'Étape '+(i+1)} aria-current={step===i?'step':undefined}
        disabled={!loaded||i>best} onClick={()=>go(i)}>{i+1}</button>)}
    </nav>
    {loaded&&<Exercise show={show} change={value=>{edit(value);flag(!save('cm2.show',value.join('')));}} key={step} topic={topic} step={step} success={success} next={()=>go(step+1)}/>}
    {lost&&<p role="alert">Exposition non enregistrée. Télécharge les notices avant de quitter.</p>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

type Props={topic:number;step:number;success:()=>void;next:()=>void;show:number[];change:(v:number[])=>void};
function Exercise({topic,step,success,next,show,change}:Props){
  const [message,tell]=useState('');
  const [done,finish]=useState(false);
  const [picked,pick]=useState<number[]>([]);
  function win(text:string){finish(true);success();tell(text);}
  const english=topic===2;
  const first=show[1];
  const intro=speech(first);
  const quiz=topic===0?news[step]:english?visitors(first)[step-1]:topic===3?plan[step]:null;
  const exhibit=topic===1;
  const question=quiz?.ask??(exhibit?['Donne un titre à ta visite.','Quelle œuvre montreras-tu en premier ?','Choisis un détail à montrer chez Hokusai.','Choisis un détail à montrer chez Homer.'][step]:
    english?'Salue les visiteurs, annonce le thème puis présente les deux images dans l’ordre.':'Prépare ton sac pour mercredi. Touche les trois objets demandés.');
  const hint=quiz?.hint??(exhibit?'Choisis ce que tu aimerais faire découvrir.':english?'Commence par Welcome, puis Our pictures. Regarde ensuite les images de gauche à droite.':'Lis les trois lignes du mercredi.');
  const cards=display(show);
  const lang=english&&quiz?'en-GB':'fr-FR';
  return <section className="cp-sheet project">
    {topic===0&&<><strong>Collège imaginaire · 10 juin</strong>
      {sources.map(([name,text])=><blockquote key={name} className="cm-label"><b>{name}</b><br/>{text}</blockquote>)}</>}
    {topic===3&&<><strong>Mon agenda</strong><dl>{agenda.map(([day,info])=><div key={info}>{day&&<dt>{day}</dt>}<dd>{info}</dd></div>)}</dl></>}
    {(exhibit||english)&&<>
      {(step>0||english)&&<strong>{titles[show[0]]}</strong>}
      <div className="project-art">{(exhibit&&step>=2&&!done?cards.filter(w=>w.index===step-2):cards).map(w=>
        <figure key={w.index}><div className="cm-frame"><img src={pictures[w.index]} alt={w.alt}/></div>
          <figcaption>{w.artist}{exhibit&&done&&step===3&&<><br/>{w.title}<br/>{w.date}<br/>{w.technique}<p>{w.caption}</p></>}<br/><small>{w.credit}</small></figcaption>
        </figure>)}</div>
    </>}
    <div className="cp-order"><strong lang={lang}>{question}</strong><Replay text={question} lang={lang}/></div>
    {quiz?<div className="ce-options">{quiz.answers.map((text,i)=>
      <button key={text} lang={lang} data-correct={done&&i===quiz.key} disabled={done} onClick={()=>{
        if(english)say(text,'en-GB');
        if(i===quiz.key)win(quiz.why);else tell(hint);
      }}>{text}</button>)}</div>:
    exhibit?<><div className="ce-options">{choices[step].map((text,i)=>
      <button key={text} aria-pressed={show[step]===i} onClick={()=>{
        change(show.map((n,k)=>k===step?i:n));tell('');finish(false);
      }}>{text}</button>)}</div>
      {!done?<button className="engins-link" onClick={()=>win(step===3?'Montre ton exposition à un proche. Explique pourquoi tu as choisi cet ordre.':'Ton choix est prêt.')}>Valider mon choix</button>:
        step===3&&<a download="mon-exposition.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent(leaflet(show))} className="engins-link">Télécharger les notices</a>}
    </>:english?<><div className="ce-options">{[2,1,3,0].map(i=>
      <button key={i} lang="en-GB" disabled={picked.includes(i)} onClick={()=>{
        say(intro[i],'en-GB');
        if(i!==picked.length){tell(hint);return;}
        pick([...picked,i]);tell('');
        if(i===3)win('À toi de présenter la visite à voix haute. Ta voix reste privée, sans enregistrement.');
      }}>{intro[i]}</button>)}</div>
      {picked.length>0&&<blockquote className="cm-label" lang="en-GB">{picked.map(i=>intro[i]).join(' ')} <Replay text={picked.map(i=>intro[i]).join(' ')} lang="en-GB"/></blockquote>}
    </>:<><div className="block-tools ce-signs">{items.map((item,i)=>
      <button key={item} disabled={done} aria-pressed={picked.includes(i)} onClick={()=>{
        pick(picked.includes(i)?picked.filter(n=>n!==i):[...picked,i]);tell('');
      }}>{item}</button>)}</div>
      {!done&&<button className="engins-link" onClick={()=>{const issue=bag(picked);if(issue)tell(issue);else win('Tout est prêt pour les maths, l’anglais et la visite.');}}>Vérifier mon sac</button>}
    </>}
    {!done&&<button className="engins-link" onClick={()=>tell(hint)}>Indice</button>}
    <p role="status">{message}</p>
    {done&&(step<3?<button className="engins-link" onClick={next}>Suite →</button>:topic<3?
      <Link className="engins-link" to="/cm2-culture" search={{theme:topic+2}}>Thème suivant →</Link>:
      <Link className="engins-link" to="/cm2" hash="culture">Retour au CM2</Link>)}
  </section>;
}
