import { Pilot } from './Pilot';
import type { Investigation } from './science';

function Sun({x,y}:{x:number;y:number}){
  return <g transform={'translate('+x+' '+y+')'} stroke="#ffac23" strokeWidth="5">
    {Array.from({length:8},(_,i)=><path key={i} d="M0 -34V-42" transform={'rotate('+i*45+')'}/>)}
    <circle r="26" fill="#ffdb33" stroke="#282443" strokeWidth="3"/>
    <path d="M-9 -4v3M9 -4v3 M-7 8Q0 15 7 8" fill="none" stroke="#282443" strokeWidth="3"/>
  </g>;
}

function Figure({topic,second,k}:{topic:Investigation;second:boolean;k:number}){
  switch(topic){
    case 'wind':
      return <>
        <Sun x={58} y={54}/>
        <path d="M0 164Q130 116 238 165Q310 140 360 142V212H0Z" fill="#a2e574" stroke="none"/>
        <path d="M204 190L219 78H246L262 190Z" fill="#fff5c9"/>
        <path d="M222 190V159Q233 145 244 159V190Z" fill="#bd7747"/>
        <g transform={'translate(233 86) rotate('+(25+k*(second?1140:390))+')'}>
          {['#ff625e','#59c4ff','#ffbf26','#55dba1'].map((color,i)=>
            <path key={color} fill={color} transform={'rotate('+90*i+')'} d="M0 0L-21 -48L0 -71H13L8 -13Z"/>)}
          <circle r="10" fill="#fff"/>
        </g>
        <path d="M44 108H142q24 0 17-17t-21-3M98 122h61q20 0 12 14t-19 2" stroke="white" fill="none" strokeWidth="7" strokeDasharray="35 8" strokeDashoffset={-k*(second?240:80)}/>
        {k>0&&<g stroke="#282443" strokeWidth="4" fill="none" opacity={Math.min(1,4*k)}>
          <path d="M170 58Q181 36 201 29"/>
          {second&&<path d="M168 43Q178 26 195 20M295 114Q284 136 264 143M300 127Q289 145 272 152"/>}
        </g>}
        <Pilot x={98} y={175} size={.65} outfit="garden" gesture="point"/>
      </>;
    case 'shadowSize': {
      const x=second?202-87*k:202;
      const scale=82/(x-54);
      return <>
        <rect width="360" height="210" fill="#50477e" stroke="none"/>
        <path d="M55 105L258 9H360V201H258Z" fill="#fff6bb" stroke="none" opacity={second?1:k}/>
        <path d="M258 9V201" stroke="#ddba67"/>
        <g transform={'translate(309 105) scale('+scale+')'} opacity={second?1:k} fill="#433965" stroke="none">
          <circle r="23"/><path d="M16 -6L33 2L15 7M-10 5L-33 0L-28 11ZM-6 -19Q-20-32 0-22Q8-36 7-18Z"/>
        </g>
        <path d="M17 85H34L49 77V133L34 125H17Z" fill="#ff7656"/>
        <rect x="47" y="78" width="11" height="54" rx="5" fill="#ffde34"/>
        <path d={'M'+x+' 128V195'} stroke="#db9d5a" strokeWidth="7"/>
        <Pilot x={x} y={127} size={.64}/>
      </>;
    }
    case 'paint':
      return <>
        <rect width="360" height="210" fill="#ffe4b9" stroke="none"/>
        {['#ffdc19',second?'#f34346':'#3286fa'].map((c,i)=><g key={i} transform={'translate('+(i?304:56)+' 70)'}>
          <path d="M-36 0L-30 88Q0 105 30 88L36 0Z" fill={c}/>
          <ellipse rx="36" ry="12" fill={c}/><path d="M-23 23v39" stroke="white" strokeWidth="7"/>
        </g>)}
        <ellipse cx="180" cy="135" rx="83" ry="57" fill="#fff"/>
        <ellipse cx={155+25*k} cy="135" rx="36" ry="32" fill="#ffdc19" stroke="none"/>
        <ellipse cx={205-25*k} cy="135" rx="36" ry="32" fill={second?'#f34346':'#3286fa'} stroke="none"/>
        <ellipse cx="180" cy="135" rx={65*k} ry={41*k} fill={second?'#ff8b21':'#57b745'} stroke="none"/>
        <g transform={'translate('+(180+32*Math.sin(k*17))+' 125) rotate(26)'}>
          <rect x="-7" y="-120" rx="7" width="14" height="95" fill="#ed6d4c"/>
          <path d="M-15 -39H15V-16Q20 5-15 14Z" fill="#774533"/><rect x="-16" y="-43" width="32" height="20" fill="#bce0ed"/>
        </g>
      </>;
    case 'vibrations': {
      const start=second?180:60;
      const deflection=40*Math.sin(k*Math.PI*(second?16:8));
      return <>
        <rect x="16" y="28" width="328" height="154" rx="42" fill="#fdab47"/>
        <circle cx="238" cy="105" r="52" fill="#a46636"/><circle cx="238" cy="105" r="42" fill="#3b2540"/>
        {[start,300].map(x=><rect key={x} x={x-8} y="67" width="16" height="76" rx="7" fill="#fff1cd"/>)}
        <path d={'M'+start+' 105Q'+(start+300)/2+' '+(105+deflection)+' 300 105'} stroke="#fff" strokeWidth="5" fill="none"/>
        {k>0&&<path d={second?'M116 162q6-19 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0':'M116 162q12-19 24 0t24 0t24 0t24 0t24 0'} fill="none" strokeWidth="4"/>}
        <path d="M77 66V40l29-6v26M77 66q-10 10-16 0q1-9 16-6M106 60q-10 10-16 0q1-9 16-6" fill="#282443"/>
      </>;
    }
    case 'ramp': {
      const height=second?104:48;
      const distance=second?275:163;
      const split=118/distance;
      const x=k<split?34+118*(k/split)**2:34+distance-(distance-118)*((1-k)/(1-split))**2;
      return <>
        <path d="M0 180H360V210H0Z" fill="#78cc80"/>
        <path d={'M0 '+(180-height)+'H34L152 180H0Z'} fill="#d79e60"/>
        <path d="M196 181V108L233 120L196 132M311 181V108L348 120L311 132" fill="#ff6353"/>
        <g transform={'translate('+x+' '+(180-height*Math.max(0,(152-x)/118))+') rotate('+(x<152?Math.atan(height/118)*180/Math.PI:0)+')'}>
          <path d="M-25 -9V-27H-15L-11 -40H6L14 -27L25 -23V-9Z" fill="#ffca30"/>
          <path d="M-14 -27L-11 -40H6L14 -27Z" fill="#fff"/>
          {[-15,15].map(cx=><circle key={cx} cx={cx} cy="-9" r="8" fill="#fff" strokeWidth="6"/>)}
        </g>
      </>;
    }
    case 'solar':
      return <>
        <Sun x={73} y={49}/>
        <path d="M93 151V183H279V137" fill="none" strokeWidth="6"/>
        <path d="M96 105V162" strokeWidth="11"/>
        <g transform="translate(95 117) rotate(-8)">
          <rect x="-65" y="-35" width="130" height="70" rx="4" fill="#3c57a7"/>
          <path d="M-32 -33V33M0 -33V33M32 -33V33M-63 0H63" stroke="#90cfff"/>
          {!second&&<rect x="-70" y="-40" width="140" height="80" rx="5" fill="#ad7551"/>}
        </g>
        <path d="M154 183H192" stroke="#a6e6ff" strokeWidth="10"/>
        <path d={'M154 183L192 '+(150+33*k)} strokeWidth="6"/>
        <circle cx="154" cy="183" r="5" fill="#ffbf3b"/><circle cx="192" cy="183" r="5" fill="#ffbf3b"/>
        <circle cx="279" cy="87" r="61" fill="#fffccc" stroke="none" opacity={second&&k>=.99?1:0}/>
        <path d="M259 133V119a36 36 0 1 1 40 0V133Z" fill={second&&k>=.99?'#ffda30':'white'}/>
        <rect x="258" y="130" width="42" height="20" rx="7" fill="#a2afc9"/>
      </>;
    case 'globe': {
      const a=Math.PI*(second?k:1+k);
      return <>
        <rect width="360" height="210" stroke="none" fill="#27244f"/>
        <Sun x={56} y={105}/>
        <path d="M103 105H138M95 66H147M95 144H147" stroke="#ffda3b"/>
        <g transform="translate(244 105)">
          <circle r="90" fill="#55beff"/>
          <g transform={'rotate('+(a*180/Math.PI)+')'} fill="#96df66">
            <path d="M-50 -54L-21 -69L0 -43L-11 -12L-48 -6L-66 -20Z"/>
            <path d="M26 -22L59 -13L72 23L45 40L28 72L4 36Z"/>
            <path d="M-71 12L-35 18L-21 45L-49 57Z"/>
          </g>
          <path d="M0 -90A90 90 0 0 1 0 90Z" fill="#211840" opacity=".8"/>
          <circle cx={-50*Math.cos(a)} cy={-50*Math.sin(a)} r="24" fill="#fff"/>
          <Pilot x={3-50*Math.cos(a)} y={15-50*Math.sin(a)} size={.44}/>
        </g>
      </>;
    }
  }
}

export function ScienceArt({topic,second=false,k=0}:{topic:Investigation;second?:boolean;k?:number}){
  return <svg viewBox="0 0 360 210" aria-hidden="true" stroke="#282443" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    <rect width="360" height="210" stroke="none" fill="#a6e6ff"/>
    <Figure topic={topic} second={second} k={k}/>
  </svg>;
}
