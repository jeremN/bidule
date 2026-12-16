import {useEffect,useState} from 'react';
import {Activity,say} from './Activity';
import {challenge,complete} from './progress';
import {Bus,Meadow} from './CountScenes';
import {problems,type CountGame} from './upperPractice';

export function UpperCount({game}:{game:CountGame}){
  const [hard,level]=useState(false);
  const [round,advance]=useState(0);
  const [moves,move]=useState(0);
  const [dots,draw]=useState<number[]>([]);
  const [done,solve]=useState(false);
  const [helped,assist]=useState(false);
  const [shown,show]=useState(false);
  const [hint,guide]=useState('');
  useEffect(()=>level(challenge(game)),[game]);
  const rabbits=game==='burrow';
  const tasks=problems(game,hard);
  const {start,change,answer,visible}=tasks[round];
  const steps=rabbits?1:Math.abs(change);
  const ready=moves===steps;
  const won=done&&round===tasks.length-1;
  const boarding=change>0;
  const onBus=start+Math.sign(change)*moves;
  const count=shown||!hard?dots.length:undefined;
  const before=rabbits?'Compte les '+start+' lapins avant la cachette.':
    (moves?'Encore '+(steps-moves)+' à faire '+(boarding?'monter':'descendre')+'.':
      start+' passagers. Fais '+(boarding?'monter ':'descendre ')+steps+(steps===1?' passager.':' passagers.'));
  const question=rabbits?'Il y avait '+start+' lapins. Dessine un point par lapin caché.':
    start+' au départ, '+steps+(boarding?(steps===1?' monte. ':' montent. '):' descendent. ')+'Dessine un point par passager dans le bus.';
  const result=rabbits?visible+' dehors et '+answer+' en cachette. Les voilà tous les '+start+' !':
    start+' passagers, '+(boarding?'et '+steps+' de plus':'puis '+steps+' de moins')+'. Il y en a '+answer+' maintenant.';
  const family=rabbits?'Cache des cubes avec un adulte et explique comment tu les retrouves.':
    'Rejoue le trajet avec des jouets et dessine les passagers sur une feuille.';
  function reset(){
    move(0);draw([]);guide('');solve(false);show(false);
  }
  function replay(){level(challenge(game));advance(0);assist(false);reset();}
  function check(){
    if(dots.length===answer){
      solve(true);guide('');
      if(round===tasks.length-1)complete(game,helped);
    }else{
      assist(true);show(true);
      guide(dots.length<answer?'Il manque des points. Ajoute-en.':'Il y a trop de points. Touche un point pour l’effacer.');
    }
  }
  function reveal(){
    assist(true);show(true);
    guide(rabbits?'Tu vois '+visible+' lapins. Compte de '+(visible+1)+' jusqu’à '+start+' en ajoutant un point à chaque fois.':
      'Compte les passagers dans les fenêtres, rangée par rangée.');
  }
  return <Activity game={game} prompt={done?result:ready?hint||question:before}
    won={won} restart={replay} praise={result+' '+family}>
    <section className="gs-work gs-count">
      <div className="gs-scene">
        {rabbits?<Meadow count={ready&&!done?visible:start} hidden={ready&&!done} found={done?answer:0}/>:
          <Bus count={onBus} covered={hard&&ready&&!shown&&!done}/>}
      </div>
      {!ready?<div className="gs-actions">
        <button onClick={()=>move(moves+1)}>{rabbits?'Cache-cache !':boarding?'↑ Faire monter':'↓ Faire descendre'}</button>
      </div>:<>
        <div className="gs-dots" role="group" aria-label="Mon dessin">
          {Array.from({length:hard?10:6},(_,i)=><button key={i} aria-label={'Case '+(i+1)}
            aria-pressed={dots.includes(i)} disabled={done}
            onClick={()=>{
              const next=dots.includes(i)?dots.filter(n=>n!==i):[...dots,i];
              draw(next);guide('');
              if(!hard)say(String(next.length));
            }}/>)}
        </div>
        {done?<div className="gs-actions">
          <strong>{won?result+' '+family:'Raconte comment tu as trouvé.'}</strong>
          {!won&&<button onClick={()=>{advance(round+1);reset();}}>Suite →</button>}
        </div>:<div className="gs-actions">
          <button onClick={reveal}>Un indice</button>
          <button onClick={check}>Vérifier {count!==undefined?count:''} ✓</button>
        </div>}
      </>}
      <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<round||i===round&&done}/>)}</div>
    </section>
  </Activity>;
}
