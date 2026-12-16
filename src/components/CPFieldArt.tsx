import {Landmark} from './DiscoveryScenes';
import {Pilot} from './Pilot';
import {Season} from './Seasons';
import {Sign} from './FireflyArt';

export function Place({id}:{id:number}){
  if(id!==2)return <Landmark id={id}/>;
  return <svg viewBox="0 0 96 76" aria-hidden="true" fill="#ffdd7a" stroke="#282443" strokeWidth="3" strokeLinejoin="round">
    <path d="M8 68V31H88V68ZM44 23V3L63 9L44 14" />
    <path d="M2 32L18 17H78L94 32ZM35 68V43H61V68Z" fill="#ff6653"/>
    <path d="M15 42H27V55H15ZM69 42H81V55H69Z" fill="#8adbff"/>
    <circle cx="48" cy="27" r="8" fill="white"/><path d="M48 22V27L53 29" fill="none" strokeWidth="2"/>
  </svg>;
}

export function Gauge({value}:{value:number}){
  const y=172-value*5;
  return <svg viewBox="0 0 120 210" role="img" aria-label={'Thermomètre gradué de zéro à trente, colonne rouge à '+value+' degrés Celsius'}>
    <rect x="4" y="3" width="112" height="203" rx="26" fill="#d2f3ff" stroke="#282443" strokeWidth="3"/>
    <path d="M28 178V23" stroke="#292541" strokeWidth="20" strokeLinecap="round"/>
    <path d="M28 178V23" stroke="white" strokeWidth="15" strokeLinecap="round"/>
    <circle cx="28" cy="182" r="14" fill="#f54242" stroke="#282443" strokeWidth="3"/>
    <path d={'M28 182V'+y} stroke="#f54242" strokeWidth="13"/>
    {Array.from({length:31},(_,i)=><g key={i} transform={'translate(41 '+(172-i*5)+')'} fill="#282443">
      <path d={i%5?'M0 0H8':'M0 0H17'} stroke="#282443" strokeWidth={i%5?1.5:2.5}/>
      {i%5===0&&<text x="64" y="5" textAnchor="end" fontSize="16" fontWeight="bold">{i}°</text>}
    </g>)}
    <path d={'M12 '+y+'H58'} stroke="#b6102c" strokeWidth="2" strokeDasharray="3 2"/>
    <text x="74" y="194" fontSize="17" fontWeight="bold">°C</text>
  </svg>;
}

export function Samples({stage}:{stage:number}){
  const same=stage>=2;
  return <svg viewBox="0 0 320 198" role="img" aria-label={'Pots identiques. Coton à la graduation 8, riz à la graduation '+(same?'1':'8')+(stage?' . Coton 10 grammes, riz '+(same?'10':'80')+' grammes.':'')}>
    {[0,1].map(i=><g key={i} transform={'translate('+(i*152+84)+' 0)'} stroke="#282443" strokeWidth="3" strokeLinejoin="round">
      <rect x="-51" y="12" width="102" height="108" rx="8" fill="#d5f3ff"/>
      <rect x="-47" y={same&&i?106:36} width="94" height={same&&i?10:80} fill={i?'#ffcd79':'white'} stroke="none"/>
      {i?Array.from({length:same?8:64},(_,k)=><path key={k} stroke="#b7763a" strokeLinecap="round" strokeWidth="2" d={'M'+(-43+k%8*11)+' '+(112-10*Math.floor(k/8))+'l6-3'}/>):
        Array.from({length:12},(_,k)=><circle key={k} cx={-30+k%3*30} cy={50+20*Math.floor(k/3)} r="13" fill="white" stroke="#bad1ef" strokeWidth="2"/>)}
      {Array.from({length:10},(_,k)=><path key={k} d={'M-51 '+(116-10*k)+'h'+(k%2?7:13)} strokeWidth="2"/>)}
      {stage>0&&<><rect x="-64" y="121" width="128" height="42" rx="9" fill="#69cbb9"/>
        <rect x="-37" y="126" width="74" height="31" rx="4" fill="white"/>
        <text y="149" fontSize="21" fontWeight="bold" fill="#282443" textAnchor="middle" stroke="none">{i&&!same?80:10} g</text></>}
      <text y={stage?189:149} fill="#282443" stroke="none" fontSize="21" textAnchor="middle">{i?'Riz':'Coton'}</text>
    </g>)}
  </svg>;
}

export function FieldCover({topic}:{topic:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#9bddff','#ffdb95','#b2e8fc','#bdceff','#b0ece1','#494582'][topic]}/>
    <path d="M0 135Q120 97 205 138T320 112V205H0" fill={topic===5?'#478bb3':'#95d57e'}/>
    {topic===0&&<><path d="M30 166H158V96H264" stroke="#fffae5" strokeWidth="26" fill="none"/>
      {[0,1,2].map((id,i)=><svg key={id} x={12+98*i} y={98-36*i} width="96" height="76"><Place id={id}/></svg>)}</>}
    {topic===1&&<g transform="translate(214 95)" stroke="#292541" strokeWidth="5">
      <circle r="74" fill="#fffdf3"/>{Array.from({length:12},(_,i)=><path key={i} d="M0-57V-66" transform={'rotate('+i*30+')'}/>)}
      <path d="M0-52V0L38 20" fill="none" strokeWidth="9" strokeLinecap="round"/><circle r="8" fill="#ff564a"/>
    </g>}
    {topic===2&&[0,1,2,3].map(i=><svg key={i} x={4+i%2*157} y={4+Math.floor(i/2)*100} width="153" height="97"><Season index={i}/></svg>)}
    {topic===3&&<svg x="154" y="4" width="140" height="197"><Gauge value={23}/></svg>}
    {topic===4&&<Samples stage={1}/>}
    {topic===5&&[1,2,3].map((n,i)=><svg key={n} x={123+i*59} y={12+(i%2)*76} width="76" height="76"><Sign n={n}/></svg>)}
    {[1,3,5].includes(topic)&&<Pilot x={75} y={167} size={1.42} gesture={topic===5?'listen':'point'}/>}
  </svg>;
}
