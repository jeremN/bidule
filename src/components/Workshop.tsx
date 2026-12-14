import { useState, useEffect, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { forecasts, weatherSymbol } from '../worlds/forecast';
import { Activity, say } from './Activity';
import { challenge, complete, type Game } from './progress';
import { shuffle } from './Games';
import { WorldArt, worlds } from './WorldArt';

const pictures = worlds.filter(w => ['/dinosaures','/ferme','/aquarium','/chantier','/espace','/rail','/fete','/meteo'].includes(w.to));
const pigments = ['#fa564b','#ffda32','#4292ef'];
const colors = ['rouge','jaune','bleu'];
const shapes = ['rond','carré','triangle'];
const amounts = ['un','deux','trois'];
const words = ['red','yellow','blue'];
const numbers = ['one','two','three'];
type Lesson = Extract<Game,'shapes'|'colors'|'pattern'|'odd'|'search'|'rainbow'|'numbers'|'sky'|'bulletin'>;
type Piece = { shape: number; color: number; picture?: number; dots?: number; forecast?: keyof typeof forecasts };

function Picture({ index }: {index: number}) {
  return <span className="world picture"><WorldArt world={pictures[index]} eager/></span>;
}

function Token({ piece }: {piece: Piece}) {
  if (piece.forecast) return <span className="block" dangerouslySetInnerHTML={{__html:weatherSymbol(piece.forecast)}}/>;
  if (piece.picture !== undefined) return <Picture index={piece.picture}/>;
  if (piece.dots) return <span className="biscuits">{Array.from({length:piece.dots}, (_,i) => <i key={i}/>)}</span>;
  return <svg className="block" viewBox="0 0 100 100" aria-hidden="true">
    <g fill={pigments[piece.color]} stroke="#282443" strokeWidth="5" strokeLinejoin="round">
      {piece.shape === 0 ? <circle cx="50" cy="50" r="41"/> :
        piece.shape === 1 ? <rect x="11" y="11" width="78" height="78" rx="8"/> :
        <path d="M50 7 96 87H4Z"/>}
    </g>
  </svg>;
}

function describe(piece: Piece) {
  if (piece.forecast) return String(forecasts[piece.forecast][0]);
  if (piece.picture !== undefined) return pictures[piece.picture].title;
  if (piece.dots) return amounts[piece.dots - 1];
  return shapes[piece.shape] + ' ' + colors[piece.color];
}

function deal(game: Lesson, target: number, hard: boolean) {
  const other = (target + 1) % 3;
  const tokens = (values: number[]) => values.map(shape => ({shape, color: 1}));
  const choices = hard ? [0,1,2] : [target, other];
  let pieces: Piece[];
  let prompt: string;
  let hint = '';
  let model: ReactNode;
  let matches: (piece: Piece) => boolean = p => p.shape === target;
  switch (game) {
    case 'shapes':
    case 'colors': {
      const byShape = game === 'shapes';
      prompt = byShape ? 'Touche toutes les formes comme celle-ci.' : 'Trouve tout ce qui a cette couleur.';
      const create = (value: number, size: number) => byShape ? {shape:value,color:size} : {color:value,shape:size};
      pieces = choices.flatMap(value => [create(value,0),create(value,2)]);
      matches = p => (byShape ? p.shape : p.color) === target;
      model = <Token piece={create(target,1)}/>;
      break;
    }
    case 'odd':
      prompt = 'Quelle forme est différente ?';
      pieces = tokens([target,...Array(hard ? 5 : 2).fill(other)]);
      break;
    case 'pattern':
      prompt = 'Quelle forme vient après ?';
      pieces = tokens(choices);
      model = <div className="sequence">{[target,other,target,other].map((shape,i) =>
        <Token key={i} piece={{shape,color:shape}}/>)}<span>?</span></div>;
      pieces.forEach(p => { p.color = p.shape; });
      break;
    case 'search': {
      prompt = 'Dans quelle image se cache ce détail ?';
      const ids = shuffle(pictures.map((_,i) => i)).slice(0,hard ? 4 : 2);
      pieces = ids.map(picture => ({picture,shape:0,color:0}));
      matches = p => p.picture === ids[0];
      model = <div className={'detail-view' + (hard ? ' close' : '')}><Picture index={ids[0]}/></div>;
      break;
    }
    case 'sky':
    case 'bulletin': {
      const keys = Object.keys(forecasts) as (keyof typeof forecasts)[];
      const key = keys[target];
      const others = shuffle(keys.filter(k => k !== key)).slice(0,hard ? 2 : 1);
      const [name,english,clue] = forecasts[key];
      prompt = String(game === 'sky' ? english : clue);
      hint = game === 'sky' ? String(name) : '';
      pieces = [key,...others].map(forecast => ({forecast,shape:0,color:0}));
      matches = p => p.forecast === key;
      break;
    }
    case 'rainbow':
      prompt = 'Find ' + words[target] + '!';
      pieces = choices.map(color => ({shape:0,color}));
      matches = p => p.color === target;
      hint = colors[target];
      break;
    case 'numbers':
      prompt = 'Find ' + numbers[target] + (target ? ' cookies!' : ' cookie!');
      pieces = choices.map(i => ({shape:0,color:0,dots:i+1}));
      matches = p => p.dots === target+1;
      hint = amounts[target] + (target ? ' biscuits' : ' biscuit');
  }
  return {pieces:shuffle(pieces), matches, prompt, model, hint};
}

function rounds(game: Lesson) {
  const hard = challenge(game);
  const targets = game === 'sky' || game === 'bulletin' ? Object.keys(forecasts).map((_,i) => i) : [0,1,2];
  return shuffle(targets).slice(0,3).map(target => deal(game,target,hard));
}

export function Workshop({game}: {game: Lesson}) {
  const [tasks,setTasks] = useState<ReturnType<typeof rounds>>([]);
  const [step,advance] = useState(0);
  const [selected,select] = useState<number[]>([]);
  const [miss,mark] = useState(-1);
  const [helped,assist] = useState(false);
  const [hint,show] = useState(false);
  useEffect(() => { setTasks(rounds(game)); }, [game]);
  if (!tasks.length) return null;
  const {pieces, matches, prompt, model, hint:translation} = tasks[step];
  const goal = pieces.filter(matches).length;
  const right = selected.length === goal;
  const won = right && step === tasks.length - 1;
  function next() {
    if (won) { setTasks(rounds(game)); assist(false); }
    advance(won ? 0 : step + 1);
    mark(-1); select([]); show(false);
    if (!won && tasks[step+1].prompt === prompt) say(prompt);
  }
  function pick(i: number) {
    if (!matches(pieces[i])) {
      mark(i); assist(true); say(describe(pieces[i]) + '. Essaie encore !');
      return;
    }
    mark(-1); select([...selected,i]);
    if (selected.length + 1 === goal && step === 2) complete(game,helped);
    else say(selected.length + 1 === goal ? 'Bravo !' : 'Encore une !');
  }
  return <Activity game={game} prompt={prompt} lang={translation ? 'en-GB' : 'fr-FR'} won={won} restart={next}>
    {model && <div className="example">{model}</div>}
    <div key={step} className={'tray size-' + pieces.length}>
      {pieces.map((p,i) => <button key={i} className={'tile ' + (selected.includes(i) ? 'right' : miss === i ? 'again' : '')}
        aria-label={describe(p)} disabled={right || selected.includes(i)} onClick={() => pick(i)}>
        <Token piece={p}/>
      </button>)}
    </div>
    <div className="feedback" aria-live="polite">
      {right ? !won && <button className="engins-link" onClick={next}>Bravo ! Suite →</button> :
        translation ? <button onClick={() => {assist(true);show(true);say(translation);}}>{hint ? translation : 'Aide en français'}</button> :
        miss !== -1 ? 'Essaie encore !' : selected.length ? 'Encore une !' : null}
    </div>
    {won && (game === 'sky' || game === 'bulletin') && <Link to="/meteo" className="engins-link">Explorer la vallée →</Link>}
    <div className="steps">{tasks.map((_,i) => <i key={i} data-filled={i < step || (i === step && right)}/>)}</div>
  </Activity>;
}

function puzzle() {
  const count = challenge('puzzle') ? 4 : 2;
  return { image: Math.floor(Math.random()*pictures.length), pieces: shuffle(Array.from({length:count},(_,i) => i)) };
}

export function Puzzle() {
  const [board, setBoard] = useState<ReturnType<typeof puzzle>>();
  const [placed,place] = useState(0);
  const [miss,mark] = useState(-1);
  const [helped,assist] = useState(false);
  useEffect(() => {setBoard(puzzle());},[]);
  if (!board) return null;
  const {image,pieces} = board;
  const won = placed === pieces.length;
  function pick(piece: number) {
    if (piece !== placed) { assist(true); mark(piece); say('Regarde la case jaune.'); return; }
    place(placed+1); mark(-1);
    if (placed+1 === pieces.length) complete('puzzle',helped);
    else say('Bien joué !');
  }
  return <Activity game="puzzle" prompt="Trouve le morceau de la case jaune." won={won}
    restart={() => { setBoard(puzzle()); place(0); mark(-1); assist(false); }}>
    <div className="puzzle-board">
      <Picture index={image}/>
      {pieces.map((_,i) => <span key={i} className={i < placed ? 'placed' : i === placed ? 'wanted' : ''}/>)}
    </div>
    <div className={'pieces parts-' + pieces.length}>
      {pieces.map((piece,i) => <button key={i} aria-label={'Morceau ' + (i+1)} className={'tile ' + (piece === miss ? 'again' : '')}
        disabled={piece < placed} onClick={() => pick(piece)}>
        <span style={{left: piece%2 ? '-100%' : 0, top: piece>1 ? '-100%' : 0}}><Picture index={image}/></span>
      </button>)}
    </div>
  </Activity>;
}
