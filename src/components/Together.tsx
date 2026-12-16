import { Organ } from './Organ';
import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { Face, Sense } from './Discovery';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { crossings, crossingRule, feelings, moods, organs, scenes } from './together';

type Game='friends'|'organs'|'crossing';
function prepare(game:Game){
  const hard=challenge(game);
  const pool=game==='crossing'?(hard?[0,1,2,3,4,5]:[0,1,2]):[0,1,2,3];
  return shuffle(pool).slice(0,hard?pool.length:3).map(target=>{
    const focus=game==='friends'?feelings[target]:target;
    const choices=shuffle([focus,...shuffle(pool.filter(i=>i!==focus)).slice(0,hard?3:1)]);
    return {target,hard,choices};
  });
}

export function Street({index}:{index:number}){
  const {green,traffic,ready,story}=crossings[index];
  return <svg viewBox="0 0 360 218" className="lab-scene" role="img" aria-label={story}>
    <rect width="360" height="218" fill="#a3dcff"/>
    <path d="M0 65V25H82V65H105V10H204V65H236V22H360V65" fill="#ffd88b" stroke="#282443" strokeWidth="3"/>
    {[16,49,121,153,252,322].map(x=><rect key={x} x={x} y="35" width="17" height="20" rx="3" fill="#619ac4"/>)}
    <rect y="63" width="360" height="155" fill="#fce4c5"/>
    <rect y="81" width="360" height="84" fill="#676981"/>
    {[0,1,2,3,4].map(i=><path key={i} d={'M144 '+(88+i*16)+'h91'} stroke="#fffdf3" strokeWidth="9"/>)}
    <g stroke="#282443" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M271 54V74"/>
      <rect x="248" y="5" width="46" height="55" rx="9" fill="#282443"/>
      <g stroke={green?'#82ff99':'#ff7165'} strokeWidth="5">
        <circle cx="271" cy="17" r="3"/>
        <path d={green?'M272 25L268 37L258 48M268 37L281 49M259 34L272 25L282 34':'M271 25V48M262 37V27H280V37'} fill="none"/>
      </g>
      {traffic && <g>
        <path d="M26 126L39 103H84L101 126" fill="#c6ecff"/>
        <path d="M61 104V126M15 118H5M12 132H2"/>
        <rect x="18" y="123" width="99" height="23" rx="9" fill="#ff685a"/>
        {[40,95].map(x=><circle key={x} cx={x} cy="146" r="10" fill="#393452"/>)}
      </g>}
      <g transform="translate(166 210)">
        <path d="M-9 0V-22H9V0M-12 -44L-25 -22M12 -43L35 -25L51 -32M51 -13L48 0M59 -13L62 0" fill="none" strokeWidth="7"/>
        <rect x="-16" y="-53" width="32" height="37" rx="9" fill="#557add"/>
        <circle cy="-65" r="16" fill="#a96138"/>
        <rect x="43" y="-33" width="25" height="22" rx="6" fill="#ffcd37"/>
        <circle cx="55" cy="-44" r="12" fill="#a96138"/>
        <path d="M41 -50Q56 -74 72 -50Z" fill="#ff7156"/>
        <circle cx="35" cy="-25" r="5" fill="#f3b385"/>
      </g>
      {green && <g transform="translate(65 181)">
        <rect x="-39" y="-22" width="78" height="36" rx="12" fill="#fffdf6"/>
        {ready?<path d="M-13 -6L-3 3L14 -12" stroke="#008457" strokeWidth="6" fill="none"/>:
          [-14,14].map(x=><g key={x}><circle cx={x} cy="-4" r="10" fill="white"/><circle cx={x-3} cy="-4" r="3"/></g>)}
      </g>}
    </g>
  </svg>;
}

export function Together({game}:{game:Game}){
  const [tasks,setTasks]=useState<ReturnType<typeof prepare>>([]);
  const [step,advance]=useState(0);
  const [hint,guide]=useState(false);
  const [helped,assist]=useState(false);
  const [response,respond]=useState<number>();
  const [done,solve]=useState(false);
  useEffect(()=>{setTasks(prepare(game));},[game]);
  if(!tasks.length)return null;
  const {target,choices,hard}=tasks[step];
  const won=done && step===tasks.length-1;
  const scene=scenes[target];
  const organ=organs[target];
  const crossing=crossings[target];
  const rule=game==='crossing'?crossingRule(crossing):'';
  const prompt=game==='friends'?'Le piaf dit « '+scene[0]+(hard?'':' '+scene[1])+' » Que pourrait-il ressentir ?':
    game==='organs'?organ[hard?2:1]:crossing.story+' Main dans la main, que faites-vous ?';
  const clue=game==='organs'?'Cherche '+organ[0].toLowerCase()+'.':rule;
  const success=game==='friends'?scene[response===0?2:3]+' À toi de le dire avec tes mots.':
    game==='organs'?organ[3]:rule;
  const listen=game==='friends' && response!==undefined && !done;
  const dialogue=listen?'Tu as choisi '+moods[response].toLowerCase()+'. Le piaf dit « '+scene[1]+' » Écouter ou proposer une idée ?':prompt;
  function help(){guide(true);assist(true);say(clue);}
  function choose(i:number){
    if(game==='friends'){
      if(response===undefined){respond(i);return;}
      respond(i);
    }else if(game==='organs'?i!==target:Boolean(i)!==crossing.ready)return help();
    solve(true);
    if(step===tasks.length-1)complete(game,helped);
  }
  function next(){
    if(won){setTasks(prepare(game));assist(false);}
    advance(won?0:step+1);solve(false);guide(false);respond(undefined);
  }
  return <Activity game={game} prompt={done?success:dialogue} won={won} praise={success} restart={next}>
    {game==='crossing'?<>
      <Street index={target}/>
      <div className="together-actions street-options">
        {['On attend','On traverse ensemble'].map((title,i)=><button key={title} disabled={done} data-right={done && Boolean(i)===crossing.ready} onClick={()=>choose(i)}>
          <svg viewBox="0 0 110 75" aria-hidden="true">
            {i===0?<path d="M40 68Q30 56 21 41Q17 31 27 32L38 43V17Q38 7 47 12L49 32V9Q50 1 58 7L59 32V12Q61 5 69 11V34L71 21Q73 13 81 19V47Q81 61 70 68Z" fill="#ff7666" stroke="#282443" strokeWidth="4" strokeLinejoin="round"/>:
              <g stroke="#282443" strokeWidth="6" strokeLinecap="round" fill="none">
                <circle cx="36" cy="14" r="9" fill="#557add"/><circle cx="77" cy="30" r="7" fill="#ffcd37"/>
                <path d="M36 26V43L19 65M36 43L48 65M17 41L36 27L58 43L77 40V52L67 65M77 52L88 65M77 40L93 46"/>
              </g>}
          </svg>{title}
        </button>)}
      </div>
    </>:game==='friends' && response!==undefined?<>
      <div className="friend-face"><Face mood={feelings[target]}/></div>
      <div className="together-actions">
        {['Écouter','Proposer'].map((title,i)=><button key={title} disabled={done} data-right={done && i===response} onClick={()=>choose(i)}>
          <Sense index={i===0?1:4}/>{title}
        </button>)}
      </div>
    </>:<div className="together-actions">
      {choices.map(i=><button key={i} disabled={done} data-right={(hint || done) && i===target} onClick={()=>choose(i)}>
        {game==='friends'?<Face mood={i}/>:<Organ kind={i}/>}
        {game==='friends'?moods[i]:organs[i][0]}
      </button>)}
    </div>}
    <div className="feedback" aria-live="polite">
      {won?<button onClick={()=>say(success)}>{success}</button>:done?<button className="engins-link" onClick={next}>Suite →</button>:
        game!=='friends' && <button onClick={help}>{hint?clue:'Un indice ?'}</button>}
    </div>
    <div className="steps">{tasks.map((_,i)=><i key={i} data-filled={i<step || (i===step && done)}/>)}</div>
  </Activity>;
}
