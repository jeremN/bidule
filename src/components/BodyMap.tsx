import { anatomy, type Part, type PartId } from './anatomy';
import { Organ } from './Organ';

const points:Record<PartId,[number,number,number,number,number]> = {
  brain:[46,59,180,56,90],lungs:[314,96,180,182,91],
  muscles:[46,174,113,199,39],heart:[314,210,187,198,45],
  stomach:[314,323,190,232,55],intestine:[46,303,180,268,62]
};

export function Figure({active,choose}:{active?:PartId;choose?:(part:Part)=>void}){
  return <svg viewBox="0 0 360 420" aria-hidden="true" className="body-figure">
    <g stroke="#282443" strokeWidth="3.6" fill="#fcb77e" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="180" cy="394" rx="101" ry="12" stroke="none" fill="#549aad" opacity=".35"/>
      {[-1,1].map(s=><g key={s} transform={'translate(180 0) scale('+s+' 1)'}>
        <path d="M16 292L19 373L56 374L55 292Z"/>
        <path fill="#fffaf0" d="M18 344L55 344L57 377L18 377Z"/>
        <path fill="#fa574a" d="M16 366Q40 377 56 362Q91 364 85 391Q81 398 17 393Z"/>
        <path d="M17 386Q42 389 85 385L85 393Q42 398 17 393Z" fill="#fffaf0"/>
        <path stroke="white" d="M53 371L60 377M61 368L68 374"/>
        <path d="M44 159Q71 159 84 215L99 244Q112 263 93 270Q77 274 74 251L47 207Z"/>
        <path d="M85 246Q73 234 72 249L79 258"/>
      </g>)}
      <path d="M124 277Q117 294 122 329L168 333L180 309L192 333L238 329Q243 296 236 277Z" fill="#1874b6"/>
      <path fill="#ffcb34" d="M161 140L131 149Q108 153 101 181L127 195L132 185L122 286Q181 299 238 286L228 185L233 195L259 181Q252 153 229 149L199 140Z"/>
      <path d="M165 126V143Q180 160 195 143V126Z"/>
      <rect x="137" y="154" width="86" height="133" rx="37" fill="#fff3cd" stroke="#cb7622" strokeWidth="2"/>
      <circle cx="116" cy="95" r="15"/><circle cx="244" cy="95" r="15"/>
      <path d="M116 80C112 7 246 7 244 80L240 110C226 153 132 153 120 110Z"/>
      <path fill="#6a382f" d="M116 94Q99 82 110 58Q94 31 130 27Q138 5 163 16Q177 0 198 15Q232 4 239 34Q267 40 245 94L235 82Q226 69 219 57Q185 86 143 68Z"/>
      <path d="M167 116Q180 132 193 116Z" fill="#ed5d63"/>
      {[-1,1].map(s=><g key={s}>
        <ellipse cx={180+s*24} cy="97" rx="6" ry="8" fill="#282443"/>
        <circle cx={182+s*24} cy="94" r="2.7" fill="white" stroke="none"/>
        <ellipse cx={180+s*38} cy="109" rx="10" ry="5" fill="#ff8273" stroke="none"/>
      </g>)}
    </g>
    {choose&&anatomy.map(({id})=>{
      const [x,y,a,b]=points[id],end=id==='lungs'?a+30:a;
      return <path key={id} d={'M'+x+' '+y+' L'+(x<180?90:270)+' '+y+' L'+end+' '+b}
        stroke={active===id?'#282443':'#467395'} strokeWidth={active===id?4:2.4} strokeDasharray={active===id?'':'4 5'} fill="none" strokeLinecap="round"/>;
    })}
    {anatomy.map(part=>{
      const [, ,x,y,w]=points[part.id];
      return <g key={part.id} transform={'translate('+x+' '+y+')'+(part.id==='muscles'?' rotate(-25)':'')}>
        <g data-part={part.id} data-active={active===part.id} onClick={choose?()=>choose(part):undefined}>
          <rect x={-w/2} y={-w*.4375} width={w} height={w*.875} fill="transparent"/>
          <svg x={-w/2} y={-w*.4375} width={w} height={w*.875} viewBox="0 0 160 140"><Organ kind={part.icon}/></svg>
        </g>
      </g>;
    })}
  </svg>;
}

export function BodyMap({active,choose}:{active?:PartId;choose:(part:Part)=>void}){
  return <div className="body-map">
    <Figure active={active} choose={choose}/>
    {anatomy.map(part=>{
      const [x,y]=points[part.id];
      return <button key={part.id} aria-label={part.name} aria-pressed={active===part.id}
        style={{left:x/3.6+'%',top:y/4.2+'%'}} onClick={()=>choose(part)}>
        <Organ kind={part.icon}/>
      </button>;
    })}
  </div>;
}
