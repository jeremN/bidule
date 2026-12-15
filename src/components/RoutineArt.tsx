import { Pilot } from './Pilot';

function Gear({id}:{id:number}){
  return <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill="#ff6857">
    {id===0 && <>
      <circle cx="50" cy="17" r="13" fill="#ffdf53"/>
      <path d="M12 66Q14 26 50 26Q86 26 88 66Z"/>
      <path d="M27 55L39 45L50 55L61 45L73 55" stroke="#fff4b6" fill="none" strokeWidth="6"/>
      <rect x="7" y="64" width="86" height="20" rx="8"/>
    </>}
    {id===1 && <g fill="#79e3bc">
      <path d="M55 30L86 77L61 91L33 40Z"/>
      <path d="M51 67L71 56M59 79L80 68" stroke="white" strokeWidth="7"/>
      <rect x="6" y="13" width="88" height="29" rx="13"/>
      <path d="M20 24H63" stroke="#cffff1" strokeWidth="7"/>
    </g>}
    {id===2 && <>
      <path d="M50 6V80Q48 98 32 87L29 78" fill="none" strokeWidth="6"/>
      <path d="M4 54Q50 -31 96 54Q80 45 68 54Q50 44 32 54Q17 45 4 54Z"/>
      <path d="M32 54Q34 25 50 12Q66 25 68 54Q50 44 32 54Z" fill="#ffdd42"/>
    </>}
    {id===3 && [0,46].map(x=><g key={x} transform={'translate('+x+' 0)'} fill="#ffbb34">
      <path d="M5 16H42V63Q52 64 50 85H5Z"/>
      <path d="M8 32H39M8 79H48" stroke="#d96532" strokeWidth="7"/>
    </g>)}
    {id===4 && <>
      <ellipse cx="50" cy="67" rx="47" ry="15" fill="#ffba38"/>
      <path d="M17 62L26 27Q50 15 74 27L83 62Q50 74 17 62Z" fill="#ffe478"/>
      <path d="M20 48Q50 58 80 48L83 62Q50 74 17 62Z"/>
    </>}
    {id===5 && <g fill="#5265ab" strokeWidth="6">
      <path d="M4 38Q50 51 96 38"/>
      {[7,54].map(x=><g key={x} transform={'translate('+x+' 0)'}>
        <rect y="34" width="39" height="34" rx="14"/>
        <path d="M10 50L17 43" stroke="white"/>
      </g>)}
    </g>}
  </g>;
}

export function Accessory({id}:{id:number}){
  return <svg viewBox="0 0 100 100" aria-hidden="true"><Gear id={id}/></svg>;
}

export function Outdoors({weather,worn}:{weather:number;worn:number[]}){
  const snow=weather===0,rain=weather===1;
  const fits=['translate(133 -1) scale(.93)','translate(141 124) scale(.78 .75)','translate(23 0) scale(1.48)','translate(135 142) scale(.84 .72)','translate(120 -6) scale(1.16)','translate(144 46) scale(1.04)'];
  return <svg viewBox="0 0 340 210" aria-hidden="true">
    <rect width="340" height="210" fill={rain?'#99b6df':'#8de1ff'}/>
    {weather===2?<g stroke="#f49536" strokeWidth="6" strokeLinecap="round">
      {Array.from({length:8},(_,i)=><path key={i} d="M62 15V23" transform={'rotate('+i*45+' 62 60)'}/>)}
      <circle cx="62" cy="60" r="28" fill="#ffdf45"/>
    </g>:<>
      <path d="M222 51Q216 28 242 28Q260 -6 290 21Q324 16 325 51Z" fill="#fffdf3"/>
      {Array.from({length:28},(_,i)=>{
        const x=12+(i*87)%322,y=9+(i*41)%167;
        return snow?<circle key={i} cx={x} cy={y} r="5" fill="white"/>:<path key={i} d={'M'+x+' '+y+'l-6 15'} stroke="#397cc9" strokeWidth="5" strokeLinecap="round"/>;
      })}
    </>}
    <path d="M0 164Q65 134 153 164Q242 119 340 161V210H0Z" fill={snow?'#fff':'#86d78a'}/>
    <ellipse cx="174" cy="188" rx={rain?123:82} ry="11" fill={rain?'#60bbfa':'#334f7e33'}/>
    <Pilot x={172} y={186} size={2.1}/>
    {worn.map(id=><g key={id} transform={fits[id]}><Gear id={id}/></g>)}
  </svg>;
}

export function Dish({id}:{id:number}){
  return <svg viewBox="0 0 100 100" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" fill="#fffaf0">
      {id===0 && <><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="33" fill="#ffe4cf" stroke="#f58261"/></>}
      {id===1 && <><path d="M18 14H82L71 88H29Z" fill="#c6f7ff"/><path d="M25 42Q42 35 75 42L69 85H31Z" stroke="none" fill="#63c7fe"/><path d="M33 25L38 64" stroke="white" strokeWidth="7" strokeLinecap="round"/></>}
      {id===2 && <path d="M44 48C12 34 39 -5 54 7C74 17 74 40 56 48L60 85Q50 102 40 85Z" fill="#b9c9e5"/>}
    </g>
  </svg>;
}

export function WashArt({id}:{id:number}){
  return <svg viewBox="0 0 140 126" aria-hidden="true">
    <g stroke="#282443" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
      {id===4 && <g transform="rotate(-11 70 60)"><rect x="20" y="10" width="100" height="106" rx="8" fill="#ffad42"/><path d="M24 28H116M24 94H116" stroke="#fffabb" strokeWidth="9"/></g>}
      {(id===0 || id===3) && <>
        <path d="M11 8H64Q83 8 83 26V38H59V29H11Z" fill="#adc4dc"/>
        <path d="M63 44L55 74M71 44V80M79 44L88 74" stroke="#3cb8ff" strokeWidth="6"/>
      </>}
      {id===1 && <g fill="#ff80ab">
        <path d="M62 28V12H93M74 12V28" fill="none" strokeWidth="8"/>
        <rect x="40" y="26" width="56" height="62" rx="14"/>
        <circle cx="68" cy="50" r="12" fill="#fff3cd"/>
        <path d="M98 21Q81 47 98 47Q115 47 98 21Z" fill="#84ddeb"/>
      </g>}
      {[0,1].map(n=><g key={n} transform={n?'translate(140 '+(id===2?-24:0)+') scale(-1 1)':''}>
        <path d="M11 82L25 78L44 55Q54 50 54 62L47 73L84 68Q97 69 91 80Q102 85 91 92Q92 101 79 102Q77 111 57 112L36 110L20 116Z" fill="#ffc48e"/>
        <path d="M91 80L64 83M91 92L64 95M79 102L61 104" stroke="#bc7858" strokeWidth="2.5"/>
      </g>)}
      {(id===2 || id===3) && [[42,61],[66,51],[84,69],[62,84],[100,53],[51,36]].slice(0,id===2?6:3).map(([x,y],i)=>
        <circle key={i} cx={x} cy={y} r={i%2?8:12} fill="#eefaff" stroke="#58b9ec"/>)}
      {id===2 && <path d="M54 15H97L87 7M97 15L87 23" strokeWidth="5" fill="none"/>}
    </g>
  </svg>;
}
