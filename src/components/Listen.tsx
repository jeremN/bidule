import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete } from './progress';
import { Pilot } from './Pilot';
import machines from '../art/dock/chantier.webp';

const vehicles = [
  [0,'la pelleteuse','Elle creuse avec son godet.'],
  [1,'le camion-benne','Il transporte la terre dans sa benne.'],
  [5,'la grue','Elle soulève les charges avec son crochet.'],
  [7,'la bétonnière','Sa cuve tourne pour mélanger le béton.'],
  [9,'le bulldozer','Il pousse la terre avec sa grande lame.'],
  [11,'le rouleau compresseur','Il tasse le sol avec son rouleau.']
] as const;
const places = ['sur la table','sous la table','à côté de la table'];
type Listening = 'position'|'words';

function questions(game: Listening) {
  const count = challenge(game) ? 3 : 2;
  const pool = game === 'words' ? vehicles.map((_,i) => i) : [0,1,2];
  return shuffle(pool).slice(0,3).map(target => {
    const others = shuffle(pool.filter(i => i !== target)).slice(0,count-1);
    return {target, choices:shuffle([...others,target])};
  });
}

function Table({place}: {place:number}) {
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    <rect width="170" height="150" fill="#c6efff"/>
    <path d="M0 126H170V150H0Z" fill="#ace08e"/>
    <g fill="#cf8054" stroke="#282443" strokeWidth="4">
      <rect x="14" y="75" width="12" height="60" rx="3"/>
      <rect x="94" y="75" width="12" height="60" rx="3"/>
      <rect x="6" y="64" width="108" height="16" rx="5" fill="#ffa65b"/>
    </g>
    <Pilot x={place===2 ? 145 : 65} y={place===0 ? 63 : 134} size={.74}/>
  </svg>;
}

export function Listen({game}: {game:Listening}) {
  const [tasks,setTasks] = useState<ReturnType<typeof questions>>([]);
  const [step,advance] = useState(0);
  const [answer,choose] = useState<number>();
  const [helped,assist] = useState(false);
  const [hint,show] = useState(false);
  useEffect(() => {setTasks(questions(game));},[game]);
  if (!tasks.length) return null;
  const {target,choices} = tasks[step];
  const words = game === 'words';
  const label = (i:number) => words ? vehicles[i][1] : 'Le piaf est ' + places[i];
  const prompt = words ? 'Trouve ' + label(target) + ' !' : 'Trouve le piaf ' + places[target] + ' !';
  const explanation = words ? vehicles[target][2] : label(target) + '.';
  const right = answer === target;
  const won = right && step === tasks.length - 1;
  function pick(i:number) {
    choose(i);
    if (i !== target) {
      assist(true);
      say(label(i) + '. ' + prompt);
    } else {
      if (step === tasks.length-1) complete(game,helped);
      else say(explanation);
    }
  }
  function next() {
    if (won) {setTasks(questions(game)); assist(false);}
    choose(undefined); show(false); advance(won ? 0 : step + 1);
  }
  return <Activity game={game} prompt={prompt} won={won} restart={next}>
    <div key={step} className={'listening ' + (words ? 'vehicles' : '')}>
      {choices.map(i => <button key={i} aria-label={label(i)} disabled={right} onClick={() => pick(i)}
        className={'tile ' + (answer===i ? right ? 'right' : 'again' : '')}>
        {words ? <img src={machines} alt="" style={{top: -100*vehicles[i][0]+'%'}}/> : <Table place={i}/>}
      </button>)}
    </div>
    <div className="lesson-note" aria-live="polite">
      {right ? <button onClick={() => say(explanation)}>{explanation}</button> :
        hint ? <button onClick={() => say(explanation)}>{words ?
          <span className="machine-hint"><img src={machines} alt="" style={{top:-100*vehicles[target][0]+'%'}}/></span>
          : <Table place={target}/>}{explanation}</button> :
        <button className="engins-link" onClick={() => {assist(true);show(true);say(explanation);}}>Un indice ?</button>}
    </div>
    {!won && right && <div className="feedback"><button className="engins-link" onClick={next}>Suite →</button></div>}
    <div className="steps">{tasks.map((_,i) => <i key={i} data-filled={i<step || (i===step && right)}/>)}</div>
  </Activity>;
}
