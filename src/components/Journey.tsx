import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Animal, animals } from './Animal';
import { WorldArt, worlds } from './WorldArt';
import { challenge, complete } from './progress';
import { quantities } from './middle';
import { stations, lengths, calendar, visits, days } from './journey';

type JourneyGame='wagon'|'measure'|'days';
function Wagon({count}:{count:number}){
  return <div className="passenger-car" aria-label={count+' voyageurs'}>
    {animals.map(([kind],i)=><span key={kind}>{i<count && <Animal kind={kind}/>}</span>)}
  </div>;
}

function Visit({index}:{index:number}){
  return <WorldArt world={worlds.find(w=>w.to===visits[index][0])!} eager/>;
}

function passengers(n:number){
  return n===1?'un voyageur':quantities[n]+' voyageurs';
}

export function Journey({game}:{game:JourneyGame}){
  const [level,setLevel]=useState<number>();
  const [step,advance]=useState(0);
  const [count,place]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [done,solve]=useState(false);
  useEffect(()=>{setLevel(Number(challenge(game)));},[game]);
  if(level===undefined)return null;
  const hard=level===1;
  const rounds=game==='wagon'?4:3;
  const won=done && step===rounds-1;
  const [start,change]=stations[level][step];
  const total=start+change;
  const amount=Math.abs(change);
  const remaining=amount-count;
  const visible=done || hint && hard?total:start+Math.sign(change)*count;
  const boarding=change>0;
  const action=boarding?'montent':'descendent';
  const group=passengers(amount);
  const length=game==='measure'?lengths[level][step]:0;
  const {today,offset,answer,options}=calendar(game==='days'?step:0,hard);
  const day=days[offset+1];
  const destination=visits[today][1];
  const question=offset===0?'Où est-il aujourd’hui ?':offset<0?'Où était-il hier ?':'Où ira-t-il demain ?';
  const ready=hard || remaining===0;
  const prompt=game==='days'?'Aujourd’hui, le piaf est '+destination+'. '+question:
    game==='measure'?'Aligne les cubes pour faire la même longueur que la planche.':
    !ready?'Fais '+(boarding?'monter ':'descendre ')+passengers(remaining)+'.':
    (hard && !hint?'Il y a '+passengers(start)+'. '+group[0].toUpperCase()+group.slice(1)+' '+action+'. ':'')+'Combien de voyageurs dans le wagon ?';
  const clue=game==='days'?(offset===0?'Cherche la carte jaune.':offset<0?'Hier, c’est juste avant la carte jaune.':'Demain, c’est juste après la carte jaune.'):
    game==='measure'?(count<length?'Ajoute encore un cube.':count>length?'Enlève un cube.':'Les deux bouts sont alignés. Vérifie !'):
    'Compte les animaux dans les fenêtres.';
  const success=game==='days'?day+', le piaf '+['était','est','ira'][offset+1]+' '+visits[answer][1]+'.':
    game==='measure'?'La planche mesure '+quantities[length]+' cubes.':
    quantities[start][0].toUpperCase()+quantities[start].slice(1)+(boarding?' plus ':' moins ')+quantities[amount]+', ça fait '+quantities[total]+' !';
  function help(){assist(true);guide(true);if(game!=='wagon' || !hard || hint)say(clue);}
  function check(right:boolean){
    if(done)return;
    if(!right)return help();
    solve(true);guide(false);
    if(step===rounds-1)complete(game,helped);
    else say(success);
  }
  function next(){
    if(won){setLevel(Number(challenge(game)));assist(false);}
    advance(won?0:step+1);solve(false);guide(false);place(0);
  }
  return <Activity game={game} prompt={hint && game==='wagon' && hard?clue:prompt} won={won} restart={next} praise={success}>
    {game==='wagon'?<>
      <Wagon count={visible}/>
      {ready?<div className="letter-choices fares">
        {Array.from({length:hard?6:4},(_,i)=><button key={i} className="tile" disabled={done}
          data-match={done && i+1===total} onClick={()=>check(i+1===total)}>{i+1}</button>)}
      </div>:<button className="engins-link board-animal" onClick={()=>place(count+1)}>
        <Animal kind={animals[boarding?visible:visible-1][0]}/>{boarding?'Monter':'Descendre'}
      </button>}
    </>:game==='measure'?<>
      <div className="workbench" data-help={hint || done || !hard}>
        <div className="plank" style={{width:length/6*100+'%'}}/>
        <div className="unit-row">{Array.from({length:6},(_,i)=>
          <span key={i} data-full={i<count}>{(hint || done) && i<count?i+1:''}</span>)}</div>
      </div>
      <div className="unit-buttons">
        <button className="engins-link" aria-label="Enlever un cube" disabled={done || !count} onClick={()=>{place(count-1);guide(false);}}>−</button>
        {!done && <button className="engins-link" disabled={!count} onClick={()=>check(count===length)}>Vérifier</button>}
        <button className="engins-link" aria-label="Ajouter un cube" disabled={done || count===6} onClick={()=>{place(count+1);guide(false);}}>+</button>
      </div>
    </>:<>
      <div className="day-strip" data-long={hard}>
        {options.map(i=><button className="world" key={i} disabled={done} data-today={i===today}
          data-answer={(hint || done) && i===answer} aria-label={visits[i][1]} onClick={()=>check(i===answer)}>
          <Visit index={i}/>
          <span>{i===today?'Aujourd’hui':Math.abs(i-today)===1 && (!hard || hint || done)?days[i-today+1]:'•'}</span>
        </button>)}
      </div>
      <div className="day-focus world"><Visit index={done?answer:today}/><span>{done?day:'Aujourd’hui'}</span></div>
    </>}
    <div className="feedback journey-feedback" aria-live="polite">
      {done?<><strong>{success}</strong>{!won && <button className="engins-link" onClick={next}>
        {game==='days'?'Jour suivant →':'Suite →'}</button>}</>:game!=='wagon' || ready?
        <button onClick={help}>{hint?clue:'Un indice ?'}</button>:null}
    </div>
    <div className="steps">{Array.from({length:rounds},(_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
