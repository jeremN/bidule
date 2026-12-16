import { Pilot } from './Pilot';
import { type Garden,type State } from './piafCode';

export function Cherry({x=0,y=0}:{x?:number;y?:number}){
  return <g transform={`translate(${x} ${y})`} stroke="#282443" strokeWidth="3" strokeLinejoin="round">
    <path d="M-15 9Q-11-12 8-29Q7-10 14 8" fill="none" strokeWidth="5"/>
    <path d="M8-29Q-17-44-31-21Q-9-13 8-29Z" fill="#27ae70"/>
    <circle cx="-14" cy="12" r="18" fill="#ed3858"/><circle cx="15" cy="15" r="18" fill="#ff544d"/>
    <path d="M-24 10Q-23 5-18 4M6 13Q7 8 12 7" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
  </g>;
}

export function CodeGarden({garden,state,done}:{garden:Garden;state:State;done:boolean}){
  const x=(i:number)=>50+i%5*100,y=(i:number)=>50+Math.floor(i/5)*100;
  const pos=(i:number)=>'colonne '+(i%5+1)+', ligne '+(Math.floor(i/5)+1);
  return <svg viewBox="0 0 500 300" className="code-garden" role="img"
    aria-label={`Piaf en ${pos(state.at)}. Panier en ${pos(garden.basket)}. Cerises : ${state.left.map(pos).join(', ')||'toutes cueillies'}. Mares : ${garden.ponds.map(pos).join(', ')||'aucune'}.`}>
    {Array.from({length:15},(_,i)=><g key={i} transform={`translate(${x(i)} ${y(i)})`}>
      <rect x="-50" y="-50" width="100" height="100" fill={i%2?'#bfea97':'#a8e385'} stroke="#6ebc75" strokeWidth="2"/>
      <path d="M-36 25L-32 31L-28 21M23-29L27-23L31-32" fill="none" stroke="#77c774" strokeWidth="5" strokeLinecap="round"/>
      {garden.ponds.includes(i)?<g stroke="#325a84" strokeWidth="3">
        <path d="M-40 0Q-43-42 2-38T41 5Q39 42-7 38T-40 0Z" fill="#56c9f8"/>
        <path d="M-28-14Q-21-26-8-26M4 20Q11 25 21 20" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/>
        <path d="M21-10A17 14 0 1 1 17-17L7-10Z" fill="#65d87a"/>
      </g>:i===garden.basket?<g stroke="#282443" strokeWidth="4" strokeLinejoin="round">
        <path d="M-30 4C-32-53 32-53 30 4" stroke="#955330" strokeWidth="9" fill="none"/>
        <path d="M-38-4H38L29 32H-29Z" fill="#ed9646"/>
        <path d="M-15 1L-12 28M0 1V28M15 1L12 28M-30 16H30" stroke="#b36132"/>
        <rect x="-41" y="-8" width="82" height="12" rx="6" fill="#ffcf64"/>
      </g>:state.left.includes(i)?<Cherry/>:i%3===0&&<g fill="white">
        <circle cx="-17" cy="-13" r="9"/><circle cx="-17" cy="-13" r="4" fill="#ffad32"/>
      </g>}
    </g>)}
    <g className="code-pilot" style={{transform:`translate(${x(state.at)}px, ${y(state.at)}px)`}}>
      <ellipse cy="29" rx="37" ry="10" fill="#345638" opacity=".25"/>
      <Pilot x={4} y={31} size={.91} gesture={done?'cheer':undefined}/>
      {done&&<g transform="translate(-29 -26) scale(.51)"><Cherry/></g>}
    </g>
  </svg>;
}
