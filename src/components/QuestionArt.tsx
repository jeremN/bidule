import {Pilot} from './Pilot';
import {ScienceArt} from './ScienceArt';
import {Stars} from './SkyArt';
import type {Question} from './questions';

const pages=import.meta.glob<string>('../art/questions/*.webp',{eager:true,import:'default'});
export function QuestionArt({id}:{id:Question['id']}){
  return <img alt="" src={pages['../art/questions/'+id+'.webp']} width="506" height="335" draggable={false}/>;
}

function Flower({x,color}:{x:number;color:string}){
  return <g transform={'translate('+x+' 128)'}>
    <path d="M0 0V80" stroke="#23763b" strokeWidth="8"/>
    <path d="M0 58Q-40 56 -43 34Q-18 29 0 58Q20 29 42 39Q32 61 0 58Z" fill="#6ec858"/>
    {Array.from({length:7},(_,i)=><ellipse key={i} transform={'rotate('+360*i/7+')'} cy="-27" rx="14" ry="21" fill={color}/>)}
    <circle r="19" fill="#ffb337"/>
  </g>;
}
function Model({id,step}:{id:Question['id'];step:number}){
  switch(id){
    case 'rain':return <>
      <path d="M0 193Q150 134 360 178V220H0Z" fill="#7cc857"/>
      <path d="M84 94Q36 73 70 40Q85 31 119 35Q147 -17 203 27Q243 4 260 40Q307 28 318 68Q323 93 284 96Z" fill="#f3f5ff"/>
      {[0,1,2,3,4].map(i=><g key={i} transform={'translate('+(98+i*46)+' '+(step===2?121+i%3*21:65)+')'}>
        {step===0?[-10,9].map(x=><circle key={x} cx={x} cy={x/2} r="6" fill="#53caff"/>):
          <path d="M0 -19Q-23 13 0 14Q23 13 0 -19Z" fill="#338ae7"/>}
      </g>)}
      <Pilot x={45} y={191} size={.74} gesture="point"/>
    </>;
    case 'rainbow':return <>
      <rect width="360" height="210" fill={step?'#8cddff':'#8fa8c8'} stroke="none"/>
      {step===2&&['#f54e55','#ff8d32','#ffdc2f','#58c663','#3098fc','#8251d6'].map((stroke,i)=>
        <path key={stroke} d={'M'+(29+i*10)+' 190A'+(151-i*10)+' '+(151-i*10)+' 0 0 1 '+(331-i*10)+' 190'} stroke={stroke} strokeWidth="11" fill="none"/>)}
      {Array.from({length:25},(_,i)=><path key={i} d={'M'+(13+i*83%340)+' '+(12+i*37%146)+'l-4 9'} stroke="#ffffff" opacity=".8"/>)}
      {step===1&&<path d="M0 0H224L360 210H53Z" fill="#fffaac" opacity=".47" stroke="none"/>}
      <path d="M0 168Q70 146 150 175Q250 140 360 155V210H0Z" fill="#92d35e"/>
      <Pilot x={172} y={192} size={.85} gesture="cheer"/>
    </>;
    case 'song':return <>
      <path d="M0 160H360V210H0Z" fill="#ffdda6"/>
      <Pilot x={100} y={184} size={2.2} outfit="music"/>
      <path d="M139 136L217 115" strokeDasharray="4 6"/>
      <circle cx="264" cy="104" r="72" fill="#fff5d4"/>
      <path d="M247 57Q215 104 247 151L278 151Q313 104 278 57Z" fill="#773764"/>
      {[-1,1].map(s=><path key={s} transform={'translate(263 105) scale('+s+' 1)'} fill="#ffabb0"
        d={step===1?'M-14 -48Q12 0 -14 46Q-42 0 -14 -48Z':'M-14 -48Q-12 0 -14 46Q-42 0 -14 -48Z'}/>)}
      {step===1&&<g><path d="M209 92L219 105L210 121M314 92L305 105L314 121" fill="none"/>
        <path d="M157 47V16L190 11V40Q178 53 173 44Q171 34 184 35V20L163 24V46Q151 59 146 51Q143 41 157 41Z" fill="#ff715a"/></g>}
    </>;
    case 'boat':return <>
      <path d="M0 139H360V210H0Z" fill="#2096e7"/>
      <g transform={'translate(180 '+(115+step*13)+')'}>
        <path d="M-112 -8H112L76 49H-64Z" fill="#ff6c48"/>
        <path d="M-94 10H98" stroke="#fffcdd" strokeWidth="7"/>
        {Array.from({length:step},(_,i)=><g key={i} transform={'translate('+(-51+i*56)+' -57)'}>
          <rect width="48" height="48" rx="5" fill="#e1a34b"/>
          <path d="M5 5L43 43M43 5L5 43" stroke="#994e22"/>
        </g>)}
      </g>
      <path d="M0 139Q45 125 90 139T180 139T270 139T360 139V210H0Z" fill="#30cee2" opacity=".67"/>
      <path d="M18 167H77M214 183H304" stroke="white" strokeWidth="5"/>
    </>;
    case 'bee':return <>
      <path d="M0 178Q100 154 360 162V210H0Z" fill="#ace678"/>
      <Flower x={78} color="#ff83ad"/><Flower x={282} color="#ff83ad"/>
      <g transform={'translate('+[80,179,269][step]+' '+[83,53,79][step]+')'}>
        <ellipse rx="32" ry="20" fill="#ffc731"/>
        <path d="M-18 -14V14M-4 -16V16" strokeWidth="8"/>
        <circle cx="24" cy="-2" r="17" fill="#442744"/>
        <circle cx="30" cy="-7" r="5" fill="white" stroke="none"/>
        <ellipse cx="-17" cy="-23" rx="23" ry="11" fill="#fffaf0" transform="rotate(19)"/>
        {step>0&&[0,1,2,3].map(i=><circle key={i} cx={i*8-16} cy={step===2?28+i*5:19+i%2*4} r="5" fill="#ffc400" strokeWidth="1.5"/>)}
      </g>
    </>;
    case 'plant':return <>
      <path d="M0 115H360V210H0Z" fill="#9c573a"/>
      {Array.from({length:21},(_,i)=><circle key={i} cx={i*57%357} cy={130+i*19%72} r="4" fill="#703b2d" stroke="none"/>)}
      {step>0&&<path d={step===1?'M180 144Q214 153 197 181':'M180 123Q210 155 177 200M190 170L160 186M192 160L224 179'} stroke="#ffe0a6" fill="none" strokeWidth="6"/>}
      <ellipse cx="180" cy="136" rx="22" ry="15" fill="#efb95b"/>
      {step===2&&<><path d="M180 134Q167 83 180 52" stroke="#147d40" strokeWidth="8" fill="none"/>
        <path d="M174 87Q126 95 108 41Q169 36 174 87M179 65Q182 11 245 23Q229 67 179 65Z" fill="#5bc95c"/></>}
      <Pilot x={66} y={112} outfit="garden" gesture="point"/>
    </>;
    case 'stars':return <>
      <rect width="360" height="210" fill={['#73ccf9','#6456aa','#142049'][step]} stroke="none"/>
      <g opacity={step===2?1:step===1 ? .4 : 0} stroke="none"><Stars/></g>
      <path d="M0 155Q117 91 257 167L360 145V210H0Z" fill={step?'#264067':'#87d277'}/>
      <Pilot x={100} y={164} size={1.12} gesture="point"/>
    </>;
  }
}
export function QuestionModel({id,step}:{id:Question['id'];step:number}){
  if(id==='wind')return <ScienceArt topic="wind" k={[0,.22,.52][step]}/>;
  if(id==='shadow')return <ScienceArt topic="shadowSize" second k={step===1?1:0}/>;
  return <svg viewBox="0 0 360 210" aria-hidden="true" stroke="#282443" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    <rect width="360" height="210" stroke="none" fill="#a6e6ff"/>
    <Model id={id} step={step}/>
  </svg>;
}
