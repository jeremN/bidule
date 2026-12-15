import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { shuffle } from './Games';
import { challenge, complete, read } from './progress';
import { Animal, animals } from './Animal';
import { WorldArt, worlds } from './WorldArt';
import { actions, transport } from './language';
import { Face, Sense, babies, emotions, senses } from './Discovery';
import { objects, moments, ObjectCard, Moment } from './Everyday';
import { Season, seasons } from './Seasons';
import { englishCard, isTheme, vocabulary } from './english';
import { EnglishArt } from './EnglishArt';
import { Pilot } from './Pilot';
import { MachineCard, vehicles } from './MachineCard';

const places = ['sur la table','sous la table','à côté de la table'];
const syllables = [
  [animals[0],'chapeau','cha'],
  [animals[4],'moulin','mou'],
  [animals[5],'cadeau','ca'],
  [animals[3],'collier','co']
] as const;
const farmWords=['cat','dog','cow','pig','sheep','duck'] as const;
const homeWords=['toothbrush','spoon','umbrella','comb','pencil','key'] as const;
// Only one animal per ending. Mouton and cochon would both rhyme with bouton.
const rhymes=[
  [animals[0],'chocolat'],[animals[1],'magicien'],[animals[2],'moustache'],
  [animals[4],'bouton'],[animals[5],'foulard']
] as const;
const bank = {...vocabulary,rhymes,seasons,farmWords,homeWords,objects,moments,syllables,position:places,words:vehicles,animals,actions,transport,babies,emotions,senses};
type Listening = keyof typeof bank;

export function isListening(id:string):id is Listening {
  return Object.hasOwn(bank,id);
}

function question(game:Listening,i:number) {
  if(isTheme(game)){
    return {...englishCard(game,i),image:<EnglishArt game={game} index={i}/>};
  }
  if (game==='farmWords' || game==='homeWords') {
    const farm=game==='farmWords';
    const label=bank[game][i];
    const translation=farm ? animals[i][1] : objects[i][0];
    return {label,prompt:'Find the '+label+'!',explanation:'The '+label+'.',translation,
      image:farm ? <Animal kind={animals[i][0]}/> : <ObjectCard index={i}/>};
  }
  if (game==='seasons') {
    const [label,prompt,explanation]=seasons[i];
    return {label,prompt,explanation,image:<Season index={i}/>};
  }
  if (game==='objects' || game==='moments') {
    const [label,prompt,explanation]=bank[game][i];
    return {label,prompt,explanation,image:game==='objects'?<ObjectCard index={i}/>:<Moment index={i}/>};
  }
  if (game==='emotions' || game==='senses') {
    const [label,line,explanation]=bank[game][i];
    const prompt=game==='emotions' ? line+' Trouve le piaf.' : line;
    return {label,prompt,explanation,image:game==='emotions'?<Face mood={i}/>:<Sense index={i}/>};
  }
  if (game==='rhymes') {
    const [[kind,label],word]=rhymes[i];
    return {label,prompt:'Quel animal rime avec « '+word+' » ?',
      explanation:label+' rime avec '+word+'. Écoute la fin. '+kind+', '+word+' !',image:<Animal kind={kind}/>};
  }
  if (game==='syllables') {
    const [[kind,label],word,sound]=syllables[i];
    return {label,prompt:'Quel animal commence comme « '+word+' » ?',
      explanation:word+' et '+kind+' commencent par « '+sound+' ».',image:<Animal kind={kind}/>};
  }
  if (game==='babies') {
    const [kind,label]=animals[i];
    const baby=babies[i];
    return {label,prompt:'Quel animal a pour petit '+baby+' ?',explanation:label+' et '+baby+'.',
      image:<Animal kind={kind}/>};
  }
  if (game==='position') {
    const label='Le piaf est '+places[i];
    return {label,prompt:'Trouve le piaf '+places[i]+' !',explanation:label+'.',image:<Table place={i}/>};
  }
  if (game==='words') {
    const [,label,explanation]=vehicles[i];
    return {label,prompt:'Trouve '+label+' !',explanation,
      image:<MachineCard index={i}/>};
  }
  if (game==='animals') {
    const [kind,label,cry,explanation]=animals[i];
    return {label,prompt:'Qui fait « '+cry+' » ?',explanation,image:<Animal kind={kind}/>};
  }
  const [scene,label,prompt,explanation]=bank[game][i];
  return {label,prompt,explanation,image:<span className="world picture">
    <WorldArt world={worlds.find(w=>w.to === scene)!} eager/></span>};
}

function questions(game: Listening) {
  const count = challenge(game) ? 3 : 2;
  const pool = bank[game].map((_,i)=>i);
  const targets=game==='moments' || game==='seasons' ? pool : shuffle(pool).slice(0,3);
  return targets.map(target => {
    const others = shuffle(pool.filter(i => i !== target)).slice(0,count-1);
    return {target, choices:shuffle([...others,target])};
  });
}

export function Table({place}: {place:number}) {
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
  const current=question(game,target);
  const {prompt,explanation,image}=current;
  const translation=current.translation;
  const lang=translation?'en-GB':'fr-FR';
  const wide = game==='actions' || game==='transport' || game==='words';
  const right = answer === target;
  const won = right && step === tasks.length - 1;
  function pick(i:number) {
    choose(i);
    if (i !== target) {
      assist(true);
      say(question(game,i).label + '. ' + prompt,lang);
    } else {
      if (step === tasks.length-1) complete(game,helped);
      else say(explanation,lang);
    }
  }
  function next() {
    if (won) {setTasks(questions(game)); assist(false);}
    choose(undefined); show(false); advance(won ? 0 : step + 1);
  }
  return <Activity game={game} prompt={prompt} lang={lang} praiseLang={lang} praise={current.translation?'Well done! '+explanation:game==='rhymes'?'Bravo ! '+explanation:undefined} won={won} restart={next}>
    <div key={step} className={'listening ' + (wide ? 'vehicles' : '')}>
      {choices.map(i => {
        const card=question(game,i);
        return <button key={i} lang={lang} aria-label={card.label} disabled={right} onClick={() => pick(i)}
          className={'tile ' + (answer===i ? right ? 'right' : 'again' : '')}>
          {card.image}
        </button>;
      })}
    </div>
    <div className="lesson-note" aria-live="polite">
      {right || hint ? <button onClick={() => say(explanation,lang)}>
          {!right && <span className="clue-image">{image}</span>}
          <span><span lang={lang}>{explanation}</span>{current.translation && <small className="gloss">{current.translation}</small>}</span>
        </button> :
        <button className="engins-link" onClick={() => {assist(true);show(true);say(explanation,lang);}}>Un indice ?</button>}
      {translation && !!window.speechSynthesis && read('voice')!=='off' && (right || hint) && <button className="translate-word" onClick={()=>say(translation)}>
        Écouter en français
      </button>}
    </div>
    {!won && right && <div className="feedback"><button className="engins-link" onClick={next}>Suite →</button></div>}
    <div className="steps">{tasks.map((_,i) => <i key={i} data-filled={i<step || (i===step && right)}/>)}</div>
  </Activity>;
}
