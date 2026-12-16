import {Pilot} from './Pilot';
import {WildArt} from './WildArt';
import {descriptions,french} from './ce2Discovery';

export function Bay({at}:{at:number}){
  return <svg viewBox="0 0 320 205" role="img" aria-label={descriptions[at]}>
    <rect width="320" height="205" fill="#abe6ff"/>
    <circle cx="127" cy="39" r="22" fill="#ffdb4f"/>
    <path d="M194 38Q196 23 211 26Q227 2 242 26Q261 24 263 38Z" fill="#fffdf3"/>
    <rect y="94" width="320" height="111" fill="#54c9ee"/>
    <g stroke="#292543" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 113L20 87L45 80L64 90L82 114Z" fill="#9797ac"/>
      <path d="M24 91L32 32H49L58 91Z" fill="#fff7e2"/>
      <path d="M29 52H52L55 70H27Z" fill="#fa6657"/>
      <path d="M28 34V18H53V34ZM23 34H58" fill="#ffe687"/>
      <path d="M23 18L40 6L58 18Z" fill="#fa6657"/>
      <path d="M0 180Q42 145 95 158Q242 163 194 126Q167 83 320 76V205H0Z" fill="#ffdc8c"/>
      <path d="M174 101Q201 55 320 58V114Q243 92 174 101" fill="#94d375"/>
      {(at?[179,226,272]:[272]).map(x=><g key={x} transform={'translate('+x+' 67)'}>
        <rect y="12" width="33" height="25" fill="#fff8d8"/>
        <path d="M-5 14L16-4L38 14Z" fill="#ff6958"/>
        <path d="M5 37V22H15V37M21 21H28V28H21Z" fill="#7accff"/>
      </g>)}
      <path d="M23 137H52M79 104H98M98 140H127" stroke="white"/>
      {at>0&&<g><path d="M154 133V151M182 133V151M208 133V151" strokeWidth="5"/>
        <rect x="145" y="128" width="78" height="11" fill="#c38449"/>
        <path d="M158 128V139M173 128V139M188 128V139M203 128V139"/></g>}
      <g transform={at?'translate(143 115)':'translate(65 119)'}>
        <path d="M0 0H43L36 11H10Z" fill="#ff6958"/>
        <path d="M21 0V-29L40-5H21M15-22V-5H3Z" fill="#fffdf2"/>
      </g>
      {[32,57,121,227,280,304].map(x=><path key={x} d={'M'+x+' 180l-6-10m6 10v-16m0 16l7-9'} stroke="#398347" fill="none"/>)}
      {at===2&&<><path d="M140 206L161 157H187L202 206" fill="#cb965c"/>
        <path d="M158 164H189M154 173H192M150 183H195M145 194H199M142 195V171L160 145V160M201 195V171L187 145V160" fill="none"/></>}
    </g>
  </svg>;
}
export function Sky({day}:{day:number}){
  return <svg viewBox="0 0 110 90" role="img" aria-label={french[day]} stroke="#292543" strokeWidth="3" strokeLinejoin="round">
    {day===0?<><circle cx="55" cy="45" r="25" fill="#ffdb4f"/>
      {Array.from({length:8},(_,i)=><path key={i} transform={'rotate('+i*45+' 55 45)'} d="M55 5V13" strokeLinecap="round" strokeWidth="5"/>)}</>:
      <><path d="M19 54C-2 53 5 25 24 29C28 4 65 0 73 25C99 13 113 53 88 54Z" fill={day===1?'#98a9cc':'white'}/>
        {day===1&&[28,55,82].map(x=><path key={x} d={'M'+x+' 63l-8 15'} stroke="#1873be" strokeWidth="6" strokeLinecap="round"/>)}</>}
  </svg>;
}
export function CoastCover({topic}:{topic:number}){
  if(!topic)return <Bay at={2}/>;
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['','#ffd699','#b3e78d','#ade3ff','#e1c3fb'][topic]}/>
    {topic===1?<g transform="translate(126 24) rotate(6)" stroke="#292543" strokeWidth="4">
      <rect width="160" height="145" rx="8" fill="#fff9df"/>
      <path d="M12 22H148M96 48H148M96 66H148M96 84H148M12 108H148M12 126H148"/>
      <svg x="12" y="38" width="76" height="52"><Bay at={1}/></svg>
    </g>:topic===2?<svg x="104" y="18" width="204" height="173"><WildArt id="fox"/></svg>:
    topic===3?<><svg x="92" width="125" height="117"><Sky day={0}/></svg><svg x="167" y="58" width="144" height="136"><Sky day={1}/></svg></>:
    <g stroke="#292543" strokeWidth="5" fill="#ff815e" strokeLinecap="round">
      <path d="M172 137V172M140 172H204M124 92Q124 140 172 140Q220 140 220 92" fill="none"/>
      <rect x="139" y="21" width="66" height="102" rx="33"/>
      <path d="M141 55H160M141 70H160M141 85H160M185 55H203M185 70H203M185 85H203"/>
      <Pilot x={265} y={179} flip gesture="listen"/>
    </g>}
    <Pilot x={62} y={177} size={1.16} gesture={topic===4?'cheer':'point'}/>
  </svg>;
}
