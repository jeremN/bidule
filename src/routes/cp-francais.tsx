import { createFileRoute,Link } from '@tanstack/react-router';
import { useState,useEffect } from 'react';
import { say } from '../components/Activity';
import { Replay,useAtlasVoice } from '../components/Atlas';
import { WordArt } from '../components/UpperArt';
import { read,save } from '../components/progress';
import { addTile,frenchStep,readings,review,stages,textFor,units } from '../components/cpFrench';

export const Route=createFileRoute('/cp-francais')({
  head:()=>({meta:[{title:'Bidule · Français au CP'}]}),
  validateSearch:(s:Record<string,unknown>):{lecon:number}=>{
    const n=Number(s.lecon);
    return {lecon:Number.isInteger(n)&&readings[n-1]?n:1};
  },
  component:French
});

function French(){
  const {lecon}=Route.useSearch();
  return <Lesson key={lecon} i={lecon-1}/>;
}

function Lesson({i}:{i:number}){
  useAtlasVoice();
  const key='cp.fr.'+i;
  const [stage,go]=useState(0);
  const [best,reach]=useState(0);
  const [ready,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    const saved=frenchStep(read(key));
    reach(saved);go(saved===5?0:saved);enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,stage+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french">
    <nav className="game-nav"><Link className="engins-link" to="/cp">‹ Mon CP</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{ready?(i+1)+' · '+stages[stage]:'Français'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {stages.map((s,n)=><button key={s} aria-label={s} aria-current={stage===n?'step':undefined}
        disabled={!ready||n>best} onClick={()=>go(n)}>{n+1}</button>)}
    </nav>
    {ready&&<Exercise key={stage} i={i} stage={stage} success={success} next={()=>go(stage+1)}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({i,stage,success,next}:{i:number;stage:number;success:()=>void;next:()=>void}){
  const lesson=readings[i];
  const {word,other,bank,cue,line,question,verb,past}=lesson;
  const [input,type]=useState('');
  const [message,tell]=useState('');
  const [model,show]=useState(false);
  const [done,finish]=useState(false);
  const [blended,blend]=useState(false);
  const [part,pick]=useState(0);
  const [active,focus]=useState('');
  const sentence=stage===4,writing=stage>=3;
  const target=sentence?line:word;
  const labels=units(word);
  const names=line.slice(0,-1).split(' ');
  const tiles=sentence?[names[2],names[0],names[3],names[1],'.']:
    Array.from(new Set([...word,...other,'e'])).sort();
  const lines=textFor(i);
  const prompt=[
    blended?'Compose le mot '+word+' avec les syllabes.':'Quelle voyelle complète la première syllabe de '+word+' ?',
    'Lis les deux phrases. '+question,
    'Touche le verbe. Quel mot change quand on raconte la scène au passé ?',
    'Écris le mot qui correspond au dessin.',
    'Lis la phrase, cache-la puis réécris-la.'
  ][stage];
  const [reading,preview]=useState(sentence);
  useEffect(()=>say(prompt),[prompt]);
  function explain(text:string){tell(text);say(text);}
  function win(text:string){
    if(done)return;
    finish(true);success();explain(text);
  }
  function change(text:string){
    type(text.slice(0,75));tell('');show(false);
  }
  function check(){
    const result=review(input,target);
    if(result){explain(result);return;}
    win(sentence?'Ta phrase commence par une majuscule et se termine par un point. Relis-la à voix haute.':'Tu as écrit '+word+' !');
  }
  const clues=[cue+' Puis écoute le mot entier. '+word+'.',
    'Cherche le prénom '+names[0]+'. Relis sa phrase.',
    'Compare avec cette phrase. '+past,
    'Regarde le modèle puis cache-le pour essayer.',
    'Compare avec le modèle. Vérifie la majuscule, les espaces et le point.'];
  return <section className="cp-sheet">
    <div className="cp-order"><strong>{prompt}</strong><Replay text={prompt}/></div>
    {(stage===0||stage===3)&&<div className="cp-picture"><WordArt word={word}/><Replay text={word}/></div>}
    {stage===0&&!blended&&<>
      <div className="cp-slots"><span>{word[0]}</span> + <span>?</span></div>
      <div className="block-tools cp-tiles">{['a','é','i','o','u'].map(v=>
        <button key={v} data-clue={model&&v===word[1]} onClick={()=>{
          if(v!==word[1]){explain(cue);return;}
          tell('');show(false);blend(true);
        }}>{v}</button>)}</div>
    </>}
    {stage===0&&blended&&<>
      <div className="cp-blend">{word[0]} + {word[1]} → {labels[0]}<Replay text={cue}/></div>
      <div className="cp-slots">{labels.map((s,n)=><span key={n}>{n<part?s:'…'}</span>)}</div>
      {!done&&<div className="block-tools cp-tiles">{bank.map(s=>
        <button key={s} data-clue={model&&labels[part]===s} onClick={()=>{
          if(s!==labels[part]){explain(part===0?cue:'Écoute la suite du mot. '+word+'.');return;}
          pick(part+1);show(false);tell('');
          if(part+1===labels.length)win('Tu as composé le mot '+word+' !');
          else say(s);
        }}>{s}</button>)}</div>}
    </>}
    {stage===1&&<>
      {lines.map((l,n)=><div className="cp-sentence" key={l}>
        <div>{l.split(' ').map((w,j)=><button key={j} className={active===n+'-'+j?'heard':''}
          onClick={()=>{focus(n+'-'+j);say(w);}}>{w}</button>)}</div><Replay text={l}/>
      </div>)}
      <div className="cp-choices">{(i%2?[word,other]:[other,word]).map(w=>
        <button key={w} aria-label={w} disabled={done} data-correct={done&&w===word}
          onClick={()=>w===word?win(line):explain('Relis la phrase de '+names[0]+'.')}><WordArt word={w}/></button>)}</div>
    </>}
    {stage===2&&<>
      <div className="cp-sentence"><div>{names.map((w,j)=>
        <button key={j} disabled={done} data-correct={done&&w===verb} onClick={()=>{
          if(w===verb)win('Le verbe est « '+verb+' ». '+past);
          else{show(true);explain('Compare les deux phrases. Quel mot a changé ?');}
        }}>{w}</button>)}.</div><Replay text={line}/></div>
      {(model||done)&&<div className="cp-example">{past}</div>}
    </>}
    {writing&&<>
      {(reading||model||done)&&<div className="cp-example">{target}<Replay text={target}/></div>}
      {reading?<button className="engins-link" onClick={()=>{preview(false);say(line);}}>Cacher et écrire</button>:
        !done&&<form onSubmit={e=>{e.preventDefault();check();}}>
          <input value={input} aria-label={sentence?'Ma phrase':'Mon mot'} autoComplete="off" autoCorrect="off" autoCapitalize="off"
            spellCheck={false} onChange={e=>change(e.target.value)}/>
          <div className="block-tools cp-tiles">{tiles.map(t=>
            <button type="button" key={t} onClick={()=>{change(addTile(input,t,sentence));if(t!=='.')say(t);}}>{t}</button>)}</div>
          <div className="block-tools">
            <button type="button" disabled={!input} onClick={()=>change(input.slice(0,-1))}>Effacer</button>
            <button type="submit">Vérifier</button>
          </div>
        </form>}
    </>}
    <p role="status">{message}</p>
    {!done&&!reading&&<button className="engins-link" onClick={()=>{
      show(!model);
      if(!model)explain(clues[stage]);else tell('');
    }}>{model?'Masquer':'Indice'}</button>}
    {done&&(!sentence?<button className="engins-link" onClick={next}>Suite →</button>:<>
      <p>Sur papier, recopie la phrase puis remplace le prénom par le tien. Relis-la à un proche.</p>
      {i+1<readings.length?<Link className="engins-link" to="/cp-francais" search={{lecon:i+2}}>Leçon suivante →</Link>:
        <Link className="engins-link" to="/cp">Retour au CP</Link>}
    </>)}
  </section>;
}
