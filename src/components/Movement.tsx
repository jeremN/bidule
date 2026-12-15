import { useEffect, useRef, useState } from 'react';
import { Activity, say } from './Activity';
import { BeatArt } from './BeatArt';
import { Sock } from './Collections';
import { shuffle } from './Games';
import { Item } from './ItemArt';
import { Dish } from './RoutineArt';
import { challenge, complete, read } from './progress';
import { arrangements, beats, markers, walk } from './movement';

type Game='pulse'|'roomWalk'|'copyMat';

function Percussion({pattern,done}:{pattern:number[];done:()=>void}){
  const [lit,light]=useState(-1);
  const [played,mark]=useState(false);
  const timer=useRef<number>(0);
  const sound=useRef<AudioContext|null>(null);
  useEffect(()=>()=>{clearTimeout(timer.current);void sound.current?.close();},[]);
  function play(delay:number){
    window.speechSynthesis?.cancel();
    const ctx=window.AudioContext && read('voice')!=='off'?(sound.current??=new AudioContext()):null;
    if(ctx?.state==='suspended')void ctx.resume();
    function hit(index:number){
      if(index===pattern.length){light(-1);mark(true);say('À toi de refaire le rythme !');return;}
      light(index);
      if(ctx){
        const note=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
        const foot=pattern[index]===1;
        note.type=foot?'sine':'triangle';
        note.frequency.setValueAtTime(foot?180:920,now);
        note.frequency.exponentialRampToValueAtTime(foot?70:340,now+.12);
        gain.gain.setValueAtTime(.001,now);
        gain.gain.linearRampToValueAtTime(.23,now+.009);
        gain.gain.exponentialRampToValueAtTime(.001,now+.19);
        note.connect(gain).connect(ctx.destination);note.start();note.stop(now+.2);
      }
      timer.current=window.setTimeout(()=>hit(index+1),delay);
    }
    hit(0);
  }
  return <>
    <div className="move-chain">{pattern.map((id,i)=>
      <button key={i} aria-current={lit===i?'step':undefined} disabled={lit>=0}
        onClick={()=>say(id?'Tape doucement du pied.':'Tape dans tes mains.')}>
        <BeatArt foot={!!id}/>{id?'Pied':'Mains'}
      </button>)}</div>
    <div className="duo-controls">
      <button disabled={lit>=0} onClick={()=>play(750)}>{played?'Encore !':'Jouer le rythme'}</button>
      <button disabled={lit>=0} onClick={()=>play(1200)}>Plus lentement</button>
      {played && <button className="engins-link" disabled={lit>=0} onClick={done}>J’ai essayé !</button>}
    </div>
  </>;
}

function Marker({id}:{id:number}){
  return id===2?<Sock id={0}/>:<Item id={id===0?4:6}/>;
}

function Walk({path,step,advance,done}:{path:number[];step:number;advance:(n:number)=>void;done:()=>void}){
  const atEnd=step===path.length;
  return <>
    <div className="move-chain">{path.map((id,i)=>
      <button key={id} aria-current={i===step?'step':undefined} data-past={i<step} onClick={()=>say(markers[id])}>
        <Marker id={id}/>{i<step?'✓ ':''}{markers[id]}
      </button>)}</div>
    <div className="duo-controls">
      <button className="engins-link" onClick={()=>atEnd?done():advance(step+1)}>{atEnd?'Suite →':'On y est !'}</button>
      {step>0 && <button onClick={()=>advance(step-1)}>Revenir d’un pas</button>}
    </div>
  </>;
}

function Mat({model,done}:{model:typeof arrangements[number][number];done:()=>void}){
  const [hidden,hide]=useState(false);
  const [check,compare]=useState(false);
  return <>
    <div className="copy-mat">
      {hidden?<strong>?</strong>:model.points.map(([left,top],i)=>
        <span key={i} style={{left:left+'%',top:top+'%'}} role="img" aria-label={['Livre','Chaussette','Cuillère'][i]}>
          {i===2?<Dish id={2}/>:<Marker id={i===1?2:0}/>}
        </span>)}
    </div>
    <div className="duo-controls">
      {check?<><button onClick={()=>say(model.hint)}>{model.hint}</button>
        <button className="engins-link" onClick={done}>On a comparé !</button>
        <button onClick={()=>compare(false)}>Réessayer</button></>:<>
        <button onClick={()=>hide(!hidden)}>{hidden?'Revoir le modèle':'Cacher le modèle'}</button>
        <button className="engins-link" onClick={()=>{hide(false);compare(true);say(model.hint);}}>Comparer ensemble</button>
      </>}
    </div>
  </>;
}

export function Movement({game}:{game:Game}){
  const [session,start]=useState<{hard:boolean;order:number[]}>();
  const [round,advance]=useState(-1);
  const [step,move]=useState(0);
  function restart(){move(0);start({hard:challenge(game),order:shuffle([0,1,2])});advance(-1);}
  useEffect(restart,[game]);
  if(!session)return null;
  const {hard,order}=session;
  const intro=round<0,won=round===3;
  const setup={
    pulse:'Assieds-toi avec un proche. Tape dans tes mains ou pose le pied en rythme.',
    roomWalk:'Avec un adulte, place ces objets à trois endroits dans la pièce. Dégage le passage. L’adulte garde l’écran.',
    copyMat:'Avec un proche, prépare un livre, une chaussette'+(hard?' et une cuillère':'')+' sur une table.'
  };
  const path=walk(order,Math.max(round,0),hard);
  const cues={
    pulse:'Regarde le rythme puis refais-le avec ton corps.',
    roomWalk:step===path.length?'Vous êtes arrivés !':'Marche avec ton proche jusqu’à '+['ton livre','ta peluche','ta chaussette'][path[step]]+'.',
    copyMat:'Place les objets comme sur l’image, puis comparez ensemble.'
  };
  function done(){
    if(round===2)complete(game);
    move(0);advance(round+1);
  }
  return <Activity game={game} prompt={intro?setup[game]:cues[game]} won={won} restart={restart} praise="Bravo ! À toi d’inventer la suite avec ton proche.">
    {intro?<><div className="move-chain">
      {game==='pulse'?<><span><BeatArt foot={false}/>Mains</span><span><BeatArt foot/>Pied</span></>:
        <><span><Item id={4}/>Livre</span><span><Sock id={0}/>Chaussette</span>
          {game==='roomWalk'?<span><Item id={6}/>Peluche</span>:hard && <span><Dish id={2}/>Cuillère</span>}</>}
    </div><div className="duo-controls"><button className="engins-link" onClick={done}>On est prêts !</button></div></>:
      won?<p>À toi d’inventer la suite avec ton proche !</p>:
      game==='pulse'?<Percussion key={round} pattern={beats[Number(hard)][round]} done={done}/>:
      game==='roomWalk'?<Walk key={round} path={path} step={step} advance={move} done={done}/>:
      <Mat key={round} model={arrangements[Number(hard)][round]} done={done}/>}
    {!intro && <div className="steps">{order.map((_,i)=><i key={i} data-filled={i<round}/>)}</div>}
  </Activity>;
}
