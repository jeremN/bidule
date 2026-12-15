import { Pilot } from './Pilot';

export function Star(){
  return <svg viewBox="0 0 80 80" aria-hidden="true">
    <path d="M40 5L51 28L76 32L58 50L62 74L40 62L18 74L22 50L4 32L29 28Z" fill="#ffcf32" stroke="#282443" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M40 19L33 35L19 37" stroke="#fff9cd" strokeWidth="5" strokeLinecap="round" fill="none"/>
  </svg>;
}
export function Bird(){
  return <svg viewBox="0 0 100 90" aria-hidden="true"><Pilot x={60} y={80} size={1.08}/></svg>;
}

const dots=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
export function Domino({tile,open=false}:{tile:number[];open?:boolean}){
  return <svg viewBox="0 0 160 84" aria-hidden="true">
    <rect x="3" y="3" width="154" height="78" rx="14" fill="#fffdf3"/>
    {open && <path d="M80 3H143Q157 3 157 17V67Q157 81 143 81H80Z" fill="#ffdb4f"/>}
    <rect x="3" y="3" width="154" height="78" rx="14" fill="none" stroke="#282443" strokeWidth="5"/>
    <path d="M80 8V76" stroke="#282443" strokeWidth="4"/>
    {tile.map((n,i)=>dots[n].map(j=><circle key={i+'-'+j} cx={20+21*(j%3)+78*i} cy={21+21*Math.floor(j/3)} r="8" fill="#282443"/>))}
  </svg>;
}
