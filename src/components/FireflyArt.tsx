import { Pilot } from './Pilot';

export function Glow(){
  return <svg viewBox="-50 -50 100 100" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-9-18Q-20-42-28-34M9-18Q20-42 28-34" fill="none"/>
      <path d="M0 0C-37-21-52 6-38 17Q-24 26 0 0C37-21 52 6 38 17Q24 26 0 0Z" fill="#b9f4ff"/>
      <ellipse cy="15" rx="19" ry="25" fill="#ffcd3f"/>
      <path d="M-18 17Q0 24 18 17" fill="none"/>
      <ellipse cy="-7" rx="23" ry="20" fill="#53477e"/>
      {[-9,9].map(x=><g key={x}><ellipse cx={x} cy="-9" rx="8" ry="10" fill="#fffdf3" strokeWidth="2"/><circle cx={x+1} cy="-8" r="2"/></g>)}
      <path d="M-5 5Q0 10 5 5" stroke="white" fill="none" strokeWidth="2"/>
      <path d="M-10 26Q-8 31-4 32" stroke="#fffde1" fill="none" strokeWidth="5"/>
    </g>
  </svg>;
}

export function Sign({n}:{n:number}){
  return <svg viewBox="-40 -40 80 80" aria-hidden="true">
    <g stroke="#292543" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {n===0&&<>{Array.from({length:8},(_,i)=><path key={i} d="M0-27V-35" stroke="#ffba32" strokeWidth="6" transform={'rotate('+i*45+')'}/>)}<circle r="21" fill="#ffda38"/></>}
      {n===1&&<path d="M9-32C-7-11-3 15 31 16A33 33 0 1 1 9-32Z" fill="#c19cff"/>}
      {n===2&&<path d="M0-35L10-12L36-10L16 7L22 32L0 19L-22 32L-16 7L-36-10L-10-12Z" fill="#ff916a"/>}
      {n===3&&<path d="M-22 20C-44 20-40-10-21-9C-19-37 18-34 19-9C40-11 45 20 24 20Z" fill="#87ddff"/>}
      {n===4&&<>{[0,60,120,180,240,300].map(a=><ellipse key={a} transform={'rotate('+a+')'} cy="-19" rx="12" ry="15" fill="#ff83af"/>)}<circle r="13" fill="#ffda38"/></>}
      {n===5&&<><path d="M-11-4L-18 23Q-18 35 0 35T18 23L11-4Z" fill="#ffeec1"/><path d="M-33 4C-32-37 26-55 33 4Q0 16-33 4Z" fill="#ff5c4d"/><g fill="#fffdf6" stroke="none"><circle cx="-16" cy="-7" r="6"/><circle cy="-20" r="7"/><circle cx="15" cy="-5" r="6"/></g></>}
      {n===6&&<><path d="M-20 21Q-38-29 31-30Q30 35-20 21Z" fill="#60d185"/><path d="M-30 31L15-14M-5 6V-10M-5 6H11" fill="none"/></>}
      {n===7&&<><path d="M-9 10Q-9-6 10-31Q29-33 32-14Q18-13 10-31" fill="#78db77"/><circle cx="-7" cy="12" r="21" fill="#f74062"/><path d="M-18 8L-13 3" stroke="white" strokeWidth="6"/></>}
    </g>
  </svg>;
}

export function FireflyCover(){
  return <svg viewBox="0 0 320 205">
    <rect width="320" height="205" fill="#423c86"/>
    <path d="M0 125Q92 45 210 137T320 93V205H0" fill="#396690"/>
    <path d="M0 169Q120 129 320 165V205H0" fill="#58b790"/>
    {[15,28,69,101,149,189,208,275,302].map(n=><circle key={n} cx={n} cy={n*3%87+8} r="2.5" fill="#fff3a1"/>)}
    <svg x="18" y="12" width="57" height="57"><Sign n={1}/></svg>
    <Pilot x={89} y={179} size={1.6} gesture="point"/>
    <g transform="translate(222 91) rotate(14)">
      {[76,61,51].map(r=><circle key={r} r={r} fill="#ffde54" opacity=".24"/>)}
      <svg x="-55" y="-55" width="110" height="110"><Glow/></svg>
    </g>
    <svg x="255" y="140" width="64" height="64"><Sign n={5}/></svg>
  </svg>;
}
