import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {say} from '../components/Activity';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {read,save} from '../components/progress';
import {QuestionArt} from '../components/QuestionArt';
import {stages,stories,writingHint,reviewItems} from '../components/ce2French';
import {storyStep} from '../components/ce1French';

export const Route=createFileRoute('/ce2-francais')({
  head:()=>({meta:[{title:'Bidule · Français au CE2'}]}),
  validateSearch:(s:Record<string,unknown>):{recit:number}=>{
    const n=Number(s.recit);
    return {recit:Number.isInteger(n)&&stories[n-1]?n:1};
  },
  component:French
});

function French(){
  const {recit}=Route.useSearch();
  return <Reader key={recit} i={recit-1}/>;
}

function Reader({i}:{i:number}){
  useAtlasVoice();
  const key='ce2.fr.'+i;
  const tale=stories[i];
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  const [draft,write]=useState('');
  useEffect(()=>{
    const saved=storyStep(read(key));
    reach(saved);go(saved===5?0:Math.min(3,saved));enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french ce-reader">
    <nav className="game-nav"><Link className="engins-link" to="/ce2" hash="francais">‹ Mon CE2</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?tale.title:'Français'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {stages.map((label,j)=><button key={j} aria-label={label} aria-current={step===j?'step':undefined}
        disabled={!loaded||(j===4?!!writingHint(draft):j>best)} onClick={()=>go(j)}>{j+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} i={i} step={step} success={success} next={()=>go(step+1)} back={()=>go(3)} draft={draft} write={write}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({i,step,success,next,back,draft,write}:{i:number;step:number;success:()=>void;next:()=>void;back:()=>void;draft:string;write:(s:string)=>void}){
  const story=stories[i];
  const [message,tell]=useState('');
  const [done,finish]=useState(false);
  const [hint,help]=useState(false);
  const [open,expand]=useState(step<2);
  const [words,setWords]=useState(()=>story.plural.map((_,j)=>(i+j)%3!==1));
  const [checks,tick]=useState<boolean[]>([false,false,false]);
  const prompt=['Qui désigne « '+story.pronoun+' » dans la phrase surlignée ?',story.find,
    'Mets le sujet au pluriel. Change les étiquettes qui doivent suivre.',story.prompt,'Lis ton texte à voix haute. Vérifie chaque point.'][step];
  useEffect(()=>say(step===0?story.lines.join(' '):prompt),[story,prompt,step]);
  function explain(text:string){tell(text);say(text);}
  function win(text:string){finish(true);success();explain(text);}
  function clue(){
    help(true);
    if(step<2)expand(true);
    explain(['Remplace le pronom par chaque réponse et relis la phrase.',
      'Relis la phrase surlignée. Est-ce l’indice que tu cherches ?',story.rule,
      'Écris au moins deux phrases. Tu peux toucher les mots pour commencer.'][step]);
  }
  function change(text:string){write(text.slice(0,600));tell('');}
  function download(){
    const file=new Blob([story.title+' — Mon texte\n\n'+draft.trim()+'\n'],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(file);
    const a=document.createElement('a');
    a.href=url;a.download='bidule-ce2-'+(i+1)+'.txt';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <section className="cp-sheet">
    {step!==1&&<div className="ce-story">
      {step===0&&<QuestionArt id={story.art}/>}
      <div>
        <div className="ce-controls"><button onClick={()=>expand(!open)} aria-expanded={open}>
          {open?'Cacher le récit':'Relire le récit'}</button><Replay text={story.lines.join(' ')}/></div>
        {open&&<p>{story.lines.map((s,j)=>step===0&&j===story.at?
          <span className="proof" key={j}>{s.split(new RegExp('(\\b'+story.pronoun+'\\b)')).map((w,n)=>w===story.pronoun?<strong key={n}>{w}</strong>:w)} </span>:
          <span key={j}>{s} </span>)}</p>}
      </div>
    </div>}
    <h2>{stages[step]}</h2>
    <div className="cp-order"><strong>{prompt}</strong><Replay text={prompt}/></div>
    {step===0&&<div className="ce-options">{story.people.map((person,j)=>
      <button key={person} disabled={done} data-correct={done&&j===story.key}
        onClick={()=>j===story.key?win(story.why):clue()}>{person}</button>)}</div>}
    {step===1&&<>
      <p>Touche la phrase qui donne l’indice.</p>
      <div className="ce-options ce-evidence">{story.lines.map((line,j)=>
        <button key={j} disabled={done} data-clue={hint&&j===story.proof} data-correct={done&&j===story.proof}
          onClick={()=>j===story.proof?win(story.reason):explain('Cherche un indice plus précis dans une autre phrase.')}>{line}</button>)}</div>
    </>}
    {step===2&&<>
      <p>{story.single}</p>
      <div className="block-tools ce-fix">{story.plural.map((pair,j)=>
        <button key={j} disabled={done} data-clue={hint&&words[j]}
          onClick={()=>{setWords(words.map((w,k)=>k===j?!w:w));tell('');}}>{pair[Number(words[j])]}</button>)}</div>
      {!done&&<button className="engins-link" onClick={()=>words.some(Boolean)?clue():win(story.plural.map(pair=>pair[0]).join(' ')+' '+story.rule)}>Vérifier</button>}
    </>}
    {step===3&&<>
      <p>Écris au moins deux phrases.</p>
      <textarea rows={5} maxLength={600} aria-label="Mon texte" value={draft} onChange={e=>change(e.target.value)}/>
      <div className="block-tools ce-words">{story.starters.map(w=>
        <button key={w} onClick={()=>change(draft.trimEnd()+(draft.trim()?' ':'')+w+' ')}>{w}</button>)}</div>
      <button className="engins-link" onClick={()=>{
        const issue=writingHint(draft);
        if(issue)explain(issue);
        else next();
      }}>Me relire</button>
    </>}
    {step===4&&<>
      <p className="ce-copy">{draft}</p>
      <div className="ce-options ce-review">{reviewItems(story).map((text,j)=>
        <button key={j} aria-pressed={checks[j]} disabled={done} onClick={()=>tick(checks.map((v,k)=>k===j?!v:v))}>
          {checks[j]?'✓ ':'○ '}{text}</button>)}</div>
      <div className="block-tools">
        <button onClick={back}>Modifier</button>
        <button onClick={download}>Télécharger</button>
        {!done&&<button disabled={!checks.every(Boolean)} onClick={()=>win('Tu as relu ton texte. Montre-le à un proche pour discuter de tes choix.')}>J’ai relu</button>}
      </div>
    </>}
    {step>=3&&<p className="ce-notice">Le carnet garde ton étape. Pour garder ton texte, télécharge-le après relecture.</p>}
    <p role="status">{message}</p>
    {!done&&step<4&&<button className="engins-link" onClick={clue}>Indice</button>}
    {done&&(step<4?<button className="engins-link" onClick={next}>Suite →</button>:
      i+1<stories.length?<Link className="engins-link" to="/ce2-francais" search={{recit:i+2}}>Récit suivant →</Link>:
        <Link className="engins-link" to="/ce2">Retour au CE2</Link>)}
  </section>;
}
