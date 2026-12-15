import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { missing, orders, produce, servings, shoppingList, supplies } from './errands';

const drawings=[
  <><path d="M40 23Q47 11 36 6" fill="none"/><path fill="#79c957" d="M41 18Q44 2 62 6Q60 20 41 18Z"/>
    <path fill="#ff6054" d="M40 23C6 6 1 57 25 71Q33 74 40 70Q53 76 61 66C78 41 67 10 40 23Z"/>
    <path stroke="white" d="M21 39Q22 32 28 32"/></>,
  <><path d="M40 22Q38 11 47 5" fill="none"/><path fill="#6db64b" d="M40 16Q37 3 21 6Q23 19 40 16Z"/>
    <path fill="#b9df48" d="M40 18C23 18 32 32 19 42C-8 80 88 86 60 41C49 30 55 18 40 18Z"/><path d="M23 55L27 48" stroke="white"/></>,
  <g transform="rotate(32 40 40)"><path fill="#69c259" d="M35 28Q10 1 34 15Q40 -7 46 14Q67 5 45 29Z"/>
    <path fill="#ff9133" d="M24 28Q40 18 56 28Q55 48 43 73Q38 79 34 68Z"/><path d="M27 37H37M52 47H43M33 59H38"/></g>,
  <g transform="rotate(40 40 40)"><rect x="30" y="4" width="20" height="58" rx="5" fill="#ff8694"/><path fill="#ffce39" d="M30 16H50V58H30Z"/><path fill="#ffdcaa" d="M30 58H50L40 76Z"/><path d="M40 22V52M39 71H41"/></g>,
  <g transform="rotate(-12 40 40)"><rect x="14" y="10" width="51" height="60" rx="6" fill="white"/><path fill="#628bff" d="M14 64V16Q14 10 20 10H65V58H20Q14 58 14 64Z"/><path d="M24 11V57M33 23H55M33 32H48"/></g>,
  <><rect x="30" y="6" width="20" height="18" rx="4" fill="#ffcf45"/><path fill="#4dd8cc" d="M30 19H50L60 35V65Q60 72 52 72H28Q20 72 20 65V35Z"/><path fill="#fffdf3" d="M20 39H60V56H20Z"/></>,
  <g fill="#cc8749"><circle cx="40" cy="53" r="18"/>{[23,57].map(x=><g key={x}><circle cx={x} cy="64" r="10"/><circle cx={x} cy="17" r="10"/></g>)}
    <circle cx="40" cy="30" r="21"/><ellipse fill="#ffdcab" cx="40" cy="36" rx="10" ry="8"/><path d="M31 25V26M49 25V26M38 34H42"/></g>,
  <g transform="rotate(-35 40 40)"><rect x="27" y="4" width="26" height="72" rx="3" fill="#ffd13f"/><path d="M27 14H40M27 24H34M27 34H40M27 44H34M27 54H40M27 64H34"/></g>,
  <><circle cx="40" cy="40" r="32" fill="#ff745d"/><path fill="#fff5da" d="M8 40Q40 11 72 40Q40 69 8 40Z"/><path fill="#55bdff" d="M40 8Q18 40 40 72Q62 40 40 8Z"/></>
];
export function Item({id}:{id:number}){
  return <svg viewBox="0 0 80 80" aria-hidden="true" stroke="#282443" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">{drawings[id]}</svg>;
}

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
