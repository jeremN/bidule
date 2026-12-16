import {Pilot} from './Pilot';
import {WildArt} from './WildArt';
import {tracks,species,links} from './cm1Science';
import {labels} from './wildlife';

export function Track({step,time}:{step:number;time:number}){
  const {dots,description}=tracks[step];
  const [x,y]=dots[time];
  const path=step===1?'M80 98A80 80 0 0 1 240 98':'M30 78H290';
  return <svg className="lab-track" viewBox="0 0 320 166" role="img" aria-label={description+' Instant '+time+' s.'}>
    <rect width="320" height="166" fill="#b9e8a4"/>
    {step===1&&<>{dots.map(([a,b],i)=><path key={i} d={'M160 98L'+a+' '+b} stroke="#292543" strokeDasharray="3 4"/>)}<circle cx="160" cy="98" r="4" fill="#292543"/></>}
    <path d={path} fill="none" stroke="#fff1bc" strokeWidth="32" strokeLinecap="round"/>
    {step>=2&&Array.from({length:11},(_,i)=><path key={i} d={'M'+(30+i*26)+' 62v32'} stroke="#a57e56" strokeWidth="2"/>)}
    {dots.map(([a,b],i)=><g key={i}>
      <circle cx={a} cy={b} r="7" stroke="#292543" strokeWidth="2" fill={i===time?'#ffcd36':'white'}/>
      <text x={a} y={step===1?b+30:120} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#292543">{i}</text>
    </g>)}
    <g transform={'translate('+x+' '+y+')'} stroke="#292543" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M-19-13H19L15 0H-15Z" fill="#ff7758"/>
      {[-10,10].map(a=><circle key={a} cx={a} cy="3" r="5" fill="#fff"/>)}
    </g>
    <text x="160" y="153" fontSize="15" textAnchor="middle" fill="#292543">Temps en secondes</text>
  </svg>;
}

export function Meadow({edges,start,choose}:{edges:number[];start:number;choose?:(i:number)=>void}){
  return <div className="lab-web">
    <svg viewBox="0 0 300 360" aria-hidden="true">
      {links.map(([a,b],i)=>{
        if(!edges.includes(i))return null;
        const x=75+a%2*150,y=60+Math.floor(a/2)*120;
        const dx=(b%2-a%2)*150;
        return <g key={i} transform={'translate('+x+' '+y+')'} stroke="#292543" strokeWidth="4" fill="none">
          <path d={'M'+dx*.28+' 34L'+dx*.70+' 84'}/>
          <path transform={'translate('+dx*.70+' 84) rotate('+(-Math.atan2(dx,120)*180/Math.PI)+')'} d="M-8-12L0 0L8-12" strokeLinecap="round"/>
        </g>;
      })}
    </svg>
    {species.map((id,i)=><button key={id} disabled={!choose} aria-pressed={start===i} onClick={()=>choose?.(i)}>
      <WildArt id={id}/>{labels[id]}</button>)}
  </div>;
}

export function FieldLabArt({topic}:{topic:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#9bddff','#bdeaa4','#ffd985','#d6c6ff'][topic]}/>
    {topic===0?<svg x="0" y="0" width="320" height="166"><Track step={2} time={2}/></svg>:
      topic===2?<g stroke="#292543" strokeWidth="4" fill="#fff">
        <path d="M54 26H174V79H96L75 98V79H54Z"/>
        <path d="M194 49H287V102H264V120L240 102H194Z" fill="#a5eaff"/>
        <path d="M71 46H156M71 60H133M207 68H272M207 83H253"/>
        <Pilot x={251} y={190} flip gesture="listen"/>
      </g>:<><svg x="122" y="21" width="183" height="161"><WildArt id={topic===1?'owl':'rabbit'}/></svg>
        {topic===3&&<text x="110" y="92" fontSize="80" fill="#292543" fontWeight="bold">?</text>}</>}
    <Pilot x={66} y={193} size={1.17} gesture="point"/>
  </svg>;
}
