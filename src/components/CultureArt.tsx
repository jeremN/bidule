import wave from '../art/musee/hokusai.jpg';
import gulf from '../art/musee/homer.jpg';
import {Pilot} from './Pilot';
import {Place} from './CPFieldArt';

export const pictures=[wave,gulf];
export function Journey({island}:{island:boolean}){
  return <svg viewBox="0 0 320 134" aria-hidden="true" stroke="#282443" strokeWidth="3" strokeLinejoin="round">
    <rect width="320" height="134" fill="#addefe" stroke="none"/>
    <path d="M0 70H320V134H0Z" fill={island?'#50c0ed':'#95db83'} stroke="none"/>
    {island?<><path d="M0 61Q48 55 96 103H0M320 58Q266 56 220 103H320" fill="#ffdf94"/>
      <path d="M111 78H206L190 99H127Z" fill="#ff785f"/>
      <path d="M125 78V47H183V78M136 47V33H161V47" fill="#fffbed"/>
      <path d="M133 59H146V69H133ZM157 59H170V69H157Z" fill="#7ad7ff"/></>:
      <><path d="M0 100H320M0 107H320M104 15H215M136 43L160 15L186 43" fill="none"/>
        <rect x="106" y="40" width="104" height="54" rx="12" fill="#ffce47"/>
        {[116,146,176].map(x=><rect key={x} x={x} y="50" width="23" height="23" rx="3" fill="#fffdf3"/>)}
        {[128,185].map(x=><circle key={x} cx={x} cy="94" r="6" fill="#454262"/>)}</>}
    <path d="M21 79V42H68V79Z" fill="#fff6d8"/><path d="M12 43L44 14L77 43Z" fill="#fc7866"/>
    <path d="M37 79V57H51V79Z" fill="#b8794a"/>
    <svg x="231" y="9" width="82" height="76"><Place id={2}/></svg>
    <path d="M29 117H289L278 110M289 117L278 124" fill="none"/>
  </svg>;
}
export function CultureArt({topic}:{topic:number}){
  if(topic===2)return <img width="600" height="403" alt="" src={wave}/>;
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#9bdd94','#ffdb95','','#dfccff'][topic]}/>
    {topic===1?<svg x="8" y="6" width="304" height="133"><Journey island/></svg>:
      topic===0?<g stroke="#292543" strokeWidth="4" strokeLinejoin="round">
        <path d="M116 26H285V156Q301 180 266 180H110Q88 173 116 147Z" fill="#fff4cc"/>
        <path d="M116 26Q87 44 117 54H284Q308 43 285 26ZM116 148H255Q228 165 255 180" fill="#ffc670"/>
        <path d="M139 78H198M139 98H249M139 118H249" strokeLinecap="round"/>
        <circle cx="247" cy="72" r="19" fill="#fc747a"/>
      </g>:<g stroke="#292543" strokeWidth="4">
        {pictures.map((src,i)=><g key={src} transform={'translate('+(101+53*i)+' '+(13+74*i)+')'}>
          <rect width="151" height="105" fill="#ffcc58" rx="6"/><image href={src} x="8" y="7" width="135" height="91"/></g>)}
      </g>}
    <Pilot x={61} y={187} gesture="point" size={1.16}/>
  </svg>;
}
