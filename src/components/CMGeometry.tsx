import {Pilot} from './Pilot';

export function Square({count}:{count:number}){
  return <svg viewBox="0 0 104 104" role="img" aria-label={count+' cases coloriées sur 100'}>
    <rect x="2" y="2" width="100" height="100" fill="#fffdf3"/>
    <rect x="2" y="2" width="100" height={10*Math.floor(count/10)} fill="#63d3cb"/>
    <rect x="2" y={2+10*Math.floor(count/10)} width={10*(count%10)} height="10" fill="#ffb053"/>
    {Array.from({length:11},(_,i)=><path key={i} d={'M2 '+(2+i*10)+'h100M'+(2+i*10)+' 2v100'} stroke="#313052" strokeWidth={i%10?.65:2}/>)}
  </svg>;
}
export function Garden({w,h,area,chosen}:{w:number;h:number;area:boolean;chosen:number[]}){
  return <svg viewBox="0 0 300 236" className="cm-plot" role="img" aria-label={'Parcelle de '+w+' mètres sur '+h+' mètres'}>
    <rect width="300" height="236" fill="#d9f3ff" rx="18"/>
    <g transform={'translate('+(150-w*17)+' '+(118-h*17)+')'}>
      <rect width={34*w} height={34*h} fill="#bce594"/>
      {Array.from({length:h},(_,i)=><g key={i}>
        {area&&chosen.includes(i)&&<rect width={34*w} height="34" y={i*34} fill="#ffcc58"/>}
        {Array.from({length:w},(_,j)=><g key={j} transform={'translate('+34*j+' '+34*i+')'}>
          <rect width="34" height="34" stroke="#36785d" strokeWidth="1" fill="none"/>
          <path d="M17 25Q4 22 7 11Q16 10 17 20Q18 7 28 9Q30 21 17 25Z" fill="#54b967" stroke="#22573c" strokeWidth="1.5"/>
        </g>)}
      </g>)}
      <g fill="#282443" textAnchor="middle" fontSize="17">
        <text x={17*w} y="-12">{w} m</text><text x={34*w+24} y={17*h+5}>{h} m</text>
      </g>
      {!area&&['M0 0h'+34*w,'M'+34*w+' 0v'+34*h,'M0 '+34*h+'h'+34*w,'M0 0v'+34*h].map((d,i)=>
        <path key={i} d={d} stroke={chosen.includes(i)?'#ec4c43':'#292543'} strokeWidth={chosen.includes(i)?7:3} strokeLinecap="round"/>)}
    </g>
  </svg>;
}
export function CMGeometry({topic}:{topic:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#9bddff','#ffd89c','#bce594','#e1d4ff'][topic]}/>
    {topic===0?<svg x="122" y="18" width="167" height="167"><Square count={75}/></svg>:
      topic===2?<svg x="103" y="20" width="210" height="166"><Garden w={4} h={3} area chosen={[1]}/></svg>:
        <g stroke="#292543" strokeWidth="4" strokeLinejoin="round">
          {topic===1?<><rect x="124" y="40" width="134" height="138" rx="16" fill="#ff7866"/>
            <path d="M145 40V178M169 69H237V114H169Z" fill="#fffdf3"/>
            <path d="M176 83H229M176 97H211"/>
            <g transform="translate(280 34) rotate(16)"><path d="M0 0H19V123L10 146L0 123Z" fill="#ffce46"/><path d="M0 123H19L10 146Z" fill="white"/></g></>:
            <><path d="M133 100L212 22L290 100L212 178Z" fill="#ffc956"/>
              <path d="M133 100H290M212 22V178" strokeDasharray="5 6"/>
              {[[133,100],[212,22],[290,100],[212,178]].map(([x,y])=><circle key={x+y*2} cx={x} cy={y} r="10" fill="#ff8474"/>)}</>}
        </g>}
    <Pilot x={61} y={177} size={1.18} gesture="point"/>
  </svg>;
}
