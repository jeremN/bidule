import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {say} from '../components/Activity';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {read,save} from '../components/progress';
import {QuestionArt} from '../components/QuestionArt';
import {correctOrder,draftHint,eventOrder,phases,solution,storyStep,tales} from '../components/ce1French';

export const Route=createFileRoute('/ce1-francais')({
  head:()=>({meta:[{title:'Bidule · Français au CE1'}]}),
  validateSearch:(s:Record<string,unknown>):{recit:number}=>{
    const n=Number(s.recit);
    return {recit:Number.isInteger(n)&&tales[n-1]?n:1};
  },
  component:French
});

function French(){
  const {recit}=Route.useSearch();
  return <Reader key={recit} i={recit-1}/>;
}

function Reader({i}:{i:number}){
  useAtlasVoice();
  const key='ce1.fr.'+i;
  const tale=tales[i];
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  const [draft,write]=useState('');
  useEffect(()=>{
    const saved=storyStep(read(key));
    reach(saved);go(saved===5?0:saved);enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french ce-reader">
    <nav className="game-nav"><Link className="engins-link" to="/ce1" hash="francais">‹ Mon CE1</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?tale.title:'Français'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {phases.map((label,j)=><button key={j} aria-label={label} aria-current={step===j?'step':undefined}
        disabled={!loaded||j>best} onClick={()=>go(j)}>{j+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} i={i} step={step} success={success} next={()=>go(step+1)} draft={draft} write={write}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({i,step,success,next,draft,write}:{i:number;step:number;success:()=>void;next:()=>void;draft:string;write:(s:string)=>void}){
  const t=tales[i],quiz=step===0?t.literal:t.infer;
  const [done,finish]=useState(false);
  const [hint,help]=useState(false);
  const [message,tell]=useState('');
  const [count,advance]=useState(0);
  const [picks,pick]=useState(()=>t.fix.map((_,j)=>correctOrder(i,j)));
  const [review,recheck]=useState(false);
  const prompt=step<2?quiz.ask:step===2?'Touche les trois événements dans l’ordre du récit.':
    step===3?'Touche les étiquettes pour corriger la phrase.':t.imagine;
  const [open,expand]=useState(step<2);
  useEffect(()=>say(step===0?t.title+'. '+t.lines.join(' '):prompt),[step,t,prompt]);
  function explain(text:string){tell(text);say(text);}
  function win(text:string){
    finish(true);success();explain(text);
  }
  function change(text:string){write(text.slice(0,240));tell('');recheck(false);finish(false);}
  function download(){
    const file=new Blob([t.title+' — Ma suite\n\n'+draft.trim()+'\n'],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(file);
    const a=document.createElement('a');
    a.href=url;a.download='bidule-recit-'+(i+1)+'.txt';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function clue(){
    help(true);
    if(step<2){expand(true);explain(t.lines[quiz.line]);}
    else if(step===2)explain(t.events[count]);
    else if(step===3)explain(t.rule);
    else explain('Qui agit ? Que se passe-t-il ensuite ? Utilise les mots ou écris tes propres idées.');
  }
  return <section className="cp-sheet">
    <div className="ce-story">
      {step===0&&<QuestionArt id={t.art}/>}
      <div>
        <div className="ce-controls">
          <button onClick={()=>expand(!open)} aria-expanded={open}>{open?'Cacher le récit':'Relire le récit'}</button>
          <Replay text={t.lines.join(' ')}/>
        </div>
        {open&&<p>{t.lines.map((s,j)=><span key={j} className={hint&&step<2&&j===quiz.line?'proof':''}>{s} </span>)}</p>}
      </div>
    </div>
    <h2>{phases[step]}</h2>
    <div className="cp-order"><strong>{prompt}</strong><Replay text={prompt}/></div>
    {step<2&&<div className="ce-options">{quiz.answers.map((a,j)=>
      <button key={a} data-correct={done&&j===quiz.key} disabled={done} onClick={()=>{
        if(j===quiz.key){help(true);win(quiz.why);}
        else{clue();}
      }}>{a}</button>)}</div>}
    {step===2&&<div className="ce-options">{eventOrder(i).map(j=>
      <button key={j} data-correct={j<count} disabled={j<count} onClick={()=>{
        if(j!==count){explain('Cherche ce qui se passe avant.');return;}
        advance(count+1);tell('');help(false);
        if(count===2)win(t.events.join(' '));
      }}>{j<count?(j+1)+' · ':''}{t.events[j]}</button>)}</div>}
    {step===3&&<>
      <div className="block-tools ce-fix">{t.fix.map((pair,j)=>
        <button key={j} disabled={done} data-clue={hint&&picks[j]===1}
          onClick={()=>{pick(picks.map((v,k)=>k===j?(v===0?1:0):v));tell('');}}>{pair[picks[j]]}</button>)}</div>
      {!done&&<button className="engins-link" onClick={()=>picks.some(Boolean)?clue():win(solution(t)+' '+t.rule)}>Vérifier</button>}
    </>}
    {step===4&&<>
      {!review?<><textarea rows={3} maxLength={240} aria-label="Ma suite" value={draft} onChange={e=>change(e.target.value)}/>
        <div className="block-tools ce-words">{[...t.starts,...t.words,'.'].map(w=>
          <button key={w} onClick={()=>change(draft.trimEnd()+(draft.trim()&&w!=='.'?' ':'')+w)}>{w}</button>)}</div>
        <button className="engins-link" onClick={()=>{
          const issue=draftHint(draft);
          if(issue){explain(issue);return;}
          tell('');recheck(true);
        }}>Me relire</button></>:<>
        <p className="ce-copy">{draft}</p>
        <p>Lis à voix haute. Ta suite va-t-elle avec le récit ? As-tu vérifié les accords ?</p>
        <div className="block-tools">
          <button onClick={()=>change(draft)}>Modifier</button>
          <button onClick={download}>Télécharger</button>
          {!done&&<button onClick={()=>win('Tu as relu ta suite ! Partage-la avec un proche.')}>J’ai relu</button>}
        </div>
      </>}
      <p className="ce-notice">Le carnet garde ton étape. Pour garder ton texte, télécharge-le après relecture.</p>
    </>}
    <p role="status">{message}</p>
    {!done&&!review&&<button className="engins-link" onClick={clue}>Indice</button>}
    {done&&(step<4?<button className="engins-link" onClick={next}>Suite →</button>:
      i+1<tales.length?<Link className="engins-link" to="/ce1-francais" search={{recit:i+2}}>Récit suivant →</Link>:
        <Link className="engins-link" to="/ce1">Retour au CE1</Link>)}
  </section>;
}
