import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {StockPicture,OrchardArt} from '../components/OrchardArt';
import {advice,allowed,choices,describe,equation,mathStep,move,moves,problems,quantity,ready,total,tracks,type Stock} from '../components/cpMaths';

export const Route=createFileRoute('/cp-maths')({
  head:()=>({meta:[{title:'Bidule · Maths au CP'}]}),
  validateSearch:(s:Record<string,unknown>):{atelier:number}=>{
    const n=Number(s.atelier);
    return {atelier:Number.isInteger(n)&&tracks[n-1]?n:1};
  },
  component:Maths
});

function Maths(){
  const {atelier}=Route.useSearch();
  return <Lesson key={atelier} track={atelier-1}/>;
}

function Lesson({track}:{track:number}){
  useAtlasVoice();
  const key='cp.math.'+track;
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    const saved=mathStep(read(key));
    reach(saved);go(saved===5?0:saved);enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french orchard">
    <nav className="game-nav"><Link className="engins-link" to="/cp" hash="maths">‹ Mon CP</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?tracks[track]:'Mathématiques'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {problems[track].map((_,i)=><button key={i} aria-label={'Exercice '+(i+1)} aria-current={step===i?'step':undefined}
        disabled={!loaded||i>best} onClick={()=>go(i)}>{i+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} track={track} step={step} success={success} next={()=>go(step+1)}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({track,step,success,next}:{track:number;step:number;success:()=>void;next:()=>void}){
  const task=problems[track][step];
  const [history,update]=useState<Stock[]>([task.stock]);
  const [operation,choose]=useState(!task.story);
  const [message,tell]=useState('');
  const [guide,help]=useState(false);
  const [done,finish]=useState(false);
  const stock=history.at(-1)!;
  const packed=ready(task,stock);
  const suggested=advice(task,stock);
  const diff=total(stock)-total(task.stock);
  const status=packed?'Choisis le nombre de pommes.':suggested===4?'Tu peux grouper dix pommes.':
    suggested===5?'Défais une caisse pour retirer des pommes.':
    track>=2?(diff?'Déjà '+(diff>0?'ajouté':'retiré')+' · '+Math.abs(diff)+' sur '+Math.abs(task.change):task.prompt):
    'Une caisse vaut dix pommes.';
  useEffect(()=>say(task.prompt),[task]);
  function explain(text:string){tell(text);say(text);}
  function apply(i:number){
    const s=move(stock,i);
    if(!s||!allowed(track,task,stock,i))return;
    update([...history,s]);help(false);tell('');
    if(i===4||i===5){
      const line=i===4?'Dix unités forment une dizaine.':'Une dizaine vaut dix unités.';
      say(line+(ready(task,s)?' Combien de pommes y a-t-il ?':''));
    }
    else if(ready(task,s))say('Combien de pommes y a-t-il ?');
  }
  function answer(n:number){
    if(n!==task.goal){explain('Compte dix par caisse puis ajoute les pommes seules.');return;}
    finish(true);success();
    explain(describe(stock)+', cela fait '+n+' pommes.'+(n===100?' Dix dizaines forment une centaine !':''));
  }
  function hint(){
    help(true);
    explain(!operation?task.help:packed?'Compte les dizaines, puis les unités.':
      suggested===4?'Mets dix pommes dans une caisse.':suggested===5?'Transforme une caisse en dix pommes seules.':
      track===1?task.help+' Essaie le bouton '+moves[suggested]+'.':'Essaie le bouton '+moves[suggested]+'.');
  }
  return <section className="cp-sheet">
    <div className="cp-order"><strong>{task.prompt}</strong><Replay text={task.prompt}/></div>
    {!operation?<div className="orchard-story">
      <OrchardArt track={track}/>
      <p>Pour trouver la réponse, je vais…</p>
      <div className="block-tools">{[1,-1].map(sign=><button key={sign} onClick={()=>{
        if(Math.sign(task.change)!==sign){explain(task.help);return;}
        choose(true);tell('');help(false);say('À toi de manipuler les pommes !');
      }}>{sign===1?'Ajouter':'Retirer'}</button>)}</div>
    </div>:<>
      {track>=2&&<div className="cp-equation">{equation(task)} = {done?task.goal:'?'}</div>}
      <div className="stock-labels"><b>{quantity(stock.tens,'dizaine')}</b><b>{quantity(stock.ones,'unité')}</b></div>
      <StockPicture stock={stock} capacity={Math.max(task.stock.tens,Math.floor(task.goal/10))}/>
      {!done&&<>
        {!packed&&<div className="apple-tools">
          {moves.map((label,i)=>{
            if(i<4&&(track===0||(track!==1&&((task.change>0)!==(i<2)))))return null;
            return <button key={label} aria-label={label} disabled={!allowed(track,task,stock,i)}
              data-clue={guide&&suggested===i} onClick={()=>apply(i)}>
              {['+ 10','+ 1','− 10','− 1','Grouper','Défaire'][i]}
            </button>;
          })}
        </div>}
        {packed&&<div className="block-tools cp-tiles">{choices(task.goal).map(n=>
          <button key={n} onClick={()=>answer(n)}>{n}</button>)}</div>}
      </>}
    </>}
    <p role="status">{message||(operation?status:'')}</p>
    {!done?<div className="block-tools">
      <button onClick={hint}>Indice</button>
      {operation&&<button disabled={history.length===1} onClick={()=>{update(history.slice(0,-1));tell('');help(false);}}>Annuler</button>}
      {operation&&<button onClick={()=>{update([task.stock]);tell('');help(false);choose(!task.story);}}>Repartir</button>}
    </div>:step<4?<button className="engins-link" onClick={next}>Suite →</button>:
      <><p>Sur la table, fais des groupes de dix avec des objets et explique ton calcul à un proche.</p>
        {track<3?<Link className="engins-link" to="/cp-maths" search={{atelier:track+2}}>Atelier suivant →</Link>:
          <Link className="engins-link" to="/cp" hash="maths">Retour au CP</Link>}</>}
  </section>;
}
