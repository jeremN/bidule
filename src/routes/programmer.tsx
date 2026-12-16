import { createFileRoute,Link } from '@tanstack/react-router';
import { useEffect,useState } from 'react';
import { say } from '../components/Activity';
import { Replay,useAtlasVoice } from '../components/Atlas';
import { CodeGarden } from '../components/CodeGarden';
import { advice,directions,gardens,limit,program,run,won } from '../components/piafCode';
import { read,save } from '../components/progress';

export const Route=createFileRoute('/programmer')({
  head:()=>({meta:[{title:'Bidule · Je programme'}]}),
  validateSearch:(s:Record<string,unknown>):{jardin?:number}=>{
    const n=Number(s.jardin);
    return Number.isInteger(n)&&gardens[n-1]?{jardin:n}:{};
  },
  component:Workshop
});

function Workshop(){
  const {jardin=1}=Route.useSearch();
  return <Editor key={jardin} level={jardin}/>;
}

function Arrow({direction}:{direction:number}){
  return <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <path d="M4 16H28M17 5L28 16L17 27" transform={`rotate(${[180,-90,90,0][direction]} 16 16)`}
      stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>;
}

function Editor({level}:{level:number}){
  useAtlasVoice();
  const garden=gardens[level-1],key='garden.'+level;
  const intro='Ramasse les cerises puis rejoins le panier. Choisis des flèches et appuie sur Jouer.';
  const [code,write]=useState<number[]>([]);
  const [selected,select]=useState(-1);
  const [index,seek]=useState(0);
  const [playing,play]=useState(false);
  const [message,tell]=useState('');
  const [suggestion,suggest]=useState(-1);
  const [ready,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    write(program(read(key)));enable(true);say(intro);
  },[key]);
  const frames=run(garden,code);
  const frame=frames[index],last=frames.length-1;
  const end=index===last&&index>0;
  const success=end&&won(garden,frame);
  const target=selected<0?code.length-1:selected;
  const repeat=code[target]>=4;
  const feedback=frame.error?frame.error+' Change le bloc '+(frame.block+1)+'.':
    success?'Bravo ! Le panier est rempli !':
    end?(frame.left.length?'Il reste des cerises !':'Rejoins le panier !'):
    index?directions[code[frame.block]%4]+(code[frame.block]>=4?' · '+frame.beat+'/2':''):
    'Ramasse les cerises puis rejoins le panier.';
  useEffect(()=>{
    if(!playing)return;
    const timer=setTimeout(()=>{
      seek(index+1);
      if(index+1===last)play(false);
    },760);
    return ()=>clearTimeout(timer);
  },[playing,index,last]);
  useEffect(()=>{if(end)say(feedback);},[end,feedback]);
  function reset(){
    play(false);seek(0);select(-1);tell('');suggest(-1);
  }
  function change(next:number[]){
    reset();write(next);warn(!save(key,JSON.stringify(next)));
  }
  function explain(text:string){tell(text);say(text);}
  function add(n:number){
    if(selected>=0)change(code.map((v,i)=>i===selected?n:v));
    else if(code.length<limit)change([...code,n]);
    else{explain('Touche un bloc pour le changer.');return;}
    say(directions[n%4]);
  }
  function help(){
    const outcome=frames[last];
    if(won(garden,outcome)){explain('Ton programme est prêt. Appuie sur Jouer !');return;}
    const {slot,direction,twice}=advice(garden,code,selected);
    reset();
    if(slot<code.length)select(slot);
    if(direction<0){explain('Le piaf est déjà arrivé. Retire ce bloc.');return;}
    suggest(direction);
    explain((slot===code.length?'Ajoute une flèche. ':'Change le bloc '+(slot+1)+'. ')+directions[direction]+(twice?' puis ×2 !':' !'));
  }
  function begin(auto:boolean){
    tell('');select(-1);suggest(-1);
    const start=end?0:index;
    seek(auto?start:start+1);play(auto);
  }
  const link=(n:number,label:string)=>n>0&&n<=gardens.length?
    <Link className="engins-link" to="/programmer" search={{jardin:n}}>{label}</Link>:<span/>;
  return <main className="hub studio builder coding">
    <nav className="game-nav"><Link className="engins-link" to="/ateliers">‹ Ateliers</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Je programme <Replay text={intro}/></h1>
    <div className="block-workbench">
      <div>
        <nav className="code-level" aria-label="Jardins">
          {link(level-1,'‹ Avant')}<strong>Jardin {level}/{gardens.length}</strong>{link(level+1,'Suite ›')}
        </nav>
        <CodeGarden garden={garden} state={frame} done={success}/>
        <p role="status">{message||feedback}</p>
      </div>
      <div>
        <div className="code-strip" aria-label="Mon programme">
          {!code.length&&<span>Choisis des flèches ↓</span>}
          {code.map((n,i)=><button key={i} data-dir={n%4} aria-pressed={i===selected} disabled={playing}
            aria-label={'Bloc '+(i+1)+' '+directions[n%4]+(n>=4?' deux fois':'')}
            aria-current={i===frame.block?'step':undefined} data-error={!!frame.error&&i===frame.block}
            onClick={()=>{
              reset();
              if(selected!==i){select(i);explain('Choisis une autre flèche, double ou retire ce bloc.');}
            }}><Arrow direction={n%4}/>{n>=4&&<small>×2</small>}</button>)}
        </div>
        <div className="code-pad">{directions.map((d,i)=>
          <button key={d} data-dir={i} data-hint={suggestion===i} disabled={playing||!ready}
            aria-label={d} onClick={()=>add(i)}><Arrow direction={i}/></button>)}
        </div>
        <div className="block-tools code-play">
          <button disabled={!code.length} onClick={()=>playing?play(false):begin(true)}>
            {playing?'Ⅱ Pause':index&&!end?'▶ Suite':'▶ Jouer'}</button>
          <button disabled={!code.length||playing} onClick={()=>begin(false)}>Un pas</button>
          <button disabled={!index&&!playing} onClick={reset}>Départ</button>
        </div>
        <div className="block-tools">
          <button disabled={playing||!code.length} onClick={()=>{
            change(code.map((v,i)=>i===target?v+(repeat?-4:4):v));say(repeat?'Une fois':'Deux fois');
          }}>{repeat?'×1':'×2'}</button>
          <button disabled={playing||!code.length} onClick={()=>change(code.filter((_,i)=>i!==target))}>Retirer</button>
          <button disabled={playing||!ready} onClick={help}>Indice</button>
        </div>
        {success&&(level<gardens.length?link(level+1,'Jardin suivant →'):<Link className="engins-link" to="/ateliers">Mes ateliers →</Link>)}
        <p>{full?'Mémoire pleine. Tes changements restent sur cette page.':'Touche un bloc pour le changer. ×2 répète la flèche. Ton programme reste dans le carnet.'}</p>
      </div>
    </div>
  </main>;
}
