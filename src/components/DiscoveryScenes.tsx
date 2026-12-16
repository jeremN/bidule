import {Pilot} from './Pilot';
import {onRamp,places} from './upperDiscovery';

export function Glass({angle}:{angle:number}){
  return <svg viewBox="0 0 64 64" aria-hidden="true">
    <g transform={'rotate('+angle*90+' 32 32)'} stroke="#282443" strokeWidth="3" strokeLinejoin="round">
      <path d="M0 0H64V64H0Z" fill="#63d2e8"/>
      <path d="M0 0H64L0 64Z" fill="#ffbe47"/>
      <circle cx="17" cy="17" r="7" fill="#fff3ba"/>
      <path d="M34 54L54 34" stroke="white" strokeLinecap="round"/>
    </g>
  </svg>;
}

export function Landmark({id}:{id:number}){
  return <svg viewBox="0 0 96 76" aria-hidden="true" fill="#fff5da" stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
    {[
      <g><path d="M20 31V68H76V31L48 9Z"/><path d="M10 37L48 6L86 37" stroke="#ed684a" strokeWidth="9"/><path d="M39 68V42H56V68" fill="#e69f50"/></g>,
      <g><path d="M47 48V69" strokeWidth="10"/><path d="M48 5L74 35H64L81 58H15L33 35H23Z" fill="#41c38a"/></g>,
      <g><path d="M30 68L38 32H58L66 68Z"/><path d="M36 40H60L63 55H33Z" fill="#ff5f4a"/><path d="M30 32H66M34 16L48 6L62 16Z" fill="#ff6047"/><path d="M37 16H59V32H37Z" fill="#ffda38"/><path d="M22 18L9 12M74 18L87 12"/></g>,
      <g><path d="M38 6L82 65H13L57 6" fill="#ffbd43"/><path d="M32 65L48 35L63 65Z" fill="#964936"/></g>,
      <g><path d="M30 68L38 29H58L66 68Z"/><path d="M20 9L75 50M76 9L20 50" strokeWidth="11"/><path d="M20 9L75 50M76 9L20 50" stroke="#fb6b56" strokeWidth="5"/><circle cx="48" cy="30" r="7" fill="#ffda38"/></g>,
      <g><path d="M48 50V6L77 42H48" fill="#ffbf3d"/><path d="M39 14L15 42H39Z"/><path d="M9 49H87L71 66H26Z" fill="#ff6850"/><path d="M8 68Q22 63 35 68T64 68T88 68" stroke="#2586c3"/></g>
    ][id]}
  </svg>;
}

export function Plan({route,at=-1}:{route:number[];at?:number}){
  const x=(i:number)=>45+i%3*111;
  const y=(i:number)=>39+Math.floor(i/3)*86;
  return <svg viewBox="0 0 312 164" aria-hidden="true">
    <rect width="312" height="164" fill="#b9e798"/>
    <path d="M245 0Q207 40 242 80T218 164H312V0Z" fill="#82dcf5"/>
    <path d="M45 39H267V125H45ZM156 39V125" fill="none" stroke="#fff9db" strokeWidth="15" strokeLinejoin="round"/>
    <polyline points={route.map(i=>x(i)+','+y(i)).join(' ')} stroke="#543d9d" strokeWidth="7" fill="none" strokeLinejoin="round" strokeDasharray="9 3"/>
    {route.slice(1).map((id,i)=><path key={i} transform={'translate('+(x(id)+x(route[i]))/2+' '+(y(id)+y(route[i]))/2+') rotate('+Math.atan2(y(id)-y(route[i]),x(id)-x(route[i]))*180/Math.PI+')'} d="M-7 -10L10 0L-7 10Z" fill="#543d9d"/>)}
    {places.map((name,i)=><g key={name}>
      <circle cx={x(i)} cy={y(i)} r="32" fill={i===route[at]?'#ffda3b':'#fffdf3'} stroke="#282443" strokeWidth="3"/>
      <svg x={x(i)-28} y={y(i)-23} width="56" height="46"><Landmark id={i}/></svg>
    </g>)}
    <Pilot x={x(route[0])-20} y={y(route[0])+4} size={.55} gesture="point"/>
  </svg>;
}

export function Roller({id}:{id:number}){
  return <svg viewBox="-30 -30 60 60" aria-hidden="true" stroke="#282443" strokeWidth="3" strokeLinejoin="round">
    {id===0?<><circle r="23" fill="#ff7561"/><path d="M-23 0Q0 -24 23 0Q0 24-23 0Z" fill="#ffde49"/></>:
      id===1?<><rect x="-23" y="-23" width="46" height="46" rx="4" fill="#ffbf45"/><path d="M-11 12L0-13L11 12M-6 4H6" fill="none"/></>:
      id===2?<><circle r="23" fill="#46cfad"/><circle r="10" fill="#fffde9"/><path d="M0 -12V-20" strokeWidth="5"/></>:
      <><path d="M-23 -17V17C-23 25 23 25 23 17V-17Z" fill="#46cfad"/><ellipse cy="-17" rx="23" ry="6" fill="#91ebd7"/><ellipse cy="-17" rx="10" ry="3" fill="#fffde9"/><path d="M0 -10V20"/></>}
  </svg>;
}

export function Slope({id,k}:{id:number;k:number}){
  const {x,y,rotation}=onRamp(id,k);
  return <svg viewBox="0 0 390 190" aria-hidden="true">
    <rect width="390" height="190" fill="#b9ecff"/>
    <path d="M0 94Q104 38 210 98T390 75V190H0Z" fill="#96de8e"/>
    <path d="M0 48L180 138Q216 156 252 156H390V190H0Z" fill="#edac63" stroke="#282443" strokeWidth="4"/>
    <path d="M20 103L154 170H20Z" fill="#ffe89e" stroke="#282443" strokeWidth="3"/>
    <Pilot x={320} y={94} size={1.06} flip gesture="point"/>
    <g transform={'translate('+x+' '+y+') rotate('+rotation+')'}><svg x="-30" y="-30" width="60" height="60"><Roller id={id}/></svg></g>
  </svg>;
}
