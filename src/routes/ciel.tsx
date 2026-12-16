import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useRef,useState,type PointerEvent} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {Globe,Stars} from '../components/SkyArt';
import {angleAt,orbitOf,orbitPoint,planets,sky,skyChoices,skyText,spaceVisits,type SkyItem} from '../components/skyAtlas';

export const Route=createFileRoute('/ciel')({
  head:()=>({meta:[{title:'Bidule · Le ciel et l’espace'}]}),component:Sky
});

function Stamp({item}:{item:SkyItem}){
  return <svg viewBox="-70 -63 140 126" aria-hidden="true"><Globe item={item} size={item.id==='saturn'||item.id==='sun'||item.id==='satellite'?1:1.26}/></svg>;
}

function Orbit({item}:{item:SkyItem}){
  const [degrees,set]=useState(0);
  const {center,traveller,caption}=orbitOf(item);
  const {x,y}=orbitPoint(-degrees*Math.PI/180);
  function drag(e:PointerEvent<SVGSVGElement>){
    if(!e.isPrimary||!(e.buttons&1))return;
    const rect=e.currentTarget.getBoundingClientRect();
    const angle=angleAt(320*(e.clientX-rect.left)/rect.width,272*(e.clientY-rect.top)/rect.height);
    if(angle!==null)set((360-Math.round(180*angle/Math.PI))%360);
  }
  return <div className="orbit">
    <svg viewBox="0 0 320 272" aria-hidden="true" className="sky-field"
      onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e);}} onPointerMove={drag}>
      <Stars/>
      <circle cx="160" cy="136" r="106" fill="none" stroke="#dcf5ff" strokeOpacity=".8" strokeWidth="2" strokeDasharray="5 6"/>
      <Globe item={center} x={160} y={136} size={1.18}/>
      <g transform={'translate('+x+' '+y+')'}>
        <circle r="28" fill="#ffffff1a" stroke="#ffda3b" strokeWidth="2"/>
        <Globe item={traveller} size={traveller.id==='saturn'||traveller.id==='satellite' ? .43 : .61}/>
      </g>
    </svg>
    <div className="orbit-control">
      <input type="range" min="0" max="360" step="1" value={degrees}
        aria-label={'Position sur l’orbite · '+traveller.name}
        aria-valuetext={degrees+' degrés'} onChange={e=>set(Number(e.currentTarget.value))}/>
      <button className="engins-link" onClick={()=>{set((degrees+45)%360);say(caption);}}>Avancer ↶</button>
    </div>
  </div>;
}

function Sky(){
  useAtlasVoice();
  const [mode,show]=useState<'browse'|'read'|'orbit'|'play'>('browse');
  const [index,focus]=useState(0);
  const [reply,respond]=useState<'hint'|'correct'>();
  const top=useRef<HTMLHeadingElement>(null);
  const item=sky[index],star=item.id==='sun';
  const info=skyText(item),orbit=orbitOf(item);
  const clue='Cherche '+item.name.replace(/^L(e|a) /,'l$1 ')+'. '+item.fact;
  const quiz=reply==='correct'?'Bravo ! '+info:reply==='hint'?clue:item.question;
  function hint(){respond('hint');say(clue);}
  function open(next:typeof mode,n=index){
    show(next);focus(n);respond(undefined);
    say(next==='browse'?'Choisis un dessin.':next==='play'?sky[n].question:next==='orbit'?orbitOf(sky[n]).caption:skyText(sky[n]));
  }
  useEffect(()=>{
    if(top.current&&top.current.getBoundingClientRect().top<0)top.current.scrollIntoView();
  },[mode,index]);
  function choose(a:SkyItem){
    if(mode!=='play')return open('read',sky.indexOf(a));
    if(reply==='correct')return;
    if(a===item){
      respond('correct');say('Bravo ! '+info);
    }else hint();
  }
  function card(a:SkyItem){
    return <button key={a.id} data-id={a.id} data-answer={reply&&item===a?reply:undefined} onClick={()=>choose(a)}>
      <Stamp item={a}/><span>{a.name}</span>
    </button>;
  }
  return <main className="hub activity atlas sky-atlas">
    <nav className="game-nav"><Link className="engins-link" to="/encyclopedie">‹ Encyclopédie</Link>
      {mode==='browse'?<Link className="engins-link" to="/">Accueil</Link>:
        <button className="engins-link" onClick={()=>open('browse')}>Tout voir</button>}</nav>
    <h1 ref={top}>{mode==='browse'?'Le ciel et l’espace':mode==='play'?'Qui suis-je ?':mode==='orbit'?'En orbite':item.name}</h1>
    {mode==='browse'?<>
      <div className="sky-catalog">
        <section>
          <h2>Notre étoile</h2><div className="sky-tiles">{card(sky[0])}</div>
        </section>
        <section>
          <h2>Autour de la Terre</h2><div className="sky-tiles">{sky.slice(9).map(card)}</div>
        </section>
        <section>
          <h2>Les huit planètes</h2>
          <p>De la plus proche du Soleil à la plus lointaine</p>
          <div className="sky-tiles planets">{planets.map(card)}</div>
        </section>
      </div>
      <button className="engins-link" onClick={()=>open('play',0)}>Jouer aux devinettes →</button>
    </>:mode==='play'?<>
      <div className="sky-question">
        <small>Devinette {index+1} sur {sky.length}</small>
        <div className="fauna-prompt" aria-live="polite">{quiz}<Replay text={quiz}/></div>
        <div className="sky-tiles">{skyChoices(index).map(card)}</div>
      </div>
      {reply==='correct'?<button className="engins-link" onClick={()=>index===sky.length-1?open('browse'):open('play',index+1)}>{index===sky.length-1?'Terminé ✓':'Suite →'}</button>:
        <button className="engins-link" onClick={hint}>Indice</button>}
    </>:<>
      <section className="atlas-spread sky-spread">
        {mode==='orbit'?<Orbit key={item.id} item={item}/>:
          <svg className="sky-field" viewBox="0 0 320 272" aria-hidden="true">
            <Stars/><Globe item={item} x={160} y={136} size={star||item.id==='saturn'||item.id==='satellite'?2.17:2.66}/>
          </svg>}
        <div className="atlas-note">
          <Replay text={mode==='orbit'?orbit.caption:info}/>
          <h2>{mode==='orbit'?orbit.caption:item.kind}</h2>
          {mode==='read'?<>
            <p>{item.fact}</p>
            {star&&<p className="atlas-try">Ne regarde jamais directement le Soleil.</p>}
            <div className="atlas-actions"><button className="engins-link" onClick={()=>open('orbit')}>Faire tourner ↶</button></div>
            <details key={item.id}><summary>En savoir plus</summary>
              <p>{item.more}</p>
              <small>Pour les adultes · NASA Science, <i lang="en">Solar System</i> et <i lang="en">Earth Science</i>.</small>
            </details>
          </>:<>
            <p>Fais glisser le petit dessin sur le cercle ou touche « Avancer ».</p>
            <p className="atlas-try">Le chemin autour d’un astre s’appelle une orbite.</p>
            <div className="atlas-actions"><button className="engins-link" onClick={()=>open('read')}>‹ La fiche</button></div>
          </>}
        </div>
      </section>
      <p className="sky-scale">Les couleurs, les tailles et les distances sont simplifiées.</p>
      <nav className="sky-next" aria-label="Parcourir les fiches">
        {[-1,1].map(s=>{
          const n=(index+s+sky.length)%sky.length;
          return <button key={s} onClick={()=>open(mode,n)}>{s===-1?'‹ ':''}{sky[n].name}{s===1?' ›':''}</button>;
        })}
      </nav>
    </>}
    {mode!=='play'&&<section className="sky-visits">
      <h2>À explorer en 3D</h2>
      <nav className="atlas-related">
        {spaceVisits.map(({to,station,label})=><Link className="engins-link" key={station} to={to} hash={'ciel-'+station}>{label} →</Link>)}
      </nav>
    </section>}
  </main>;
}
