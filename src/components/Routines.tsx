import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { Accessory, Dish, Outdoors, WashArt } from './RoutineArt';
import { dishes, forecasts, missing, outfits, remaining, wardrobe, washing } from './routines';

type Routine = 'dress'|'setTable'|'wash';

function useRoutine(game:Routine){
  const [round,start]=useState<{hard:boolean;order:number[]}>();
  const [step,advance]=useState(0);
  const [helped,assist]=useState(false);
  const [hint,show]=useState('');
  const [won,finish]=useState(false);
  function restart(){
    start({hard:challenge(game),order:shuffle([0,1,2])});
    advance(0);assist(false);show('');finish(false);
  }
  useEffect(restart,[game]);
  function next(last:boolean){
    show('');
    if(last){complete(game,helped);finish(true);}
    else advance(step+1);
  }
  function help(text:string){
    if(hint===text)say(text);
    show(text);assist(true);
  }
  return {round,step,won,hint,help,next,restart,clear:()=>show('')};
}

export function Dress(){
  const {round,step,won,hint,help,next,restart,clear}=useRoutine('dress');
  const [ready,show]=useState(false);
  if(!round)return null;
  const count=round.hard?2:1;
  const weather=round.order[Math.floor(step/count)];
  const second=step%count===1;
  const options=outfits(weather,second);
  const target=options[0];
  const worn:number[]=[];
  if(second)worn.push(target-1);
  if(ready||won)worn.push(target);
  const [sky,head,extra]=forecasts[weather];
  const prompt=sky+' '+(second?extra:head);
  return <Activity game="dress" prompt={ready?'Bien équipé !':hint||prompt} won={won} restart={restart} praise="Le piaf est prêt ! Et toi, que vas-tu mettre aujourd’hui ?">
    <div className="outdoors"><Outdoors weather={weather} worn={worn}/></div>
    {ready && <div className="duo-controls"><button className="engins-link" onClick={()=>{show(false);next(false);}}>Suite →</button></div>}
    {!won && !ready && <div className="memory-topics routine-options">{round.order.map(i=>{
      const choice=options[(i+step)%options.length];
      return <button key={choice} onClick={()=>{
        if(choice!==target){help(wardrobe[choice]+' ? '+prompt);return;}
        if(step===count*3-1)next(true);
        else if(second||count===1){clear();show(true);}
        else next(false);
      }}><Accessory id={choice}/>{wardrobe[choice]}</button>;
    })}</div>}
    <div className="steps">{round.order.map((n,i)=><i key={n} data-filled={won||i<Math.floor(step/count)+Number(ready)}/>)}</div>
  </Activity>;
}

export function SetTable(){
  const {round,step,won,hint,help,next,restart,clear}=useRoutine('setTable');
  const [selected,select]=useState<number>();
  const [filled,put]=useState<number[]>([]);
  if(!round)return null;
  const places=missing(round.hard,round.order[0]);
  const gaps=places.map((items,i)=>items.map(id=>3*i+id)).flat().filter(id=>!filled.includes(id));
  function place(slot:number){
    if(selected===undefined){help('Choisis d’abord un objet sous la table.');return;}
    if(selected!==slot%3){help('Regarde la forme. Ici, il faut '+dishes[slot%3].toLowerCase()+'.');return;}
    put([...filled,slot]);select(undefined);next(gaps.length===1);
  }
  const prompt=selected===undefined?'Que manque-t-il ? Choisis un objet, puis touche sa place.':'Où poser '+dishes[selected].toLowerCase()+' ?';
  return <Activity game="setTable" prompt={hint||prompt} won={won} restart={()=>{restart();put([]);select(undefined);}} praise="À table ! Tu peux aider à mettre le couvert avec un proche.">
    <div className="placemats">{places.map((_,guest)=><div key={guest}>
      {[0,1,2].map(id=>{
        const slot=guest*3+id;
        return gaps.includes(slot)?<button key={id} aria-label={'Place '+(guest+1)+' · '+dishes[id]} onClick={()=>place(slot)}><Dish id={id}/></button>:<span key={id}><Dish id={id}/></span>;
      })}
    </div>)}</div>
    {!won && <div className="memory-topics routine-options">{dishes.map((name,id)=>
      <button key={name} disabled={!gaps.some(slot=>slot%3===id)} aria-pressed={selected===id}
        onClick={()=>{select(id);clear();}}><Dish id={id}/>{name}</button>)}</div>}
    <div className="steps">{places.flat().map((_,i)=><i key={i} data-filled={won||i<step}/>)}</div>
  </Activity>;
}

export function Wash(){
  const {round,step,won,hint,help,next,restart}=useRoutine('wash');
  const [order,sort]=useState<number[]>([]);
  useEffect(()=>sort(shuffle(washing.map((_,i)=>i))),[round]);
  if(!round)return null;
  const options=remaining(step,round.hard);
  const prompt=step===0?'Pour laver tes mains, par quoi commences-tu ?':washing[step-1]+' Et après ?';
  return <Activity game="wash" prompt={hint||prompt} won={won} restart={restart} praise="Tes mains sont propres ! Mime les gestes avec un proche.">
    <div className="wash-strip">{washing.map((name,i)=>won||i<step?
      <button key={name} aria-label={name} onClick={()=>say(name)}><WashArt id={i}/></button>:<span key={name}>{i+1}</span>)}</div>
    {!won && <div className="memory-topics wash-options">{order.filter(i=>options.includes(i)).map(id=>
      <button key={id} onClick={()=>{
        if(id!==step){help('Avant ça, '+washing[step].toLowerCase());return;}
        next(step===washing.length-1);
      }}><WashArt id={id}/>{['Mouiller','Savonner','Frotter','Rincer','Sécher'][id]}</button>)}</div>}
  </Activity>;
}
