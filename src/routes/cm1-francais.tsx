import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {say} from '../components/Activity';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {read,save} from '../components/progress';
import {ReadingArt} from '../components/CMReadingArt';
import {stages,stories,writingHint,reviewItems,evidenceHint} from '../components/cm1French';
import {storyStep} from '../components/ce1French';

export const Route=createFileRoute('/cm1-francais')({
  head:()=>({meta:[{title:'Bidule · Français au CM1'}]}),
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
  const key='cm1.fr.'+i;
  const tale=stories[i];
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  const [first,remember]=useState('');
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
    <nav className="game-nav"><Link className="engins-link" to="/cm1" hash="francais">‹ Mon CM1</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?tale.title:'Français'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {stages.map((label,j)=><button key={j} aria-label={label} aria-current={step===j?'step':undefined}
        disabled={!loaded||(j===4?!!writingHint(draft):j>best)} onClick={()=>go(j)}>{j+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} i={i} step={step} success={success} next={()=>go(step+1)} back={()=>go(3)} draft={draft} write={write} first={first} remember={remember}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({i,step,success,next,back,draft,write,first,remember}:{i:number;step:number;success:()=>void;next:()=>void;back:()=>void;draft:string;first:string;remember:(s:string)=>void;write:(s:string)=>void}){
  const story=stories[i];
  const [message,tell]=useState('');
  const [done,finish]=useState(false);
  const [hint,help]=useState(false);
  const [selected,select]=useState<number[]>([]);
  const [open,expand]=useState(step<2);
  const [words,setWords]=useState(()=>story.parts.map((_,j)=>(i+j)%3!==1));
  const [checks,tick]=useState<boolean[]>([false,false,false]);
  const prompt=[story.ask,'Quels deux passages appuient cette interprétation ?',
    'Fais parler '+story.voice+' à la première personne. Touche les mots à modifier.',story.writing,'Lis ton paragraphe à voix haute. Vérifie chaque point.'][step];
  useEffect(()=>say(step===0?story.lines.join(' '):prompt),[story,prompt,step]);
  function explain(text:string){tell(text);say(text);}
  function win(text:string){finish(true);success();explain(text);}
  function clue(){
    help(true);
    if(step<2)expand(true);
    explain([story.hint,story.hint,story.rule,
      'Commence par le lieu ou le moment. Décris les deux indices avec « je », puis explique ce que tu ressens.'][step]);
  }
  function change(text:string){write(text.slice(0,900));tell('');}
  function download(){
    const file=new Blob([story.title+' — Mon texte\n\n'+draft.trim()+'\n'],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(file);
    const a=document.createElement('a');
    a.href=url;a.download='bidule-cm1-'+(i+1)+'.txt';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <section className="cp-sheet">
    {step!==1&&<div className="ce-story">
      {step===0&&<ReadingArt id={story.art}/>}
      <div>
        <div className="ce-controls"><button onClick={()=>expand(!open)} aria-expanded={open}>
          {open?'Cacher le récit':'Relire le récit'}</button><Replay text={story.lines.join(' ')}/></div>
        {open&&<p>{story.lines.map((s,j)=>
          <span key={j} className={step>=2&&story.proof.includes(j)?'proof':''}>{s} </span>)}</p>}
      </div>
    </div>}
    <h2>{stages[step]}</h2>
    <div className="cp-order"><strong>{prompt}</strong><Replay text={prompt}/></div>
    {step===0&&<div className="ce-options">{story.answers.map((answer,j)=>
      <button key={answer} disabled={done} data-correct={done&&j===story.key}
        onClick={()=>j===story.key?win('À toi de justifier cette lecture avec deux passages du récit.'):clue()}>{answer}</button>)}</div>}
    {step===1&&<>
      <p>{story.answers[story.key]}</p>
      <p aria-live="polite">{selected.length} sur 2 · Touche à nouveau pour retirer un passage.</p>
      <div className="ce-options ce-evidence cm-evidence">{story.lines.map((line,j)=>
        <button key={j} disabled={done} aria-pressed={selected.includes(j)} onClick={()=>{
          if(selected.includes(j))select(selected.filter(n=>n!==j));
          else if(selected.length<2)select([...selected,j]);
          else{explain('Retire un passage avant d’en choisir un autre.');return;}
          tell('');
        }}>{line}</button>)}</div>
      {!done&&<button className="engins-link" onClick={()=>{
        const issue=evidenceHint(story,selected);
        if(issue)explain(issue);else win(story.explanation);
      }}>Vérifier</button>}
    </>}
    {step===2&&<>
      <p>{story.original}</p>
      <div className="block-tools ce-fix">{story.parts.map((pair,j)=>
        <button key={j} disabled={done} data-clue={hint&&words[j]}
          onClick={()=>{setWords(words.map((w,k)=>k===j?!w:w));tell('');}}>{pair[Number(words[j])]}</button>)}</div>
      {!done&&<button className="engins-link" onClick={()=>words.some(Boolean)?clue():win(story.parts.map(pair=>pair[0]).join(' ')+' '+story.rule)}>Vérifier</button>}
    </>}
    {step===3&&<>
      <details className="cm-notes"><summary>Mes deux indices</summary>
        {story.proof.map(j=><p key={j}>{story.lines[j]}</p>)}</details>
      <p>Écris un paragraphe d’au moins trois phrases.</p>
      <textarea rows={6} maxLength={900} aria-label="Mon texte" value={draft} onChange={e=>change(e.target.value)}/>
      <button className="engins-link" onClick={()=>{
        const issue=writingHint(draft);
        if(issue)explain(issue);
        else{if(!first)remember(draft);next();}
      }}>Me relire</button>
    </>}
    {step===4&&<>
      {first&&first!==draft&&<details className="cm-notes"><summary>Comparer avec mon premier jet</summary>
        <p className="ce-copy">{first}</p></details>}
      <p className="ce-copy">{draft}</p>
      <div className="ce-options ce-review">{reviewItems(story).map((text,j)=>
        <button key={j} aria-pressed={checks[j]} disabled={done} onClick={()=>tick(checks.map((v,k)=>k===j?!v:v))}>
          {checks[j]?'✓ ':'○ '}{text}</button>)}</div>
      <div className="block-tools">
        <button onClick={()=>{if(!first)remember(draft);back();}}>Modifier</button>
        <button onClick={download}>Télécharger</button>
        {!done&&<button disabled={!checks.every(Boolean)} onClick={()=>win('Tu as relu ton texte. Montre-le à un proche pour discuter de tes choix.')}>J’ai relu</button>}
      </div>
    </>}
    {step>=3&&<p className="ce-notice">Seule ton étape est enregistrée. Télécharge ton texte avant de quitter cette page.</p>}
    <p role="status">{message}</p>
    {!done&&step<4&&<button className="engins-link" onClick={clue}>Indice</button>}
    {done&&(step<4?<button className="engins-link" onClick={next}>Suite →</button>:
      i+1<stories.length?<Link className="engins-link" to="/cm1-francais" search={{recit:i+2}}>Récit suivant →</Link>:
        <Link className="engins-link" to="/cm1">Retour au CM1</Link>)}
  </section>;
}
