import {Pilot} from './Pilot';

export function Tape({den,count,color}:{den:number;count:number;color:string}){
  return <svg viewBox="0 0 304 42" role="img" aria-label={count+' parts de taille 1 sur '+den}>
    {Array.from({length:2*den},(_,i)=><rect key={i} x={2+i*148/den+(i>=den?4:0)} y="4" width={148/den} height="34"
      fill={i<count?color:'#fffdf3'} stroke="#292543" strokeWidth="1.5"/>)}
  </svg>;
}

export function CM2MathArt({topic}:{topic:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#ffd499','#9bddff','#bdeaa4','#e1d4ff'][topic]}/>
    <g stroke="#292543" strokeWidth="4" strokeLinejoin="round">
      {topic===0?<><path d="M152 76Q199-14 283 76" fill="#fffdf3"/>
        <ellipse cx="216" cy="82" rx="82" ry="16" fill="#fffdf3"/>
        <path d="M134 82Q143 174 214 174Q288 174 298 82Q228 108 134 82Z" fill="#fa7667"/>
        <path d="M160 66L128 26" strokeWidth="13" strokeLinecap="round"/></>:
        topic===1?<g transform="translate(104 35) rotate(8)">
          {[4,6,8].map((n,i)=><svg key={n} y={i*49} width="198" height="42"><Tape den={n} count={n+i+1} color={['#ffcd57','#67d4be','#fa9180'][i]}/></svg>)}
        </g>:topic===2?<g transform="translate(140 17)">
          <rect width="132" height="171" fill="#ffbf52" rx="18"/>
          <rect x="12" y="12" width="108" height="44" rx="8" fill="#ecffff"/>
          <text x="66" y="43" fontSize="29" textAnchor="middle" fill="#292543" stroke="none">3,125</text>
          {Array.from({length:9},(_,i)=><rect key={i} x={14+i%3*37} y={68+Math.floor(i/3)*32} width="29" height="23" rx="6" fill={i===8?'#fa7667':'white'}/>)}
        </g>:<>
          <path d="M127 151H277L202 34Z" fill="#89d9ff"/>
          <path d="M202 34V151" strokeDasharray="5 6"/>
          <circle cx="235" cy="106" r="44" fill="#fff8" strokeWidth="8"/>
          <path d="M267 139L299 173" strokeWidth="15" strokeLinecap="round"/>
        </>}
    </g>
    <Pilot x={61} y={173} size={1.18} gesture="point"/>
  </svg>;
}
