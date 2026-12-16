import { Pilot } from './Pilot';
import { cellAt, colors, names, shapes, turned, type Board } from './buildingKit';

const tile='M0 0L50 26L0 52L-50 26Z';
const top='M0-48L50-22L0 4L-50-22Z';

export function Piece({piece}:{piece:number}){
  const paint=colors[piece%6],kind=Math.floor(piece/6);
  return <g stroke="#302844" strokeWidth="2.4" strokeLinejoin="round" fill={paint}>
    {kind===2?<g>
      <path d="M-35-22V26A35 18 0 0 0 35 26V-22Z"/>
      <path d="M10-20V42Q28 40 34 29V-22" stroke="none" fill="#331c69" opacity=".22"/>
      <path d="M-22-9V31" stroke="white" opacity=".5" strokeWidth="5" strokeLinecap="round"/>
      <ellipse cy="-22" rx="35" ry="18"/>
      <ellipse cy="-22" rx="29" ry="14" stroke="white" fill="white" opacity=".28"/>
    </g>:kind>=3?<g transform={kind===4?'scale(-1 1)':undefined}>
      <path d="M-50 26L-25-35L25-9L0 52Z"/>
      <path d="M-50 26L-25-35L25-9L0 52Z" fill="white" stroke="none" opacity=".18"/>
      <path d="M0 52L25-9L50 26Z"/>
      <path d="M0 52L25-9L50 26Z" fill="#321570" stroke="none" opacity=".18"/>
      <path d="M-28-18L9 1M-35-3L2 16M-41 12L-4 31" fill="none" opacity=".25" strokeLinecap="round"/>
      <circle cx="25" cy="21" r="7" fill="#fff5c2"/>
    </g>:<>
      <path d="M-50-22V26L0 52L50 26V-22Z"/>
      <path d="M0 4V52L50 26V-22Z" fill="#2d175c" fillOpacity=".21"/>
      <path d={top}/><path d={top} stroke="none" fill="white" opacity=".28"/>
      <path d="M-43-13L-7 6" stroke="white" opacity=".48" strokeLinecap="round" strokeWidth="4"/>
      {kind===1&&[-1,1].map(side=><g key={side} transform={`scale(${side} 1) matrix(1 -.52 0 1 0 0)`}>
        <rect x="10" y="13" width="30" height="31" rx="5" fill="#fff6c1"/>
        <rect x="14" y="17" width="22" height="23" rx="3" fill="#7adfff"/>
        <path d="M25 17V40M14 28H36"/>
      </g>)}
    </>}
  </g>;
}

export function BlockScene({board,turn=0,onPlace}:{board:Board;turn?:number;onPlace?:(i:number)=>void}){
  const rows=Array.from({length:16},(_,slot)=>({slot,x:slot%4,y:Math.floor(slot/4),cell:cellAt(slot,turn)}))
    .sort((a,b)=>a.x+a.y-b.x-b.y);
  return <svg className="block-scene" viewBox="0 0 432 432" aria-hidden={!onPlace} role={onPlace?'group':undefined} aria-label="Plateau en relief">
    {onPlace&&<g aria-hidden="true">
      <circle cx="360" cy="72" r="36" fill="#ffdb58" stroke="#f4a545" strokeWidth="4"/>
      <path d="M297 109C270 109 268 78 300 78C302 47 348 49 351 82C379 78 386 109 359 109Z" fill="white"/>
      <path d="M0 208Q109 135 270 223Q348 161 432 202V432H0Z" fill="#acedb2"/>
      <path d="M0 236Q283 145 432 245V432H0Z" fill="#94d790"/>
      <Pilot x={81} y={179} gesture="point" size={1.4}/>
    </g>}
    <path d="M16 305V318L216 422L416 318V305" fill="#499d90" stroke="#282443" strokeWidth="3" strokeLinejoin="round"/>
    {rows.map(({slot,x,y,cell})=>{
      const stack=board[cell],last=stack.at(-1);
      const label=last===undefined?'vide':stack.length+' pièces, '+shapes[Math.floor(turned(last,turn)/6)]+', '+names[last%6];
      return <g key={cell} transform={`translate(${216+50*(x-y)} ${201+26*(x+y)})`}
        role={onPlace?'button':undefined} tabIndex={onPlace?0:undefined} data-slot={slot}
        aria-label={'Case '+(slot+1)+', '+label} onClick={()=>onPlace?.(cell)}
        onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onPlace?.(cell);}}}>
        <path d={tile} fill={(x+y)%2?'#99e3ac':'#c3efad'} stroke="#33655a" strokeWidth="2"/>
        {!stack.length&&<path d="M-7 26H7M0 19V33" stroke="#498572" strokeLinecap="round" strokeWidth="4"/>}
        {stack.map((piece,i)=><g key={i} transform={'translate(0 '+(-48*i)+')'}><Piece piece={turned(piece,turn)}/></g>)}
      </g>;
    })}
  </svg>;
}
