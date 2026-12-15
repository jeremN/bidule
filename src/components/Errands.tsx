import { Item } from './ItemArt';
import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { missing, orders, produce, servings, shoppingList, supplies } from './errands';

function Bunny({index}:{index:number}){
  return <svg viewBox="0 0 100 94" aria-hidden="true" stroke="#282443" strokeWidth="3.5" fill={['#fffdf3','#f1b878','#b6bed6'][index]}>
    <path d="M28 42C-4 -5 40 -11 43 37H57C60 -11 104 -5 72 42C105 99 -5 99 28 42Z"/>
    <path d="M27 17L35 35M73 17L65 35" stroke="#ff9a9e" strokeLinecap="round" strokeWidth="6"/>
    <path d="M36 55V61M64 55V61M47 64H53M50 65Q45 74 41 68M50 65Q55 74 59 68" strokeLinecap="round" fill="none"/>
  </svg>;
}

type Game='market'|'share'|'satchel';
const rabbits=['blanc','roux','gris'];
export function Errands({game}:{game:Game}){
  const [level,setLevel]=useState<number>();
  const [step,advance]=useState(0);
  const [picked,pick]=useState<number[]>([]);
  const [study,show]=useState(true);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [pack,setPack]=useState<number[]>([]);
  useEffect(()=>{
    setLevel(Number(challenge(game)));
    setPack(shuffle(supplies.map((_,i)=>i)));
  },[game]);
  if(level===undefined)return null;
  const sharing=game==='share', memory=game==='satchel';
  const size=level+2;
  const options=sharing?rabbits.slice(0,size):memory?supplies:produce;
  const each=servings[level][step];
  const list=sharing?options.flatMap((_,i)=>Array<number>(each).fill(i)):
    memory?pack.slice(0,size):orders[level][step];
  const left=missing(list,picked);
  const done=left.length===0;
  const won=done && step===2;
  const observe=memory && study;
  const names=list.map(i=>supplies[i]).join(', ');
  const success=sharing?'Chacun a '+['','une carotte','deux carottes','trois carottes'][each]+' !':
    memory?'Tu as tout retrouvé !':'Le panier est complet !';
  const prompt=sharing?'Donne autant de carottes à chaque lapin. Touche un lapin pour le servir.':
    memory?observe?'Observe les objets de ton cartable.':'Retrouve les objets du cartable.':
    'Au marché, prends '+shoppingList(list)+'.';
  const clue=sharing?'Sers le lapin '+rabbits[left[0]]+'.':memory?'Cherche encore. Tu peux revoir les objets.':
    'Il manque encore '+shoppingList(left)+'.';
  function help(){
    assist(true);guide(true);
    if(memory){show(true);pick([]);}
    else say(clue);
  }
  function choose(i:number){
    if(done || observe)return;
    if(!left.includes(i)){
      if(memory){assist(true);guide(true);say(clue);}
      else help();
      return;
    }
    pick([...picked,i]);guide(false);
    if(step===2 && left.length===1)complete(game,helped);
  }
  function next(){
    if(won){setLevel(Number(challenge(game)));assist(false);}
    if(memory)setPack(shuffle(pack));
    advance(won?0:step+1);pick([]);guide(false);show(true);
  }
  return <Activity game={game} prompt={done?success:prompt} won={won} restart={next} praise={success}
    spoken={observe?prompt+' '+names+'.':done?success:prompt}>
    <div className={'errand '+game}>
      {sharing?<div className="goods" aria-label={left.length+' carottes restantes'}>
        {list.map((_,i)=><span key={i} data-used={i>=left.length}><Item id={2}/></span>)}
      </div>:<div className="goods" aria-label={memory?'Cartable':'Liste de courses'}>
        {(observe?list:memory?list.map((_,i)=>picked[i]):list).map((id,i)=>
          <span key={i} data-used={!memory && list.slice(0,i+1).filter(n=>n===id).length<=picked.filter(n=>n===id).length}>
            {id===undefined?'?':<Item id={id+(memory?3:0)}/>}
          </span>)}
      </div>}
      {observe?<button className="engins-link" onClick={()=>{show(false);guide(false);}}>Je suis prêt !</button>:
        <div className="stalls" style={{gridTemplateColumns:'repeat('+(sharing?size:3)+',1fr)'}}>
          {options.map((name,i)=>{
            const count=picked.filter(n=>n===i).length;
            return <button key={name} disabled={done || (memory && count>0)}
              aria-label={sharing?'Lapin '+name+', '+count+' carotte'+(count===1?'':'s'):name}
              data-guide={!memory && hint && i===left[0]} onClick={()=>choose(i)}>
              {sharing?<><Bunny index={i}/><span>{Array.from({length:count},(_,j)=><Item key={j} id={2}/>)}</span></>:
                <Item id={i+(memory?3:0)}/>}
            </button>;
          })}
        </div>}
      {game==='market' && <div className="goods basket" aria-label="Panier">
        {list.map((_,i)=><span key={i}>{picked[i]!==undefined && <Item id={picked[i]}/>}</span>)}
      </div>}
    </div>
    {!observe && <div className="feedback">{done?!won && <button className="engins-link" onClick={next}>Suite →</button>:
      <button onClick={help}>{memory?'Revoir les objets':hint?clue:'Un indice ?'}</button>}</div>}
    <div className="steps">{[0,1,2].map(i=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
