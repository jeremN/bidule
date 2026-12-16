import {colors,places} from './ce1Maths';
import {Pilot} from './Pilot';

export function Biscuit(){
  return <svg viewBox="-25 -25 50 50" aria-hidden="true">
    <circle r="22" stroke="#382441" strokeWidth="3" fill="#ec994d"/>
    <circle cx="-2" cy="-2" r="18" fill="#ffca78"/>
    {[[-10,7],[9,9],[-8,-10],[1,0],[11,-8]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.5" fill="#734334"/>)}
  </svg>;
}

export function Beads({n,index}:{n:number;index:number}){
  return <svg viewBox="0 0 84 146" role="img" aria-label={n+' '+(n>1?places[index]:places[index].slice(0,-1))}>
    {(n>10?[21,63]:[42]).map((x,col)=><g key={col} stroke="#292541" strokeWidth="2">
      <rect x={x-4} y="4" width="8" height="136" rx="4" fill="#d39a66"/>
      {Array.from({length:Math.min(10,n-10*col)},(_,j)=><g key={j} transform={`translate(${x} ${131-j*13})`}>
        <rect x="-18" y="-6" width="36" height="12" rx="6" fill={colors[index]}/>
        <path d="M-11-2H-1" stroke="white" opacity=".8" strokeLinecap="round"/>
      </g>)}
    </g>)}
    <rect x="2" y="136" width="80" height="8" fill="#ffb258" stroke="#292541" strokeWidth="2" rx="4"/>
  </svg>;
}

export function MathsCover({track}:{track:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#9be5ff','#ffe198','#ffc1b5','#b2ebce'][track]}/>
    <path d="M0 136Q134 111 320 129V205H0" fill="#fff5ce"/>
    <Pilot x={75} y={172} size={1.42} gesture="point" outfit={track>=2?'baker':undefined}/>
    {track===0&&[4,8,6].map((n,i)=><svg key={n} x={133+i*59} y="41" width="58" height="141"><Beads n={n} index={2-i}/></svg>)}
    {track===1&&<g transform="rotate(6 224 87)" stroke="#292541" strokeWidth="4">
      <rect x="155" y="26" width="137" height="148" rx="15" fill="#599ad9"/>
      <rect x="167" y="37" width="112" height="42" rx="7" fill="#fffdf3"/>
      <text x="223" y="67" textAnchor="middle" stroke="none" fill="#292541" fontSize="28">246 + 38</text>
      {[0,1,2,3,4,5].map(i=><rect key={i} x={167+i%3*39} y={89+Math.floor(i/3)*36} width="33" height="29" rx="6" fill={i===5?'#ff8b67':'#ffdf60'}/>)}
    </g>}
    {track===2&&<><circle cx="224" cy="104" r="82" fill="#bdeaff" stroke="#292541" strokeWidth="4"/>
      <circle cx="224" cy="104" r="65" fill="white"/>
      {[0,1,2,3].map(i=><svg key={i} x={173+i%2*52} y={53+Math.floor(i/2)*52} width="50" height="50"><Biscuit/></svg>)}</>}
    {track===3&&<g transform="translate(224 101)" stroke="#292541" strokeWidth="4">
      <circle r="74" fill="#fffdf6"/><path d="M0 0V-74A74 74 0 1 0 74 0Z" fill="#ff8268"/>
      <path d="M-74 0H74M0-74V74"/>
      {[-1,1].map(x=><circle key={x} cx={x*31} cy="30" r="11" fill="#fff4b1"/>)}
      <circle cx="-31" cy="-30" r="11" fill="#fff4b1"/>
    </g>}
  </svg>;
}
