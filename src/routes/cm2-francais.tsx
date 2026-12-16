import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState,useRef} from 'react';
import {say} from '../components/Activity';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {read,save} from '../components/progress';
import {DossierArt} from '../components/DossierArt';
import {stages,stories,fields,checks,quote,draftIssue,essay} from '../components/cm2French';
import {storyStep} from '../components/ce1French';

export const Route=createFileRoute('/cm2-francais')({
  head:()=>({meta:[{title:'Bidule · Français au CM2'}]}),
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
  const key='cm2.fr.'+i;
  const tale=stories[i];
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  const [first,remember]=useState('');
  const [draft,write]=useState(()=>fields.map(()=>''));
  useEffect(()=>{
    const saved=storyStep(read(key));
    reach(saved);go(saved===5?0:Math.min(3,saved));enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french ce-reader">
    <nav className="game-nav"><Link className="engins-link" to="/cm2" hash="francais">‹ Mon CM2</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?tale.title:'Français'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {stages.map((label,j)=><button key={j} aria-label={label} aria-current={step===j?'step':undefined}
        disabled={!loaded||(j===4?!!draftIssue(draft):j>best)} onClick={()=>go(j)}>{j+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} i={i} step={step} success={success} next={()=>go(step+1)} back={()=>go(3)} draft={draft} write={write} first={first} remember={remember}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({i,step,success,next,back,draft,write,first,remember}:{i:number;step:number;success:()=>void;next:()=>void;back:()=>void;draft:string[];first:string;remember:(s:string)=>void;write:(s:string[])=>void}){
  const story=stories[i];
  const heading=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    if(step>0){
      heading.current?.focus({preventScroll:true});
      heading.current?.scrollIntoView({block:'start'});
    }
  },[step]);
  const [message,tell]=useState('');
  const [done,finish]=useState(false);
  const [checked,mark]=useState(()=>checks.map(()=>false));
  const [selected,select]=useState([-1,-1]);
  const [open,expand]=useState(step<3);
  const quiz=step===0?story.shared:story.contrast;
  const text=essay(story,draft);
  const prompt=['Quel fait les deux textes rapportent-ils ?','Comment les points de vue diffèrent-ils ?',
    'Sélectionne dans chaque texte la phrase qui répond à la consigne.',story.issue,'Relis ton avis et vérifie chaque point.'][step];
  function explain(s:string){tell(s);say(s);}
  function win(s:string){finish(true);success();explain(s);}
  function verify(){
    const n=selected.findIndex((v,j)=>v!==story.docs[j].quote);
    if(n===-1)win('Tes deux citations sont prêtes. Tu pourras les retrouver pendant la rédaction.');
    else explain('Texte '+(n?'B':'A')+' · '+(selected[n]===-1?'Choisis un passage.':'Cherche un passage plus précis.')+' '+story.search[n]);
  }
  function download(){
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url;a.download='bidule-cm2-'+(i+1)+'.txt';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <section className="cp-sheet">
    {step===0&&<div className="cm-cover"><DossierArt id={story.art}/></div>}
    <h2 ref={heading} className="cm-step-title" tabIndex={-1}>{stages[step]}</h2>
    <div className="cp-order"><strong>{prompt}</strong><Replay text={prompt}/></div>
    {step!==2&&<div className="ce-controls"><button aria-expanded={open} onClick={()=>expand(!open)}>
      {open?'Masquer les textes':'Relire les textes'}</button></div>}
    {open&&<>
      <p className="ce-notice">Deux textes imaginaires pour cette enquête.</p>
      <div className="cm-docs">{story.docs.map(({author,lines,quote:proof},j)=>
        <article key={author}>
          <div className="cp-order"><strong>Texte {j?'B':'A'} · {author}</strong><Replay text={lines.join(' ')}/></div>
          {step===2?<><strong>{story.search[j]}</strong>
            <div className="ce-options ce-evidence cm-evidence">{lines.map((s,k)=>
              <button key={k} aria-pressed={selected[j]===k} disabled={done}
                onClick={()=>{select(selected.map((v,n)=>n===j?(v===k?-1:k):v));tell('');}}>{s}</button>)}</div></>:
            <p>{lines.map((s,k)=><span key={k} className={step>2&&proof===k?'cm-proof':''}>{s} </span>)}</p>}
        </article>)}</div>
    </>}
    {step<2&&<div className="ce-options">{quiz.answers.map((answer,n)=>
      <button key={answer} disabled={done} data-correct={done&&n===quiz.key}
        onClick={()=>{if(n===quiz.key)win(step?'Justifie cette comparaison avec une citation de chaque texte.':'Ces deux sources confirment ce point.');else{expand(true);explain(quiz.hint);}}}>{answer}</button>)}</div>}
    {step===2&&!done&&<button className="engins-link" onClick={verify}>Vérifier</button>}
    {step===3&&<>
      <p>Écris une phrase ou plus par partie. Les citations seront ajoutées à ton avis.</p>
      {fields.map((label,j)=><div className="cm-part" data-source={j} key={label}>
        {(j===1||j===2)&&<blockquote>{quote(story,j-1)}</blockquote>}
        <label>{label}<textarea rows={3} maxLength={600} value={draft[j]} onChange={e=>{
          write(draft.map((s,k)=>k===j?e.target.value:s));tell('');
        }}/></label>
        {message.startsWith(label+' ·')&&<p className="cm-field-help">{message}</p>}
      </div>)}
      <button className="engins-link" onClick={()=>{
        const error=draftIssue(draft);
        if(error){
          explain(error);
          const j=fields.findIndex(label=>error.startsWith(label+' ·'));
          const field=heading.current?.closest('section')?.querySelectorAll('textarea')[j];
          field?.focus({preventScroll:true});
          field?.scrollIntoView({block:'center'});
        }
        else{if(!first)remember(text);next();}
      }}>Me relire</button>
    </>}
    {step===4&&<>
      {first&&first!==text&&<details className="cm-notes"><summary>Comparer avec mon premier jet</summary>
        <p className="ce-copy">{first}</p></details>}
      <p className="ce-copy">{text}</p>
      <div className="ce-options ce-review">{checks.map((s,j)=>
        <button key={s} disabled={done} aria-pressed={checked[j]} onClick={()=>mark(checked.map((v,n)=>n===j?!v:v))}>
          {checked[j]?'✓ ':'○ '}{s}</button>)}</div>
      <div className="block-tools">
        <button onClick={()=>{if(!first)remember(text);back();}}>Modifier</button>
        <button onClick={download}>Télécharger</button>
        {!done&&<button disabled={!checked.every(Boolean)} onClick={()=>win('Présente ton avis à un proche. Quelle objection pourrait-il faire ?')}>J’ai relu</button>}
      </div>
    </>}
    {step>=3&&<p className="ce-notice">Le carnet garde ton étape. Télécharge ton avis avant de quitter ce dossier.</p>}
    <p role="status">{message}</p>
    {!done&&step<2&&<button className="engins-link" onClick={()=>{expand(true);explain(quiz.hint);}}>Indice</button>}
    {done&&(step<4?<button className="engins-link" onClick={next}>Suite →</button>:
      i+1<stories.length?<Link className="engins-link" to="/cm2-francais" search={{recit:i+2}}>Dossier suivant →</Link>:
        <Link className="engins-link" to="/cm2">Retour au CM2</Link>)}
  </section>;
}
