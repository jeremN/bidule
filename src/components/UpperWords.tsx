import {useEffect,useRef,useState} from 'react';
import {Activity,say} from './Activity';
import {shuffle} from './Games';
import {challenge,complete,read} from './progress';
import {Hand,WordArt} from './UpperArt';
import {episodes,StoryPanel} from './StoryPanels';
import {letters,matches,pool,task,type WordGame} from './upperWords';

type Lesson=WordGame|'scripts'|'retell';
type Round={index:number;tiles:string[];order:number[]};
function prepare(game:Lesson,hard:boolean):Round[]{
  if(game==='scripts')return shuffle([...letters]).slice(0,hard?5:3).map(letter=>{
    const others=shuffle(letters.filter(x=>x!==letter)).slice(0,hard?3:2);
    return {index:letters.indexOf(letter),tiles:shuffle([letter,...others]),order:[]};
  });
  if(game==='retell')return shuffle([0,1,2]).slice(0,hard?3:2).map(index=>{
    const order=shuffle([0,1,2]);
    if(order.every((x,i)=>x===i))order.reverse();
    return {index,order,tiles:[]};
  });
  return shuffle(pool(game,hard)).slice(0,3).map(index=>{
    const {units}=task(game,index);
    const tiles=shuffle(units);
    if(tiles.every((x,i)=>x===units[i]))tiles.reverse();
    return {index,tiles,order:[]};
  });
}

export function UpperWords({game}:{game:Lesson}){
  const [rounds,setRounds]=useState<Round[]>([]);
  const [step,advance]=useState(0);
  const [voice,enable]=useState(false);
  const [hard,level]=useState(false);
  const [picks,pick]=useState<number[]>([]);
  const [helped,assist]=useState(false);
  const [message,tell]=useState('');
  const [model,show]=useState(false);
  const [done,solve]=useState(false);
  const [trace,draw]=useState(0);
  const [phase,setPhase]=useState(0);
  const dragging=useRef(false);
  const start=useRef({x:0,y:0});
  function restart(){
    const plus=challenge(game);
    level(plus);setRounds(prepare(game,plus));advance(0);assist(false);reset();
  }
  useEffect(()=>{enable(!!window.speechSynthesis&&read('voice')!=='off');restart();},[game]);
  function reset(){
    pick([]);solve(false);tell('');show(false);setPhase(0);dragging.current=false;
  }
  const round=rounds[step];
  if(!round)return null;
  const {tiles,order,index}=round;
  const won=done&&step===rounds.length-1;
  function success(){
    if(done)return;
    solve(true);tell('');
    if(step===rounds.length-1)complete(game,helped);
  }
  function hint(text:string){
    assist(true);tell(text);say(text);
  }
  function next(){reset();advance(step+1);}
  let prompt='',result='',spoken='',content;
  if(game==='scripts'){
    const letter=letters[index];
    const hand=phase===1;
    prompt=hand?'Retrouve cette lettre en cursive.':'Trouve la même lettre en minuscule.';
    result='C’est la lettre '+letter.toUpperCase()+'. Suis le trait avec ton doigt, puis essaie sur une feuille.';
    content=<>
      <div className="gs-samples">
        <strong>{letter.toUpperCase()}</strong>
        {(hand||done)&&<strong>{letter}</strong>}
        {done&&<button key={trace} aria-label="Revoir le tracé" onClick={()=>{draw(trace+1);say(result);}}><Hand letter={letter}/></button>}
      </div>
      {!done&&<div className="gs-bank" key={phase}>
        {(hand?[...tiles.slice(1),tiles[0]]:tiles).map((tile,i)=><button key={tile}
          aria-label={hand?'Écriture '+(i+1):tile}
          onClick={()=>{
            if(tile!==letter){hint('Cherche la lettre '+letter.toUpperCase()+'. Regarde le modèle.');return;}
            if(hand)success();else{setPhase(1);tell('');}
          }}>{hand?<Hand letter={tile as typeof letter}/>:tile}</button>)}
      </div>}
      {message&&<div className="gs-guide">{hand?<Hand letter={letter}/>:letter}</div>}
    </>;
  }else if(game==='retell'){
    const [title,...lines]=episodes[index];
    const story=lines.map((s,i)=>['D’abord, ','Ensuite, ','Enfin, '][i]+s.charAt(0).toLowerCase()+s.slice(1)).join(' ');
    prompt=phase===0?title+' Touche les images dans l’ordre.':
      phase===1?'Raconte avec « d’abord », « ensuite » et « enfin ».':'Et après ? Imagine la suite et raconte-la.';
    result=story;
    content=<>
      <div className="gs-strip">
        {(phase?[0,1,2]:order).map((n,i)=><button key={n} aria-label={phase?lines[n]:'Image '+(i+1)}
          disabled={!phase&&picks.includes(n)} onClick={()=>{
            if(phase){say(lines[n]);return;}
            if(n!==picks.length){hint('Cherche cette image. '+lines[picks.length]);return;}
            tell('');pick([...picks,n]);say(lines[n]);
            if(n===2)setPhase(1);
          }}>
          <StoryPanel scene={index} stage={n}/>
          {(phase>0||picks.includes(n))&&<span>{phase?['D’abord','Ensuite','Enfin'][i]:n+1}</span>}
        </button>)}
      </div>
      {phase>0&&!done&&<div className="gs-actions">
        <button onClick={()=>hint(story)}>Un exemple</button>
        <button onClick={()=>{tell('');if(hard&&phase===1)setPhase(2);else success();}}>J’ai raconté !</button>
      </div>}
    </>;
  }else{
    const {word,units,sound,position}=task(game,index);
    const hearing=game==='soundHunt';
    const writing=game==='movable';
    const visible=model||done||(writing&&!hard);
    const parts=units.join('… ');
    prompt=hearing?'Où entends-tu « '+sound+' » dans « '+word+' » ?':
      writing?'Écris « '+word+' » avec les lettres.':'Forme « '+word+' » avec les syllabes.';
    if(hard&&!hearing){
      spoken=prompt;
      prompt=writing?'Écris le mot de l’image.':'Assemble les trois syllabes.';
    }
    result=hearing?'Dans « '+word+' », on entend « '+sound+' » dans « '+units[position]+' ».':parts+'. '+word+' !';
    function add(i:number){
      if(done||picks.includes(i))return;
      tell('');pick([...picks,i]);say(tiles[i]);
    }
    function release(tile:HTMLButtonElement){
      tile.style.removeProperty('translate');
      tile.style.removeProperty('z-index');
    }
    function check(){
      if(matches(units,tiles,picks)){success();return;}
      const first=picks.findIndex((n,i)=>tiles[n]!==units[i]);
      pick(picks.slice(0,first));show(true);
      hint('Écoute le modèle. '+parts+'. Continue avec « '+units[first]+' ».');
    }
    content=<>
      <button className="gs-picture" disabled={!voice} aria-label={(voice?'Écouter ':'Image ')+word} onClick={()=>say(word+'. '+(writing?word:parts))}>
        <WordArt word={word}/>{voice&&<span aria-hidden="true">♫</span>}
      </button>
      {hearing?<div className="gs-bank gs-sounds">
        {units.map((unit,i)=><button key={i} disabled={done} data-correct={done&&position===i}
          aria-label={'Syllabe '+(i+1)} onClick={()=>{
            if(i===position)success();
            else{show(true);hint('Écoute chaque syllabe. '+parts+'. Cherche le son « '+sound+' ».');}
          }}><span>{i+1}</span>{visible&&unit.toUpperCase()}</button>)}
      </div>:<>
        <div className="gs-model">{visible?units.join(writing?'':' · ').toUpperCase():''}</div>
        <div className={'gs-slots'+(writing?'':' gs-train')} aria-label="Mon mot">
          {units.map((_,i)=><span key={i}>{tiles[picks[i]]?.toUpperCase()}</span>)}
        </div>
        {!done&&<>
          <div className="gs-bank gs-tiles">
            {tiles.map((tile,i)=><button key={i} disabled={picks.includes(i)}
              onPointerDown={e=>{if(e.isPrimary&&e.button===0){
                start.current={x:e.clientX,y:e.clientY};
                e.currentTarget.setPointerCapture(e.pointerId);dragging.current=false;
              }}}
              onPointerMove={e=>{
                if(!e.currentTarget.hasPointerCapture(e.pointerId))return;
                const dx=e.clientX-start.current.x,dy=e.clientY-start.current.y;
                if(Math.hypot(dx,dy)>9)dragging.current=true;
                if(dragging.current){
                  e.currentTarget.style.translate=dx+'px '+dy+'px';
                  e.currentTarget.style.zIndex='2';
                }
              }}
              onLostPointerCapture={e=>release(e.currentTarget)}
              onPointerUp={e=>{
                release(e.currentTarget);
                if(!dragging.current)return;
                if(document.elementFromPoint(e.clientX,e.clientY)?.closest('.gs-slots'))add(i);
              }}
              onClick={e=>{if(!dragging.current||!e.detail)add(i);}}>{tile.toUpperCase()}</button>)}
          </div>
          <div className="gs-actions">
            <button disabled={!picks.length} onClick={()=>{pick(picks.slice(0,-1));tell('');}}>↶ Retirer</button>
            {picks.length===units.length?<button onClick={check}>Vérifier ✓</button>:
              (!visible||voice)&&<button onClick={()=>{if(!visible){show(true);assist(true);}say(parts+'. '+word+'.');}}>{visible?'Écouter':'Modèle'}</button>}
          </div>
        </>}
      </>}
    </>;
  }
  return <Activity game={game} prompt={done?result:message||prompt} spoken={done?result:message||spoken||prompt} praise={result} won={won} restart={restart}>
    <section className="gs-work">{content}
      {done&&<div className="gs-actions">
        {won?voice?<button onClick={()=>say(result)}>{result}</button>:<strong>{result}</strong>:<button onClick={next}>Suite →</button>}
      </div>}
      <div className="steps">{rounds.map((_,i)=><i key={i} data-filled={i<step||(i===step&&done)}/>)}</div>
    </section>
  </Activity>;
}
