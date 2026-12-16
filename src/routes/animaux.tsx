import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useRef,useState} from 'react';
import {say} from '../components/Activity';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {animals,compare,describe,families,topics,worlds,type Animal,type Topic} from '../components/fauna';
import {AnimalPortrait} from '../components/AnimalPortrait';
import {skills} from '../components/progress';

export const Route=createFileRoute('/animaux')({
  head:()=>({meta:[{title:'Bidule · Les animaux'}]}),component:Animals
});

function TopicIcon({id}:{id:Topic}){
  return <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true" stroke="#282443" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    {id==='home'?<><path d="M7 16V35H33V16L20 6Z" fill="#ffe2aa"/><path d="M2 17L20 3L38 17L34 21L20 11L6 21Z" fill="#ff6553"/><path d="M15 35V26Q20 18 25 26V35" fill="#b57539"/></>:
    id==='move'?<g fill="#ce824e" transform="rotate(-20 20 20)">
      {[6,15,25,34].map((x,i)=><ellipse key={x} cx={x} cy={i===0||i===3?15:9} rx="4" ry="5"/>)}
      <path d="M9 29Q20 6 31 29Q35 41 20 34Q4 41 9 29Z"/></g>:
    id==='food'?<><path d="M19 11C3 3 0 23 10 34Q14 39 20 35Q29 41 35 26C40 14 33 5 19 11Z" fill="#f35a52"/><path d="M20 14L17 4M20 10Q19 2 32 3Q30 11 20 10Z" fill="#59cb71"/><path d="M10 19L12 16" stroke="white"/></>:
    <><path d="M7 23C7 9 28 3 33 22V31H7Z" fill="#ffdb3b"/><path d="M5 20L13 25L19 19L26 25L35 20Q35 37 20 37Q5 37 5 20Z" fill="white"/><path d="M15 15H16M24 15H25M18 18H21"/></>}
  </svg>;
}

function Animals(){
  useAtlasVoice();
  const [first,setFirst]=useState<Animal>();
  const [second,setSecond]=useState<Animal>();
  const [picking,setPicking]=useState(false);
  const [theme,setTheme]=useState<typeof topics[number]>(topics[0]);
  const [answer,setAnswer]=useState<Animal>();
  const [result,setResult]=useState<'try'|'won'>();
  const top=useRef<HTMLHeadingElement>(null);
  const last=useRef<Animal|undefined>(undefined);
  const gallery=!first||picking;
  useEffect(()=>{
    if(top.current&&top.current.getBoundingClientRect().top<0)top.current.scrollIntoView();
  },[first,second,gallery,answer]);
  function pick(animal:Animal){
    if(picking&&first){
      setSecond(animal);setPicking(false);
      say(compare(first,animal)+' '+describe(first,theme.id)+' '+describe(animal,theme.id));
    }else{
      setFirst(animal);setSecond(undefined);say(describe(animal,theme.id));
    }
  }
  function choosePartner(a:Animal){
    setPicking(true);
    say(promptFor(a));
  }
  function guess(a:Animal){
    if(!answer||result==='won')return;
    if(a===answer){setResult('won');say('Bravo ! '+a.name+'. '+a.observe);}
    else {setResult('try');say('Essaie encore. '+answer.clue+' '+answer.observe);}
  }
  function start(a:Animal,b:Animal){
    const target=last.current===a?b:last.current===b?a:Math.random()<.5?a:b;
    last.current=target;setAnswer(target);setResult(undefined);say(target.clue);
  }
  const pair=first?(second?[first,second]:[first]):[];
  const narration=(topic:Topic)=>pair.map(a=>describe(a,topic)).join(' ');
  const question=answer?(result==='won'?'Bravo ! '+answer.name+'. '+answer.observe:answer.clue):'';
  const prompt=picking&&first?promptFor(first):'Choisis un animal.';
  return <main className="hub activity atlas fauna">
    <nav className="game-nav"><Link className="engins-link" to="/encyclopedie">‹ Encyclopédie</Link>
      {gallery&&!first?<Link className="engins-link" to="/">Accueil</Link>:
        <button className="engins-link" onClick={()=>{
          if(answer){setAnswer(undefined);setResult(undefined);say(narration(theme.id));}
          else if(picking){setPicking(false);say(narration(theme.id));}
          else {setFirst(undefined);setSecond(undefined);say('Choisis un animal.');}
        }}>{answer||picking?'‹ Retour':'Les animaux'}</button>}</nav>
    <h1 ref={top}>{gallery?'Les animaux':answer?'Qui suis-je ?':second?'Je compare':first.name}</h1>
    {gallery?<><div className="fauna-prompt">{prompt}<Replay text={prompt}/></div>
      <div className="fauna-gallery">
        {animals.filter(a=>!picking||a!==first).map(a=>
          <button key={a.id} onClick={()=>pick(a)} data-id={a.id}><AnimalPortrait id={a.id}/><span>{a.name}</span></button>)}
      </div></>:<>
      {answer?<div className="fauna-prompt" aria-live="polite">
        {result==='try'?'Essaie encore. ':''}{question}<Replay text={result==='try'?question+' '+answer.observe:question}/>
      </div>:<nav className="fauna-topics" aria-label="À observer">
        {topics.map(t=><button key={t.id} aria-pressed={theme===t} onClick={()=>{setTheme(t);say(narration(t.id));}}>
          <TopicIcon id={t.id}/>{t.label}</button>)}
      </nav>}
      {!answer&&<div className="fauna-prompt">{second?theme.question:'Touche un dessin pour écouter.'}<Replay text={narration(theme.id)}/></div>}
      <section className="fauna-pair" data-pair={!!second} aria-label="Fiches des animaux">
        {pair.map(a=><div className="fauna-page" key={a.id} data-won={answer===a&&result==='won'}>
          <button className="fauna-portrait" data-id={a.id} aria-label={a.name} onClick={()=>answer?guess(a):say(describe(a,theme.id))}>
            <AnimalPortrait id={a.id}/><strong>{a.name}</strong>
          </button>
          {!answer&&<div className="fauna-caption" aria-live="polite">
            <small>{families[a.group].name}</small>
            <p>{a[theme.id]}</p>
          </div>}
        </div>)}
      </section>
      {answer&&second?<div className="fauna-controls">
        {result==='won'?<button className="engins-link" onClick={()=>start(first,second)}>Rejouer ↻</button>:
          <button className="engins-link" onClick={()=>{setResult('try');say(answer.observe);}}>Indice</button>}
        {result==='try'&&<p>{answer.observe}</p>}
      </div>:<>
        {second&&<div className="fauna-prompt">{compare(first,second)}<Replay text={compare(first,second)}/></div>}
        <div className="fauna-controls">
          <button className="engins-link" onClick={()=>second?start(first,second):choosePartner(first)}>
            {second?'Qui suis-je ?':'Comparer →'}
          </button>
          <button className="engins-link" onClick={()=>{if(second)choosePartner(first);else{setFirst(undefined);say('Choisis un animal.');}}}>{second?'Changer le deuxième':'Autre animal'}</button>
        </div>
        {!second&&<div className="fauna-observe"><Replay text={first.observe}/>{first.observe}</div>}
        {pair.map(a=><details key={a.id}>
          <summary>{a.species} · En savoir plus</summary>
          <p>{a.more}</p>
          <small>Pour les adultes · <i lang="la">{a.latin}</i> · Inventaire national du patrimoine naturel, fiche de l’espèce.</small>
        </details>)}
        <nav className="atlas-related" aria-label="Jouer et explorer">
          <Link className="engins-link" to="/mission/$jeu" params={{jeu:theme.game}}>{skills[theme.game][1]} →</Link>
          {[...new Set(pair.map(a=>a.world))].map(id=><Link className="engins-link" key={id} to={('/'+id) as `/${typeof id}`}>{worlds[id]} →</Link>)}
        </nav>
      </>}
    </>}
  </main>;
}
function promptFor(a:Animal){return 'Avec qui comparer '+a.name.toLowerCase()+' ?';}
