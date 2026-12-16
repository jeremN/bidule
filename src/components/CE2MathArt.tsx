import {Pilot} from './Pilot';

export function Ruler({mm,offset}:{mm:number;offset:number}){
  return <svg viewBox="0 0 360 128" className="ce-ruler" role="img" aria-label={'Règle de 0 à 6 cm. '+(offset?'Zéro décalé de '+Math.abs(offset/10)+' cm vers la '+(offset>0?'droite.':'gauche.'):'Zéro aligné. Segment de '+mm+' petites graduations.')}>
    <rect width="360" height="128" rx="18" fill="#d9f3ff"/>
    <g transform={'translate('+(78+offset*3.4)+' 49)'} stroke="#292543" strokeWidth="2">
      <rect x="-10" width="224" height="64" rx="6" fill="#ffdb67"/>
      {Array.from({length:61},(_,i)=><path key={i} d={'M'+i*3.4+' 0v'+(i%10===0?28:i%5===0?20:11)} strokeWidth={i%5?1:2}/>)}
      {[0,1,2,3,4,5,6].map(i=><text key={i} x={i*34} y="52" textAnchor="middle" fill="#292543" stroke="none" fontSize="21">{i}</text>)}
    </g>
    <path d={'M78 49V23h'+mm*3.4+'V49'} fill="none" stroke="#ae2e51" strokeWidth="3" strokeDasharray="4 3"/>
    <path d={'M78 23h'+mm*3.4} stroke="#ae2e51" strokeWidth="7" strokeLinecap="round"/>
    <text x="308" y="32" fontSize="17">cm</text>
  </svg>;
}
export function WorkshopArt({topic}:{topic:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#9bddff','#ffd2a0','#a4e7c2','#ddd1ff'][topic]}/>
    <g stroke="#292543" strokeWidth="4" strokeLinejoin="round">
      {topic===0&&[3,0,4,8].map((n,i)=><g key={i} transform={'translate('+(101+i*52)+' 58)'}>
        <rect width="48" height="78" rx="10" fill={['#a8eebc','#ff9895','#aadeff','#ffdf57'][i]}/>
        <text x="24" y="54" textAnchor="middle" stroke="none" fill="#292543" fontWeight="bold" fontSize="46">{n}</text>
      </g>)}
      {topic===1&&['+','−','×','÷'].map((n,i)=><g key={i} transform={'translate('+(163+i%2*78)+' '+(60+Math.floor(i/2)*80)+') rotate(-8)'}>
        <rect x="-34" y="-34" width="68" height="68" rx="18" fill={i%3?'#fff7dd':'#98dfff'}/>
        <text y="17" fontSize="54" textAnchor="middle" fill="#292543" stroke="none">{n}</text>
      </g>)}
      {topic===2&&<g transform="translate(102 104) rotate(-23)">
        <rect width="201" height="64" rx="9" fill="#ffdd62"/>
        {Array.from({length:19},(_,i)=><path key={i} d={'M'+(10+i*10)+' 0v'+(i%3?16:31)} strokeWidth="3"/>)}
        <path d="M12-19H170L195-9L170 1H12Z" fill="#ff8988"/>
      </g>}
      {topic===3&&<><rect x="122" y="21" width="162" height="162" rx="17" fill="#fffdf3"/>
        <path d="M143 42H263L143 162Z" fill="#83d8f8"/>
        {Array.from({length:16},(_,i)=><circle key={i} cx={143+i%4*40} cy={42+Math.floor(i/4)*40} r="6" fill="#ffcf48"/>)}</>}
    </g>
    <Pilot x={61} y={172} size={1.22} gesture="point"/>
  </svg>;
}
