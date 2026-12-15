import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Animal, animals } from './Animal';
import { ObjectCard, objects } from './Everyday';
import { MachineCard, vehicles } from './MachineCard';
import { shuffle } from './Games';
import { challenge, complete } from './progress';

const families: {name:string;cards:{label:string;image:React.ReactNode}[]}[]=[
  {name:'les animaux',cards:animals.map(([kind,label])=>({label,image:<Animal kind={kind}/>}))},
  {name:'les engins',cards:vehicles.map(([,label],i)=>({label,image:<MachineCard index={i}/>}))},
  {name:'les objets de la maison',cards:objects.map(([label],i)=>({label,image:<ObjectCard index={i}/>}))}
];

function deal(){
  const boxes=shuffle(families).slice(0,challenge('sort')?3:2).map(({name,cards})=>{
    const [example,...rest]=shuffle(cards);
    return {name,example,items:rest.slice(0,2)};
  });
  const deck=shuffle(boxes.flatMap((box,i)=>box.items.map(card=>({...card,box:i}))));
  return {boxes,deck};
}

export function Sort(){
  const [game,setGame]=useState<ReturnType<typeof deal>>();
  const [step,advance]=useState(0);
  const [hint,show]=useState(false);
  const [helped,assist]=useState(false);
  useEffect(()=>{setGame(deal());},[]);
  if(!game) return null;
  const {boxes,deck}=game;
  const won=step===deck.length;
  const item=deck[step];
  const clue=won?'':'Range '+item.label.toLowerCase()+' avec '+boxes[item.box].name+'.';
  function guide(){
    assist(true);show(true);say(clue);
  }
  function put(i:number){
    if(won) return;
    if(i!==item.box) return guide();
    if(step+1===deck.length) complete('sort',helped);
    advance(step+1);show(false);
  }
  function restart(){
    setGame(deal());advance(0);assist(false);show(false);
  }
  return <Activity game="sort" prompt={won?'Bravo !':'Où ranges-tu '+item.label.toLowerCase()+' ?'} won={won} restart={restart}>
    {!won && <div className="sort-item" role="img" aria-label={item.label}>{item.image}</div>}
    <div className="sort-boxes">{boxes.map(({name,example},i)=>
      <button key={name} disabled={won} aria-label={'Boîte pour '+name} data-guide={hint && i===item.box} onClick={()=>put(i)}>
        <span className="sort-example">{example.image}</span>
        <span className="sort-pocket">{deck.slice(0,step).filter(card=>card.box===i).map(card=>
          <span key={card.label}>{card.image}</span>)}</span>
      </button>)}</div>
    {!won && <div className="feedback"><button onClick={guide}>{hint?clue:'Un indice ?'}</button></div>}
    <div className="steps">{deck.map((card,i)=><i key={card.label} data-filled={i<step}/>)}</div>
  </Activity>;
}
