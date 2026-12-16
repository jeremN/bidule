import { createFileRoute,Link } from '@tanstack/react-router';
import { useState,useEffect } from 'react';
import { Replay,useAtlasVoice } from '../components/Atlas';
import { say } from '../components/Activity';
import { read,save } from '../components/progress';
import { Glow,Sign } from '../components/FireflyArt';
import { describeCell,crossing,lights,puzzle,modes,sky,meadow } from '../components/fireflies';

export const Route=createFileRoute('/lucioles')({
  head:()=>({meta:[{title:'Bidule · Les lucioles'}]}),
  validateSearch:(s:Record<string,unknown>):{taille?:number}=>[2,3,4].includes(Number(s.taille))?{taille:Number(s.taille)}:{},
  component:Workshop
});

function Workshop(){
  const {taille}=Route.useSearch();
  const [size,resize]=useState(taille||2);
  const [mode,pick]=useState(taille?2:0);
  useAtlasVoice();
  return <main className="hub studio builder lanterns">
    <nav className="game-nav"><Link className="engins-link" to="/ateliers">‹ Ateliers</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Les lucioles</h1>
    <div className="block-tools">{modes.map((name,i)=>
      <button key={name} aria-pressed={i===mode} onClick={()=>pick(i)}>{name}</button>)}</div>
    <Field key={mode+'-'+size} mode={mode} size={size} resize={resize}/>
  </main>;
}

function Field({mode,size,resize}:{mode:number;size:number;resize:(n:number)=>void}){
  const key='lights.'+size;
  const [targets,place]=useState<number[]>([]);
  const [found,mark]=useState<number[]>([]);
  const [stage,setStage]=useState<'edit'|'look'|'find'>(mode===2?'edit':mode===1?'look':'find');
  const [hint,help]=useState(false);
  const [miss,mistake]=useState(-1);
  const [ready,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    place(mode===2?lights(read(key),size):puzzle(size));
    enable(true);
  },[mode,key,size]);
  const editing=stage==='edit',looking=stage==='look',logic=mode===0;
  const visible=stage==='find'?found:targets;
  const rest=targets.filter(n=>!found.includes(n));
  const done=ready&&stage==='find'&&!rest.length;
  const target=rest[0]??0;
  const clue=describeCell(target,size);
  const prompt=!ready?'':editing?'Allume les lucioles que tu veux. Puis montre ta grille à un proche.':
    looking?'Regarde bien les lucioles. Quand tu es prêt, touche « Cacher ».':
    done?'Bravo ! Tu as retrouvé toutes les lucioles !':
    hint?'Suis les deux bandes jusqu’au croisement.':
    logic?(miss===-1?'':crossing(miss,target,size).row?'Bonne ligne ! ':crossing(miss,target,size).column?'Bonne colonne ! ':'Regarde les deux dessins. ')+
      'Trouve la case où se croisent '+clue+'.':
    (miss===-1?'':'Essaie une autre case. ')+'Retrouve les lucioles cachées.';
  useEffect(()=>{if(prompt)say(prompt);},[prompt]);
  function clear(){help(false);mistake(-1);}
  function choose(n:number){
    if(editing){
      const next=targets.includes(n)?targets.filter(t=>t!==n):[...targets,n];
      place(next);warn(!save(key,JSON.stringify(next)));return;
    }
    if(found.includes(n)||looking||done)return;
    if(logic?n!==target:!rest.includes(n)){mistake(n);return;}
    clear();mark([...found,n]);
  }
  function again(){
    clear();mark([]);
    if(mode===2){setStage('edit');return;}
    place(puzzle(size,targets));setStage(logic?'find':'look');
  }
  return <div className="block-workbench">
    <div>
      <div className="fly-clue">
        {logic&&!done&&ready?<><Sign n={4+Math.floor(target/size)}/><b>+</b><Sign n={target%size}/></>:
          <><Glow/><b>{visible.length}{!editing&&' / '+targets.length}</b></>}
        <Replay text={prompt}/>
      </div>
      <div className="fly-board" style={{gridTemplateColumns:'repeat('+(size+1)+',1fr)'}}>
        <span/>
        {sky.slice(0,size).map((label,i)=><span key={label} data-lit={hint&&i===target%size}><Sign n={i}/></span>)}
        {meadow.slice(0,size).map((label,y)=><div className="fly-row" key={label}>
          <span data-lit={hint&&y===Math.floor(target/size)}><Sign n={y+4}/></span>
          {sky.slice(0,size).map((s,x)=>{
            const n=y*size+x,on=visible.includes(n),match=crossing(n,target,size);
            return <button key={s} disabled={!ready||looking||done} aria-label={describeCell(n,size)} aria-pressed={on}
              data-lit={hint&&(match.row||match.column)} data-miss={miss===n} onClick={()=>choose(n)}>
              {on?<Glow/>:miss===n?'?':<i/>}
            </button>;
          })}
        </div>)}
      </div>
    </div>
    <div>
      <p role="status">{prompt}</p>
      <div className="block-tools">
        {editing?<button disabled={!targets.length} onClick={()=>{mark([]);setStage('look');}}>Défier un proche</button>:
          looking?<button onClick={()=>setStage('find')}>Cacher</button>:
          done?<button onClick={again}>{mode===2?'Modifier':'Rejouer'}</button>:
          <>
            <button aria-pressed={hint} onClick={()=>{mistake(-1);help(!hint);}}>Indice</button>
            {!logic&&<button onClick={()=>{clear();setStage('look');}}>Revoir</button>}
            <button onClick={again}>{mode===2?'Modifier':'Autre grille'}</button>
          </>}
      </div>
      <div className="block-tools">{[2,3,4].map(n=>
        <button key={n} aria-pressed={size===n} onClick={()=>resize(n)}>{n} × {n}</button>)}</div>
      {mode===2&&<p>{full?'Mémoire pleine. La grille reste sur cette page.':'Le carnet garde une grille par taille. Touche une luciole pour l’éteindre.'}</p>}
      {done&&size<4&&<button className="engins-link" onClick={()=>resize(size+1)}>Plus grand →</button>}
    </div>
  </div>;
}
