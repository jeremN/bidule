import {createFileRoute,Link} from '@tanstack/react-router';
import {useState,useEffect} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {Sign} from '../components/FireflyArt';
import {subjects,series,chats,motifs,needed,rules,repeatStrip,validStrip,discoveryStep,families} from "../components/ce1Discovery";
import {Observation} from "../components/CEFieldArt";
import {EnglishArt} from "../components/EnglishArt";

export const Route=createFileRoute('/ce1-decouverte')({
  head:()=>({meta:[{title:'Bidule · Découverte du monde au CE1'}]}),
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
  const key='ce1.world.'+topic;
  const title=subjects[topic];
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    const saved=discoveryStep(read(key));
    reach(saved);go(saved===4?0:saved);enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french field-trip">
    <nav className="game-nav"><Link className="engins-link" to="/ce1" hash="monde">‹ Mon CE1</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?title:'Découverte du monde'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {rules.map((_,i)=><button key={i} aria-label={'Étape '+(i+1)} aria-current={step===i?'step':undefined}
        disabled={!loaded||i>best} onClick={()=>go(i)}>{i+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} topic={topic} step={step} success={success} next={()=>go(step+1)}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({topic,step,success,next}:{topic:number;step:number;success:()=>void;next:()=>void}){
  const [done,finish]=useState(false);
  const [message,tell]=useState('');
  const [picks,set]=useState<number[]>([]);
  const [zoom,focus]=useState(-1);
  const [reverse,swap]=useState(false);
  const item=series[topic],probe=item?.probes[step-1],chat=chats[step];
  const count=needed(step),rule=rules[step],palette=picks.slice(0,count);
  const copying=picks.length>=count;
  const strip=repeatStrip(step,palette);
  const key='ce1.strip.'+step;
  const [saved,keep]=useState(()=>read(key)||'');
  const reply=chat.replies[chat.correct];
  const ask=item?(probe?.ask||'Touche les dessins du plus ancien au plus récent.'):
    topic===3?(reverse?reply:chat.ask):
    done?'Votre frise':copying?'À ton partenaire de recopier le motif.':'Joueur '+(picks.length%2+1)+', choisis un symbole.';
  const hint=item?(probe?.hint||'Compare les dates ou les heures sous les images.'):
    topic===3?chat.translation:copying?'Regarde la case en pointillé. Cherche le même symbole juste au-dessus.':'Proposez chacun un symbole à tour de rôle.';
  function win(text:string){finish(true);tell(text);success();}
  function add(n:number){
    const sequence=[...picks,n];
    if(item){
      if(n!==picks.length){tell(hint);return;}
      if(sequence.length===3)win('Les trois dessins sont dans l’ordre. Touche-les pour les regarder de près.');
      else tell(item.notes[n]);
    }else{
      if(copying&&strip[picks.length-count]!==n){tell(hint);return;}
      tell('');
      if(sequence.length===count+rule.length){
        const code=palette.join('');
        if(save(key,code)){keep(code);win('Votre frise est prête ! Vous pouvez maintenant échanger les rôles.');}
        else win('Frise terminée. Mémoire pleine, elle reste sur cette page.');
      }
    }
    set(sequence);
  }
  function undo(){set(picks.slice(0,-1));tell('');}
  const options=probe?.answers||(reverse?[0,1,2].map(offset=>chats[(step+offset-step%3+4)%4].ask):chat.replies);
  function choose(text:string){
    if(probe){
      if(text===probe.answers[probe.key])win(probe.why);
      else tell(hint);
    }else{
      say(text,'en-GB');
      if(text!==(reverse?chat.ask:reply))tell(hint);
      else if(!reverse){swap(true);tell('');}
      else win(chat.translation);
    }
  }
  function row(values:number[],active=-1){
    return <div className="ce-strip">{values.map((n,i)=><span key={i} data-active={active===i} role="img" aria-label={motifs[n]||'Case vide'}>
      {n!=null?<Sign n={n}/>:i===active?'?':''}</span>)}</div>;
  }
  return <section className="cp-sheet">
    {topic===3&&<><div className="cp-picture"><EnglishArt game={chat.game} index={chat.index}/></div>
      <p>{done?'Rejouez le dialogue à deux.':reverse?'À toi de poser la question.':'Réponds pour le personnage.'}</p></>}
    <div className="cp-sentence" lang={topic===3?'en':'fr'}>
      {done&&topic===3?chat.ask:ask}<Replay text={done&&topic===3?chat.ask:ask} lang={topic===3?'en-GB':undefined}/>
    </div>
    {item&&<>
      <div className="ce-timeline">{(probe||done?[0,1,2]:item.shuffle).map(n=>
        <button key={n} aria-label={item.dates[n]} aria-pressed={probe||done?zoom===n:picks.includes(n)}
          disabled={!probe&&!done&&picks.includes(n)} onClick={()=>probe||done?focus(zoom===n?-1:n):add(n)}>
          <Observation topic={topic} at={n}/>{item.dates[n]}
          {!probe&&!done&&picks.includes(n)&&<b>{picks.indexOf(n)+1}</b>}
        </button>)}</div>
      {zoom>=0&&<div className="cp-picture ce-zoom"><Observation topic={topic} at={zoom}/><p>{item.dates[zoom]} · {item.notes[zoom]}</p></div>}
    </>}
    {topic===4&&<>
      {row(strip.slice(0,rule.length))}
      {copying&&row(rule.map((_,i)=>picks[count+i]),picks.length-count)}
      {!done&&<div className="ce-symbols">{motifs.map((title,n)=>
        <button key={n} aria-label={title} disabled={!copying&&palette.includes(n)} onClick={()=>add(n)}><Sign n={n}/></button>)}</div>}
      {!done&&validStrip(step,saved)&&<details><summary>Votre dernière frise</summary>{row(repeatStrip(step,[...saved].map(Number)))}</details>}
    </>}
    {!done&&(probe||topic===3)&&<div className="ce-options" lang={probe?'fr':'en'}>{options.map(text=>
      <button key={text} onClick={()=>choose(text)}>{text}</button>)}</div>}
    {done&&topic===3&&<div className="cp-sentence" lang="en">{reply}<Replay text={reply} lang="en-GB"/></div>}
    <p role="status">{message}</p>
    {done&&step===3&&<p>À faire ensemble · {families[topic]}</p>}
    <div className="block-tools">
      {!done&&<><button onClick={()=>tell(hint)}>Indice</button>
        {picks.length>0&&<button onClick={undo}>Annuler</button>}</>}
      {done&&(step<3?<button type="submit" onClick={next}>Suite →</button>:topic<4?
        <Link className="engins-link" to="/ce1-decouverte" search={{theme:topic+2}}>Thème suivant →</Link>:
        <Link className="engins-link" to="/ce1" hash="monde">Retour au CE1</Link>)}
    </div>
  </section>;
}
