import {pictures} from './CultureArt';
import {Pilot} from './Pilot';

export function ProjectArt({topic}:{topic:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#9bddff','#f9b9b1','#b5efcb','#ffe097'][topic]}/>
    <g stroke="#292543" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      {topic===0?<g transform="rotate(-8 195 98)">
        <rect x="112" y="23" width="147" height="149" rx="8" fill="#fffdf3"/>
        <path d="M132 45H237M132 68H197M132 91H230M132 114H189M132 137H177" strokeWidth="8"/>
        <path d="M255 135L286 173" strokeWidth="18"/>
        <circle cx="231" cy="107" r="44" fill="#adf3ff"/>
        <path d="M211 106L226 120L251 92" fill="none" stroke="#068161" strokeWidth="11"/>
      </g>:topic===1?<><path d="M130 43L201 12L270 43" fill="none"/>
        <rect x="103" y="39" width="194" height="134" rx="5" fill="#ffda59"/>
        <image href={pictures[0]} x="114" y="50" width="172" height="112" preserveAspectRatio="xMidYMid slice"/></>:
      topic===2?<><path d="M115 113Q63 17 200 17Q308 17 293 95Q281 144 153 132L101 155Z" fill="#fffdf3"/>
        <text x="195" y="94" fill="#292543" stroke="none" textAnchor="middle" fontWeight="bold" fontSize="56">Hello!</text></>:
      <><rect x="169" y="14" width="64" height="51" rx="22" fill="#ffe097"/>
        <rect x="124" y="35" width="154" height="147" rx="32" fill="#477cc4"/>
        <rect x="137" y="91" width="128" height="79" rx="16" fill="#fff1b1"/>
        <path d="M124 66Q200 107 278 66V92Q200 129 124 92Z" fill="#f97356"/>
        <rect x="185" y="88" width="32" height="31" rx="8" fill="#ffdf53"/>
        <path d="M160 143H241M177 143V154"/></>}
    </g>
    <Pilot x={57} y={179} size={1.16} gesture="point"/>
  </svg>;
}
