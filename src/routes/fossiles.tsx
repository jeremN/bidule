import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useRef,useState,type PointerEvent} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {Trace,Reconstruction} from '../components/FossilArt';
import {contrast,fossils,lengthText,traceText,uncover,type Fossil} from '../components/fossils';

export const Route=createFileRoute('/fossiles')({
  head:()=>({meta:[{title:'Bidule · Les fossiles'}]}),component:Fossils
});

const dig='Frotte la terre avec ton doigt ou touche chaque motte pour découvrir un fossile.';
function Quarry({item,finish}:{item:Fossil;finish:()=>void}){
  const [removed,setRemoved]=useState<number[]>([]);
  const swept=useRef<number[]>([]);
  function brush(i:number){
    if(swept.current.length===6)return;
    const next=uncover(swept.current,i);
    if(next===swept.current)return;
    swept.current=next;setRemoved(next);
    if(next.length===6)finish();
  }
  function sweep(e:PointerEvent<HTMLDivElement>){
    if(!e.isPrimary||!(e.buttons&1))return;
    const r=e.currentTarget.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(x>=0&&x<1&&y>=0&&y<1)brush(Math.floor(x*3)+Math.floor(y*2)*3);
  }
  return <div className="quarry" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);sweep(e);}} onPointerMove={sweep}>
    <Trace id={item.id}/>
    <div className="clods">
      {Array.from({length:6},(_,i)=><button key={i} aria-label={'Brosser la terre '+(i+1)}
        disabled={removed.includes(i)} onClick={()=>brush(i)}>
        <svg viewBox="0 0 100 90" aria-hidden="true">
          <g transform={'rotate('+(i*61)+' 50 45)'}>
            <ellipse cx="46" cy="49" rx="33" ry="22" fill="#85432b" opacity=".33"/>
            <path d="M16 52Q13 28 40 24Q52 10 69 28Q93 30 81 53Q77 75 55 65Q26 75 16 52" fill="#d58a45" stroke="#99502d" strokeWidth="3"/>
            <path d="M26 40L42 30L55 30M65 47L71 44" fill="none" stroke="#ffcc78" strokeWidth="6" strokeLinecap="round"/>
          </g>
        </svg>
      </button>)}
    </div>
  </div>;
}

function Fossils(){
  useAtlasVoice();
  const [index,setIndex]=useState(0);
  const [phase,setPhase]=useState<'dig'|'find'|'study'|'compare'>('dig');
  const [hint,setHint]=useState(false);
  const [other,change]=useState<Fossil>(fossils[1]);
  const top=useRef<HTMLHeadingElement>(null);
  const item=fossils[index];
  const options=index%2?[other,item]:[item,other];
  const message=phase==='dig'?dig:phase==='find'?(hint?traceText(item):item.clue+'. À qui appartient cet indice ?'):
    phase==='compare'?contrast(item,other):item.name+'. '+item.seen+' '+item.imagined;
  useEffect(()=>{
    if(top.current&&top.current.getBoundingClientRect().top<0)top.current.scrollIntoView();
  },[phase,index]);
  function start(next:number){
    setIndex(next);setPhase('dig');setHint(false);change(fossils[(next+1)%fossils.length]);say(dig);
  }
  function match(a:Fossil){
    if(a!==item){setHint(true);say(traceText(item));return;}
    setPhase('study');say('Bravo ! '+item.name+'. '+item.seen+' '+item.imagined);
  }
  function compare(a:Fossil){
    setPhase('compare');change(a);say(contrast(item,a));
  }
  const found=phase==='study'||phase==='compare';
  return <main className="hub activity atlas fossils">
    <nav className="game-nav"><Link className="engins-link" to="/encyclopedie">‹ Encyclopédie</Link>
      {phase==='compare'?<button className="engins-link" onClick={()=>{setPhase('study');say(item.name);}}>‹ Fiche</button>:
        <Link className="engins-link" to="/">Accueil</Link>}
    </nav>
    <h1 ref={top}>{phase==='study'?item.name:phase==='compare'?'Je compare':'Les fossiles'}</h1>
    {!found?<><nav className="sites" aria-label="Choisis une fouille">
      {fossils.map((a,i)=><button key={a.id} aria-current={index===i?'step':undefined} aria-label={'Fouille '+(i+1)} onClick={()=>start(i)}>{i+1}</button>)}
    </nav>
      <div className="fauna-prompt" aria-live="polite">{message}<Replay text={message}/></div>
      {phase==='dig'?<>
        <Quarry key={index} item={item} finish={()=>{setPhase('find');say(item.clue+'. À qui appartient cet indice ?');}}/>
        <p className="fossil-intro">Un fossile est un reste ou une trace d’un être vivant d’autrefois, conservé par exemple dans une roche.</p>
      </>:<>
        <div className="specimen"><Trace id={item.id}/></div>
        <div className="find-owner">{options.map(a=><button key={a.id} data-id={a.id} onClick={()=>match(a)}>
          <Reconstruction item={a}/>{a.name}
        </button>)}</div>
        <button className="engins-link" onClick={()=>{setHint(true);say(traceText(item));}}>Indice</button>
      </>}
    </>:phase==='study'?<>
      <section className="fossil-notes">
        <article><Trace id={item.id}/><h2>On observe</h2><p>{item.seen}</p></article>
        <article><Reconstruction item={item}/><h2>On imagine</h2><p>{item.imagined}</p></article>
      </section>
      <div className="fauna-controls">
        <Replay text={message}/>
        <button className="engins-link" onClick={()=>compare(other)}>Comparer</button>
        <button className="engins-link" onClick={()=>start((index+1)%fossils.length)}>Autre fouille →</button>
      </div>
      <div className="fauna-observe"><Replay text={item.life}/>{item.life}</div>
      <details>
        <summary>En savoir plus</summary>
        <p>Les paléontologues comparent plusieurs fossiles pour reconstituer les animaux. Un seul indice ne suffit pas toujours à identifier une espèce.</p>
        <p>Ces dessins simplifient les fossiles. Les tailles et les dates sont des exemples arrondis.</p>
        <small>Pour les adultes · <i lang="la">{item.genus}</i> · Natural History Museum de Londres, collections de paléontologie.</small>
      </details>
      <Link to="/dinosaures" hash={'fossile-'+item.id} className="engins-link">Le voir en 3D →</Link>
    </>:<>
      <div className="fauna-prompt" aria-live="polite">{message}<Replay text={message}/></div>
      <section className="fossil-notes">
        {[item,other].map(a=><article key={a.id}>
          <button className="fossil-size" onClick={()=>say(a.name+'. Environ '+lengthText(a)+' de long. Il y a environ '+a.age+' millions d’années.')}>
            <Reconstruction item={a}/><strong>{a.name}</strong>
            <span>Environ {lengthText(a)}</span><i style={{width:100*a.size/Math.max(item.size,other.size)+'%'}}/>
            <span>{a.period}<br/>Il y a environ {a.age} millions d’années</span>
          </button>
        </article>)}
      </section>
      <p className="fossil-intro">Les bandes bleues comparent les longueurs. Les dessins sont agrandis pour voir les détails.</p>
      <nav className="other-fossils" aria-label="Changer le deuxième animal">
        {fossils.filter(a=>a!==item).map(a=><button key={a.id} aria-label={a.name} aria-pressed={a===other} onClick={()=>compare(a)}>
          <Reconstruction item={a}/>
        </button>)}
      </nav>
      <button className="engins-link" onClick={()=>start((index+1)%fossils.length)}>Autre fouille →</button>
    </>}
  </main>;
}
