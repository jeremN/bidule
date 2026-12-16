import {Pilot} from './Pilot';

function Bunny({n,found}:{n:number;found:boolean}){
  return <g transform={'translate('+(33+n%5*55)+' '+(n<5?69:142)+')'} stroke="#282443" strokeWidth="3" fill={n%2?'#ffcd90':'#fff9ec'}>
    {found&&<ellipse cy="-9" rx="26" ry="33" fill="#ffe961" stroke="#975020" strokeDasharray="5 4"/>}
    <ellipse cx="-9" cy="-22" rx="6" ry="17" transform="rotate(-9)"/>
    <ellipse cx="9" cy="-22" rx="6" ry="17" transform="rotate(9)"/>
    <ellipse rx="23" ry="19"/>
    <path d="M-9 -4v3M9 -4v3M-3 3H3L0 6Z" fill="#ff928f"/>
    <path d="M0 6q-4 6-7 1M0 6q4 6 7 1" fill="none" strokeWidth="2"/>
  </g>;
}

export function Meadow({count,hidden,found=0}:{count:number;hidden:boolean;found?:number}){
  return <svg viewBox="0 0 360 190" role="img" aria-label={count+' lapins visibles'+(found?', dont '+found+' ressortis du terrier':'')}>
    <rect width="360" height="190" fill="#ade7ff"/>
    <path d="M0 59Q82 3 202 57Q312 4 360 43V190H0Z" fill="#9dda73"/>
    <path d="M0 106Q85 81 188 114Q307 160 360 100V190H0Z" fill="#65c083"/>
    <g stroke="#282443" strokeWidth="3.5" strokeLinecap="round">
      <path d="M271 186Q261 88 321 79Q361 78 381 184Z" fill="#b7794b"/>
      <path d="M296 183Q297 119 326 118Q352 120 359 183Z" fill="#46314a"/>
      <path d="M261 118Q259 91 279 91Q271 64 297 73Q311 48 330 69Q358 51 366 80L366 110Q349 90 325 98Q286 92 261 118Z" fill="#3ba66b"/>
      {hidden&&<text x="326" y="169" fill="#ffda3b" fontSize="44" fontWeight="bold" textAnchor="middle" stroke="none">?</text>}
      {[16,136,208].map(x=><g key={x} transform={'translate('+x+' 179)'}><path d="M0 3L-6 -5M0 3L7 -7" stroke="#247f4f"/><circle cy="-7" r="5" fill="#ffcc47" stroke="none"/></g>)}
      {Array.from({length:count},(_,i)=><Bunny key={i} n={i} found={i>=count-found}/>)}
    </g>
  </svg>;
}

export function Bus({count,covered=false}:{count:number;covered?:boolean}){
  return <svg viewBox="0 0 360 190" role="img" aria-label={covered?'Les rideaux sont fermés':count+' passagers dans le bus'}>
    <rect width="360" height="190" fill="#ace4ff"/>
    <path d="M0 124Q77 90 172 114T360 95V180H0Z" fill="#87d883"/>
    <path d="M0 160H360V190H0Z" fill="#928a98"/>
    <path d="M0 182H360" stroke="#fff9cc" strokeWidth="4" strokeDasharray="32 16"/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round">
      <path d="M14 138V34Q14 13 39 13H304Q328 13 331 35L345 116V151H14Z" fill="#ffba32"/>
      <path d="M17 133H342V150H17Z" fill="#fa664b" stroke="none"/>
      <path d="M277 34H316L328 96H277Z" fill="#d6f5ff"/>
      <rect x="295" y="111" width="36" height="15" rx="7" fill="#fffdf3"/>
      {[75,282].map(x=><g key={x}><circle cx={x} cy="148" r="24" fill="#35344f"/><circle cx={x} cy="148" r="12" fill="#eff3ed"/></g>)}
      {Array.from({length:10},(_,i)=><g key={i} transform={'translate('+(27+48*(i%5))+' '+(i<5?25:78)+')'}>
        <rect width="43" height="46" rx="8" fill={covered?'#7771ca':'#d7f6ff'} strokeWidth="3"/>
        {covered?<path d="M11 5v36M23 5v36M34 5v36" stroke="#a49ef2" strokeWidth="3"/>:
          i<count&&<Pilot x={26} y={42} size={.5}/>}
      </g>)}
    </g>
  </svg>;
}
