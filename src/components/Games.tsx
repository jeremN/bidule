import { useEffect, useState } from 'react';
import { Activity, say } from './Activity';
import { complete, read, challenge } from './progress';
import { Pilot } from './Pilot';
import { WorldArt, worlds } from './WorldArt';
import weather from '../art/dock/meteo.webp';

export function shuffle<T>(values: T[]) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function deal() {
  const pool = worlds.filter(w => ['/ferme','/dinosaures','/rail','/espace','/chantier','/aquarium'].includes(w.to));
  const pairs = shuffle(pool).slice(0, (read('pairs') === '3' || (read('pairs') !== '2' && challenge('memory'))) ? 3 : 2);
  return shuffle([...pairs, ...pairs]);
}

export function Memory() {
  const [deck, setDeck] = useState<ReturnType<typeof deal>>([]);
  const [misses, miss] = useState(0);
  const [open, flip] = useState<number[]>([]);
  const [found, match] = useState<string[]>([]);
  useEffect(() => { setDeck(deal()); }, []);
  useEffect(() => {
    if (open.length !== 2) return;
    const timer = setTimeout(() => flip([]), 1250);
    return () => clearTimeout(timer);
  }, [open]);
  function pick(index: number) {
    if (open.length === 2 || open.includes(index)) return;
    const card = deck[index];
    if (open.length && deck[open[0]] === card) {
      flip([]);
      match([...found, card.to]);
      if ((found.length + 1) * 2 === deck.length) complete('memory', misses > deck.length / 2);
      else say('Une paire !');
    } else {
      if (open.length) miss(misses + 1);
      flip([...open, index]);
      say(card.title);
    }
  }
  return <Activity game="memory" prompt="Trouve les images identiques !" won={!!deck.length && found.length * 2 === deck.length}
    restart={() => { match([]); miss(0); setDeck(deal()); }}>
    <div className={'pairs ' + (deck.length === 6 ? 'six' : '')}>
      {deck.map((card, i) => {
        const done = found.includes(card.to);
        const shown = done || open.includes(i);
        return <button key={i} className={'world tile' + (done ? ' right' : '')} onClick={() => pick(i)}
          disabled={done || open.length === 2} aria-label={shown ? card.title : 'Carte ' + (i+1)}>
          <span className="back">?</span>
          <span className="face" data-shown={shown}><WorldArt world={card} eager /></span>
        </button>;
      })}
    </div>
  </Activity>;
}

const phrases = ['It’s raining!', 'Look, a rainbow!', 'It’s snowing!'];
const labels = ['La pluie', 'L’arc-en-ciel', 'La neige'];
const numbers = ['un', 'deux', 'trois'];
export function English() { return <Quiz english />; }
export function Count() { return <Quiz english={false} />; }

function Quiz({ english }: { english: boolean }) {
  const [order, setOrder] = useState<number[]>([]);
  const [step, advance] = useState(0);
  const [answer, choose] = useState<number | null>(null);
  const [helped, assist] = useState(false);
  const [hint, help] = useState(false);
  const target = order[step];
  const right = answer === target;
  const won = right && step === 2;
  const game = english ? 'weather' : 'count';
  useEffect(() => { setOrder(shuffle([0,1,2])); }, []);
  if (!order.length) return null;
  function pick(i: number) {
    choose(i);
    if (i !== target) { assist(true); say(english ? labels[i] : numbers[i]); }
    else if (step === 2) complete(game, helped);
    else say(english ? labels[i] : numbers[i]);
  }
  function next() {
    if (won) { assist(false); setOrder(shuffle([0,1,2])); }
    advance(won ? 0 : step + 1);
    choose(null);
    help(false);
  }
  return <Activity game={game} prompt={english ? phrases[target] : 'Combien de piafs vois-tu ?'}
      lang={english ? 'en-GB' : 'fr-FR'} won={won} restart={next}>
    {!english && <svg key={step} className="perch" viewBox="0 0 360 128" role="img" aria-label={numbers[target] + ' sur le fil'}>
      <path d="M0 94Q180 116 360 94" fill="none" stroke="#282443" strokeWidth="5"/>
      {Array.from({length:target+1}, (_,i) => {
        const offset = (i - target / 2) * 106;
        return <Pilot key={i} x={180+offset} y={104-offset*offset/3000} size={1.22} flip={i === 2}/>;
      })}
    </svg>}
    <div className="choices">
      {numbers.map((n,i) => <button key={n} disabled={right} onClick={() => pick(i)}
        aria-label={english ? labels[i] : n} className={'tile ' + (answer === i ? right ? 'right' : 'again' : '')}>
        {english ? <img alt="" src={weather} style={{transform:'translateY(-'+ i*100/3 +'%)'}}/> :
          <>{i+1}<span className="dots">{'●'.repeat(i+1)}</span></>}
      </button>)}
    </div>
    <div className="feedback" aria-live="polite">
      {right ? !won && <button className="engins-link" onClick={next}>Bravo ! Suite →</button> :
        english ? <button className="engins-link" onClick={() => {assist(true); help(true); say(labels[target]);}}>
          {hint ? labels[target] : 'Aide en français'}</button> :
        answer !== null && 'Essaie encore !'}
    </div>
    <div className="steps" aria-label="Progression">{order.map((_,i) => <i key={i} data-filled={i < step || (i === step && right)} />)}</div>
  </Activity>;
}
