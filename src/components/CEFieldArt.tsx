import {Place} from './CPFieldArt';
import {Sign} from './FireflyArt';
import {Pilot} from './Pilot';
import {series} from './ce1Discovery';

export function Observation({topic,at}:{topic:number;at:number}){
  return <svg viewBox="0 0 200 160" aria-label={series[topic].notes[at]} role="img" stroke="#282443" strokeWidth="3" strokeLinejoin="round">
    <rect width="200" height="160" fill={['#bdebff','#ede1ff','#afe497'][topic]} stroke="none"/>
    {topic===0?<g>
      <rect y="115" width="200" height="45" fill="#ffca88" stroke="none"/>
      <path d="M37 73L48 144H152L163 73Z" fill="#86d5fb"/>
      <path d="M44 94Q52 80 66 88Q73 73 91 89Q110 75 119 89Q142 74 156 96L150 140H50Z" fill="#fffdf5" stroke="#90b4dc"/>
      {at>0&&<path d={at===1?'M107 86Q92 95 108 109L104 116':'M107 86Q92 95 108 109L104 134M104 104L87 115M107 116L124 128'} fill="none" stroke="#996e4b" strokeLinecap="round" strokeWidth="5"/>}
      <ellipse cx="99" cy="82" rx="18" ry="12" fill="#e99548"/>
      {at===2&&<><path d="M104 80Q94 54 106 29" stroke="#27754e" strokeWidth="7" fill="none"/>
        <path d="M102 57Q59 60 51 24Q92 15 102 57M105 41Q113 5 157 13Q152 48 105 41Z" fill="#49c874"/></>}
      <path d="M37 73H163" stroke="#477fb3"/>
    </g>:topic===1?<g>
      <rect y="94" width="200" height="66" fill="#edb879" stroke="none"/>
      <path d="M13 99L29 125Q98 161 171 125L187 99" fill="#ffc657"/>
      <ellipse cx="100" cy="99" rx="87" ry="32" fill="#fff9ee"/>
      {at>0&&<ellipse cx="100" cy="101" rx={at===1?52:69} ry={at===1?17:22} fill="#62c9ff" stroke="#328ebf"/>}
      {at!==2&&<g transform={'translate(100 98) scale('+(at===0?1:.56)+')'}>
        <path d="M-39-56L-12-72L39-63V-8L13 7L-39-1Z" fill="#c6f4ff"/>
        <path d="M-39-56L13-48L39-63M13-48V7" fill="none"/>
        <path d="M-27-19L-5-39M-12-13L1-25" stroke="white" strokeWidth="6"/>
      </g>}
    </g>:<g>
      <path d="M104-10Q78 41 102 82T97 170" stroke="#52b9fb" strokeWidth="22" fill="none"/>
      <path d={'M0 55H'+(at?200:78)+(at===2?'M62 145V55':'')} stroke="#ffedba" strokeWidth="13" fill="none"/>
      <svg x="14" y="4" width="56" height="49"><Place id={0}/></svg>
      <svg x="6" y="96" width="40" height="52"><Place id={1}/></svg>
      {at>0&&<><rect x="76" y="44" width="40" height="22" fill="#d58b51"/>
        <path d="M84 45V65M95 45V65M106 45V65" stroke="#764930"/>
        <svg x="125" y="4" width="65" height="50"><Place id={2}/></svg></>}
      {at===2&&<><svg x="17" y="56" width="46" height="41"><Place id={0}/></svg><svg x="61" y="95" width="45" height="41"><Place id={0}/></svg></>}
    </g>}
  </svg>;
}

export function DiscoverCover({topic}:{topic:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#bdebff','#ede1ff','#afe497','#ffcf8d','#bedffe'][topic]}/>
    {topic<3?<svg x="91" width="245" height="205"><Observation topic={topic} at={topic===1?1:2}/></svg>:
      topic===3?<g stroke="#282443" strokeWidth="4" fill="white">
        <path d="M60 17H252Q276 17 276 40V63Q276 83 255 83H139L119 106L116 83H60Q43 83 43 61V39Q43 17 60 17Z"/>
        <text x="159" y="62" fill="#282443" stroke="none" fontSize="31" fontWeight="bold" textAnchor="middle">Hello!</text>
      </g>:<g>{[0,4,0,4,4,0,4,0].map((n,i)=><svg key={i} x={113+i%4*50} y={38+Math.floor(i/4)*63} width="49" height="55"><Sign n={n}/></svg>)}</g>}
    <Pilot x={61} y={176} size={1.17} gesture={topic===3?'cheer':'point'}/>
    {topic===3&&<Pilot x={242} y={179} flip size={1.14} gesture="listen"/>}
  </svg>;
}
