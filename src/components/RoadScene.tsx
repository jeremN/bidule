import { cx,cy,nextStep,routeLine,closed,type Road } from './roadKit';
import type { Ref } from 'react';

export function Vehicle({kind}:{kind:number}){
  const bus=kind===1,tractor=kind===2;
  const color=['#ff574e','#ffcc32','#5bd170'][kind];
  return <g stroke="#27243c" strokeWidth="3" strokeLinejoin="round">
    <rect x="-38" y="-19" width="79" height="46" rx="14" fill="#192d3a" stroke="none" opacity=".28"/>
    {[-1,1].map(s=><g key={s} transform={'scale(1 '+s+')'}>
      <rect x="-32" y="-26" width={tractor?27:18} height={tractor?14:10} rx="4" fill="#46405f"/>
      <rect x="15" y="-25" width="17" height="11" rx="4" fill="#46405f"/>
      {tractor&&<path d="M-25-26V-16M-18-26V-16M-11-26V-16" stroke="#18162d"/>}
    </g>)}
    <rect x="-38" y={tractor?-15:-21} width="76" height={tractor?30:42} rx={bus?5:12} fill={color}/>
    <path d="M-29-12H22L28 0L22 12H-29Z" fill="#90dbff"/>
    {bus?<path d="M-30-13H22V13H-30ZM-17-12V12M-4-12V12M9-12V12" fill="#fff3ac"/>:
      <rect x={tractor?-30:-17} y="-18" width={tractor?33:26} height="36" rx="6" fill={color}/>}
    {tractor&&<><rect x="10" y="-12" width="21" height="24" rx="4" fill="#47b968"/>
      <path d="M15-8V8M20-8V8M25-8V8"/></>}
    {!bus&&!tractor&&<path stroke="white" strokeWidth="6" d="M-36 0H-31M-14 0H6M27 0H36"/>}
    <path d="M33-13V-7M33 7V13" stroke="#fff9bc" strokeWidth="5" strokeLinecap="round"/>
  </g>;
}

export function RoadScene({road,guide=false,line,pose}:{road:Road;guide?:boolean;line?:Ref<SVGPathElement>;pose?:string}){
  const {path,vehicle}=road;
  const d=routeLine(path);
  const first=path[0],second=path[1];
  const loop=closed(path);
  const angle=path.length<2?0:Math.atan2(cy(second)-cy(first),cx(second)-cx(first))*180/Math.PI;
  const shift=loop?50:0;
  return <svg viewBox="0 0 500 500" aria-hidden="true" className="road-art">
    <rect width="500" height="500" fill="#aade81"/>
    {Array.from({length:25},(_,i)=><g key={i} transform={`translate(${cx(i)} ${cy(i)})`}>
      {i%2===0&&<rect x="-50" y="-50" width="100" height="100" fill="#b9e890"/>}
      {!path.includes(i)&&(guide&&(!path.length?i===12:nextStep(path,i))?<g stroke="#275845" strokeWidth="5">
        <circle r="23" fill="#fffce1"/><path d="M-10 0H10M0-10V10" strokeLinecap="round"/>
      </g>:i%3===0?<g stroke="#28664c" strokeWidth="3">
        <ellipse cy="9" rx="33" ry="29" opacity=".24" stroke="none"/>
        <circle r="29" fill="#41b572"/><circle cx="-5" cy="-6" r="20" fill="#6edd77"/>
        <path d="M-17-9Q-14-18-5-18" fill="none" stroke="#c4f493" strokeWidth="6" strokeLinecap="round"/>
      </g>:<g fill="#fffcce">
        <path d="M-20 1L-14 10L-10-2M14 19L19 28L24 15" fill="none" stroke="#5eb565" strokeWidth="5"/>
        <circle cx="7" cy="-13" r="9"/><circle cx="7" cy="-13" r="4" fill="#ff9a39"/>
      </g>)}
    </g>)}
    {d&&<g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke="#282443" strokeWidth="84"/>
      <path d={d} stroke="#fffdf3" strokeWidth="76"/>
      <path ref={line} d={d} stroke="#565873" strokeWidth="62"/>
      <path d={d} stroke="#fff5a2" strokeWidth="5" strokeDasharray="15 18"/>
    </g>}
    {path.length>0&&<g transform={pose||`translate(${cx(first)} ${cy(first)}) rotate(${angle}) translate(${shift} 0)`}>
      <Vehicle kind={vehicle}/>
    </g>}
    {guide&&nextStep(path,first)&&<g transform={pose||`translate(${cx(first)} ${cy(first)-30})`}>
      <circle r="19" fill="#ffdd41" stroke="#282443" strokeWidth="4"/>
      <path d="M-9 0H9M0-9V9" stroke="#282443" strokeWidth="4" strokeLinecap="round"/>
    </g>}
  </svg>;
}
