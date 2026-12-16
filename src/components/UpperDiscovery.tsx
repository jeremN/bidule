import {useEffect,useRef,useState} from 'react';
import {Link} from '@tanstack/react-router';
import {Activity,say} from './Activity';
import {challenge,complete,read,save} from './progress';
import {describe,objects,panels,places,records,scrambled,turn,walks,type RecordEntry} from './upperDiscovery';
import {Glass,Landmark,Plan,Roller,Slope} from './DiscoveryScenes';

function Steps({at,total}:{at:number;total:number}){
  return <div className="steps">{Array.from({length:total},(_,i)=><i key={i} data-filled={i<at}/>)}</div>;
}

export function WindowPuzzle(){
  const [hard,level]=useState(false);
  const [round,advance]=useState(0);
  const [board,place]=useState<number[]>([]);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [done,solve]=useState(false);
  const model=panels[Number(hard)][round];
  const won=done&&round===2;
  function start(index:number,plus:boolean){
    level(plus);advance(index);place(scrambled(panels[Number(plus)][index],plus));
    guide(false);solve(false);if(index===0)assist(false);
  }
  useEffect(()=>start(0,challenge('stainedGlass')),[]);
  if(!board.length)return null;
  const miss=board.findIndex((value,i)=>value!==model[i]);
  const prompt=done?'Les deux vitraux sont identiques !':hint?'Tourne la case entourée pour placer le rond au même coin.':
    'Touche les carreaux à droite pour refaire le modèle.';
  function rotate(index:number){
    const next=turn(board,index);
    place(next);guide(false);
    if(next.every((v,i)=>v===model[i])){
      solve(true);if(round===2)complete('stainedGlass',helped);
    }
  }
  const corner=['en haut à gauche','en haut à droite','en bas à droite','en bas à gauche'];
  return <Activity game="stainedGlass" prompt={prompt} won={won} restart={()=>start(0,challenge('stainedGlass'))}
    praise="Bravo ! À toi de créer un vitrail sur papier.">
    <section className="gs-work discovery-work">
      <div className="glass-pair" data-hard={hard}>
        <div><strong>Modèle</strong><div className="glass-grid">
          {model.map((v,i)=><span key={i} role="img" aria-label={'Case '+(i+1)+', rond '+corner[v]}><Glass angle={v}/></span>)}
        </div></div>
        <div><strong>À toi</strong><div className="glass-grid">
          {board.map((v,i)=><button key={i} disabled={done} data-help={hint&&miss===i}
            aria-label={'Case '+(i+1)+', rond '+corner[v]+'. Modèle, '+corner[model[i]]}
            onClick={()=>rotate(i)}><Glass angle={v}/></button>)}
        </div></div>
      </div>
      <div className="gs-actions">
        {done?won?<strong>Sur papier, crée un motif et demande à un proche de le copier.</strong>:
          <button onClick={()=>start(round+1,hard)}>Suite →</button>:
          <button onClick={()=>{guide(true);assist(true);say('Place le rond '+corner[model[miss]]+'.');}}>Un indice</button>}
      </div>
      <Steps at={round+Number(done)} total={3}/>
    </section>
  </Activity>;
}

export function ParkMap(){
  const [hard,level]=useState(false);
  const [round,advance]=useState(0);
  const [step,move]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [won,finish]=useState(false);
  useEffect(()=>level(challenge('parkMap')),[]);
  const route=walks[Number(hard)][round];
  const arrived=step===route.length;
  const example=describe(route);
  const target=places[route[step]];
  const prompt=arrived?hint?example:'Explique le trajet à un proche. Par où es-tu passé ?':
    hint?'Cherche '+target+'.':!step?'Commence au piaf. Touche le premier lieu.':
    hard?'Suis les flèches du plan. Quelle est la prochaine étape ?':'Maintenant, trouve '+target+'.';
  function choose(id:number){
    if(id!==route[step]){assist(true);guide(true);say('Cherche '+target+'.');return;}
    move(step+1);guide(false);
  }
  function next(){
    if(round===2){finish(true);complete('parkMap',helped);}
    else{advance(round+1);move(0);guide(false);}
  }
  return <Activity game="parkMap" prompt={prompt} won={won} praise="À vous de jouer le trajet avec des objets !"
    restart={()=>{level(challenge('parkMap'));advance(0);move(0);guide(false);finish(false);assist(false);}}>
    <section className="gs-work discovery-work">
      <div className="gs-scene"><Plan route={route} at={step-1}/></div>
      {!arrived?<div className="map-stops">
        {[3,5,1,2,0,4].map(id=><button key={id} disabled={route.slice(0,step).includes(id)}
          data-help={hint&&route[step]===id} aria-label={places[id]} onClick={()=>choose(id)}>
          <Landmark id={id}/>{route.slice(0,step).includes(id)&&<span>{route.indexOf(id)+1}</span>}
        </button>)}
      </div>:<div className="gs-actions">
        {won?<strong>Avec un adulte, place des jouets sur une table et refais le trajet avec le doigt.</strong>:<>
          <button onClick={()=>{guide(true);assist(true);say(example);}}>Un exemple</button>
          <button onClick={next}>J’ai raconté !</button>
        </>}
      </div>}
      <Steps at={step} total={route.length}/>
    </section>
  </Activity>;
}

export function Trials({entries}:{entries:RecordEntry[]}){
  return <div className="trial-list">
    {entries.map(({id,guess})=><div key={id}>
      <Roller id={id}/><div><strong>{objects[id].name}</strong>
      <span>Mon idée · {guess?'Roule':'Glisse'}</span><b>Observation · {objects[id].rolls?'Roule':'Glisse'}</b></div>
    </div>)}
  </div>;
}

export function Rolling(){
  const [hard,level]=useState(false);
  const [id,choose]=useState(0);
  const [guess,predict]=useState<boolean>();
  const [entries,record]=useState<RecordEntry[]>([]);
  const [k,move]=useState(0);
  const [moving,run]=useState(false);
  const [won,finish]=useState(false);
  const [error,warn]=useState(false);
  const frame=useRef(0);
  useEffect(()=>{
    level(challenge('rolling'));
    return ()=>cancelAnimationFrame(frame.current);
  },[]);
  const total=hard?4:3;
  const done=entries.length>id;
  const item=objects[id];
  const prompt=done?item.note:guess===undefined?item.name+'. Sur cette pente, ça roule ou ça glisse ?':'Ton idée, ça '+(guess?'roule':'glisse')+'. Lance l’essai.';
  function test(){
    if(guess===undefined||moving||done)return;
    const updated=[...entries,{id,guess}];
    function end(){
      run(false);move(1);record(updated);
      warn(!save('rolls',JSON.stringify(updated)));
    }
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){end();return;}
    const start=performance.now();
    run(true);
    function tick(time:number){
      const progress=Math.max(0,(time-start)/1650);
      if(progress>=1){end();return;}
      move(progress);frame.current=requestAnimationFrame(tick);
    }
    frame.current=requestAnimationFrame(tick);
  }
  function next(){
    if(id===total-1){complete('rolling');finish(true);return;}
    choose(id+1);move(0);predict(undefined);
  }
  const conclusion=hard?'Le même rouleau peut rouler ou glisser selon la face posée sur la pente.':
    'La balle et le rouleau couché ont roulé. Le cube a glissé.';
  return <Activity game="rolling" prompt={prompt} won={won} praise={conclusion}
    restart={()=>{choose(0);predict(undefined);move(0);record([]);level(challenge('rolling'));finish(false);warn(false);}}>
    <section className="gs-work discovery-work">
      {!won&&<div className="gs-scene"><Slope id={id} k={k}/></div>}
      {won?<strong>{conclusion}</strong>:<div className="gs-actions">
        {guess===undefined?<><button onClick={()=>predict(true)}>↻ Roule</button>
          <button onClick={()=>predict(false)}>→ Glisse</button></>:done?
          <button onClick={next}>{id===total-1?'Comparer':'Suite →'}</button>:
          <button disabled={moving} onClick={test}>▶ Lâcher</button>}
      </div>}
      <Steps total={total} at={entries.length}/>
      {entries.length>0&&<Trials entries={entries}/>}
      {error&&<p>Ces essais restent visibles ici. Le navigateur n’a pas pu les enregistrer.</p>}
      {won&&<Link className="engins-link" to="/experience/$id" params={{id:'ramp'}}>Au labo · La petite pente →</Link>}
    </section>
  </Activity>;
}

export function TrialHistory(){
  const [entries,record]=useState<RecordEntry[]>([]);
  useEffect(()=>record(records(read('rolls'))),[]);
  if(!entries.length)return null;
  return <section><h2>Mes essais sur la pente</h2><Trials entries={entries}/>
    <Link className="engins-link" to="/mission/$jeu" params={{jeu:'rolling'}}>Refaire les essais →</Link>
  </section>;
}
