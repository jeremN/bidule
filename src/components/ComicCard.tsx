import type { ReactNode } from 'react';
import { Pilot } from './Pilot';
import { Item } from './ItemArt';
import { Animal } from './Animal';
import { Star } from './LogicArt';
import { Accessory } from './RoutineArt';
import { ObjectCard } from './Everyday';

function Panel({children,sky='#9ee4ff',ground}:{children:ReactNode;sky?:string;ground?:string}){
  return <span className="art lesson-scene" aria-hidden="true">
    <svg viewBox="0 0 210 140" stroke="#282443" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect width="210" height="140" fill={sky} stroke="none"/>
      {ground && <path d="M0 92Q46 60 118 92Q183 65 210 79V140H0Z" fill={ground} stroke="none"/>}
      {children}
    </svg>
  </span>;
}
function Picture({x,y,w,children}:{x:number;y:number;w:number;children:ReactNode}){
  return <svg x={x} y={y} width={w} height={w} stroke="none" fill="#282443">{children}</svg>;
}
function Cloud({x,y,size=1}:{x:number;y:number;size?:number}){
  return <path transform={'translate('+x+' '+y+') scale('+size+')'} d="M12 41C-5 41 -4 15 15 15C21 -7 51 -2 54 14C78 7 87 41 65 41Z" fill="#fffdf5"/>;
}
function Sun({x,y}:{x:number;y:number}){
  return <g transform={'translate('+x+' '+y+')'}>
    {Array.from({length:8},(_,n)=><path key={n} transform={'rotate('+n*45+')'} d="M0 35V42" stroke="#f98936" strokeWidth="6"/>)}
    <circle r="28" fill="#ffdb42"/><path d="M-11 -3V0M11 -3V0M-5 9Q0 15 5 9"/>
  </g>;
}
function Rain({x,y}:{x:number;y:number}){
  return <g>{[0,1,2].map(n=><path key={n} d={'M'+(x+22*n)+' '+(y+n%2*8)+'l-8 17'} stroke="#3281d9" strokeWidth="8"/>)}</g>;
}
function Wheel({x}:{x:number}){
  return <g><circle cx={x} cy="106" r="20" fill="#4a5073"/><circle cx={x} cy="106" r="9" fill="#d2edff"/></g>;
}
function Book(){
  return <g><path d="M24 71L103 85L186 71V123L104 136L24 123Z" fill="#ff6354"/>
    <path d="M30 61Q72 56 105 82Q139 56 180 61V113Q138 108 105 129Q67 109 30 113Z" fill="#fffbe4"/>
    <path d="M105 82V126M46 86L80 92M46 97L75 102M133 94L163 86" stroke="#c58f68"/></g>;
}
function Twinkle({x,y}:{x:number;y:number}){
  return <path transform={'translate('+x+' '+y+')'} d="M0 -13Q2 -2 11 0Q2 2 0 13Q-2 2 -11 0Q-2 -2 0 -13Z" strokeWidth="2.5" fill="#fff29a"/>;
}

type Scene='harvest'|'tell'|'wagon'|'memory'|'puzzle'|'search'|'odd'|'shadow'|'missing'|'snack'|'actions'|'transport'|'words'|'echo'|'water'|'bulletin'|'sky'|'weather'|'rainbow'|'numbers'|'farmWords'|'homeWords'|'satchel'|'dress'|'describe';

export function comicCard(id:Scene){
  switch(id){
    case 'harvest':return <Panel ground="#89d688">
      <path d="M35 104L42 33H61L73 104Z" fill="#ae734c"/>
      <path d="M-3 25Q0 -7 47 -7Q77 -23 87 9Q126 10 119 44Q110 70 76 60Q55 85 32 64Q-5 72 -3 25Z" fill="#53bf76"/>
      {[12,62,132,161].map((x,i)=><Picture key={x} x={x} y={[24,9,47,62][i]} w={44}><Item id={0}/></Picture>)}
      <path d="M101 84H203L191 126H113Z" fill="#ffb540"/><path d="M109 99H197M134 90V118M164 90V118" stroke="#b86033"/>
    </Panel>;
    case 'tell':return <Panel sky="#7360b2"><Book/><Pilot x={105} y={81} size={1.05} angle={-9}/><Twinkle x={35} y={35}/><Twinkle x={167} y={36}/><Twinkle x={145} y={12}/></Panel>;
    case 'wagon':return <Panel ground="#a7e58b">
      <path d="M0 126H210M0 93H210" strokeWidth="8"/>
      <rect x="21" y="12" width="168" height="94" rx="14" fill="#ff735b"/>
      {[31,111].map((x,i)=><g key={x}><rect x={x} y="24" width="68" height="55" rx="9" fill="#fff6cd"/>
        <Picture x={x} y={19} w={68}><Animal kind={i?'chat':'chien'} cutout/></Picture></g>)}
      <path d="M16 12H194M25 86H185" strokeWidth="8"/><Wheel x={59}/><Wheel x={151}/>
    </Panel>;
    case 'memory':return <Panel sky="#beb1ff">{[0,1].map(n=><g key={n} transform={'translate('+(56+n*98)+' 70) rotate('+(n?7:-7)+')'}>
      <rect x="-40" y="-53" width="80" height="108" rx="13" fill="#8863d6"/>
      <rect x="-40" y="-57" width="80" height="105" rx="13" fill="#fffaf0"/><Picture x={-37} y={-40} w={74}><Star/></Picture>
    </g>)}</Panel>;
    case 'puzzle':return <Panel sky="#ffeda4">
      <path d="M13 21H90V49C131 20 131 90 90 68V112H13V77C52 99 52 34 13 54Z" fill="#56c6ff"/>
      <path d="M126 30H195V122H126V84C162 111 164 43 126 62Z" fill="#ff7968" transform="rotate(10 161 76)"/>
      <path d="M99 18L96 7M111 22L118 11"/>
    </Panel>;
    case 'search':return <Panel sky="#6fd9e6">
      <path d="M0 93Q39 70 105 103T210 100V140H0Z" stroke="none" fill="#4bb9d8"/>
      <path d="M117 88L174 129" strokeWidth="23"/><path d="M117 88L174 129" stroke="#ff7855" strokeWidth="13"/>
      <circle cx="87" cy="61" r="52" fill="#d6ffff" strokeWidth="7"/>
      <path d="M63 61L46 46V78L63 66Q85 97 120 61Q84 22 63 61Z" fill="#ff914a"/><circle cx="99" cy="57" r="4" fill="#282443"/>
      <path d="M80 47Q73 61 80 75" stroke="#fff9e2" strokeWidth="7"/>
      <circle cx="167" cy="42" r="9" fill="white"/><circle cx="183" cy="19" r="5" fill="white"/>
    </Panel>;
    case 'odd':return <Panel sky="#6469b1">{[6,139].map(x=><Picture key={x} x={x} y={48} w={64}><Star/></Picture>)}
      <circle cx="105" cy="79" r="27" fill="#ff7a56"/><path d="M105 34V15M90 39L81 26M120 39L129 26" stroke="#fff9ce" strokeWidth="6"/></Panel>;
    case 'shadow':return <Panel sky="#ffe5ae" ground="#a0d695">
      <g style={{filter:'brightness(.24)'}}><Picture x={96} y={6} w={112}><Animal kind="chat" cutout/></Picture></g>
      <Picture x={4} y={32} w={103}><Animal kind="chat" cutout/></Picture>
    </Panel>;
    case 'missing':return <Panel ground="#96de81">
      <Picture x={1} y={10} w={115}><Animal kind="vache" cutout/></Picture>
      <path d="M-5 148V103Q3 73 37 88Q69 66 94 98Q118 89 139 121Q171 84 216 110V148Z" fill="#58bf73"/>
      <path d="M126 73Q102 38 135 17Q184 -3 194 43Q201 84 153 85L129 100Z" fill="#fffdf2"/>
      <path d="M141 37Q146 22 162 29Q176 40 158 48L155 54M155 66V67" strokeWidth="8"/>
    </Panel>;
    case 'snack':return <Panel sky="#ffe7ad"><Pilot x={58} y={102} size={1} outfit="baker"/><Pilot x={152} y={102} size={1.04} flip/>
      <path d="M0 96H210V140H0Z" fill="#ff8973"/>
      {[62,148].map(x=><g key={x} transform={'translate('+x+' 107)'}><ellipse rx="39" ry="17" fill="#fffdf6"/><ellipse cy="-6" rx="25" ry="14" fill="#f3a955"/><path d="M-9 -6H-8M4 -12H5M10 -4H11" strokeWidth="6"/></g>)}</Panel>;
    case 'actions':return <Panel sky="#fbb0a0"><Pilot x={104} y={103} size={1.32}/><Book/><path d="M34 34L22 23M169 37L184 27" stroke="white" strokeWidth="7"/></Panel>;
    case 'transport':return <Panel><Cloud x={12} y={11} size={.74}/>
      <path d="M92 76V39H154V76M132 38V12H148V38" fill="#fffef3"/><path d="M103 54H113M132 54H142" strokeWidth="9" stroke="#4879ab"/>
      <path d="M17 71H193L166 111H53Z" fill="#ff6956"/><path d="M45 87H163" stroke="#fff6cc" strokeWidth="7"/>
      <path d="M-1 104Q18 89 39 104T81 104T123 104T165 104T211 104V142H-1Z" fill="#44b8ed"/>
    </Panel>;
    case 'words':return <Panel ground="#e8c486">
      <path d="M92 82L140 19L183 80" strokeWidth="23"/><path d="M92 82L140 19L183 80" stroke="#ffb934" strokeWidth="14"/>
      <path d="M164 83L194 71L192 106H142Z" fill="#667492"/>
      <rect x="12" y="86" width="116" height="36" rx="18" fill="#494f69"/>
      {[33,70,107].map(x=><circle key={x} cx={x} cy="104" r="9" fill="#c0d0e7"/>)}
      <path d="M20 86V55H40V22H89L101 86Z" fill="#ffbb34"/><path d="M52 34H80L87 64H52Z" fill="#c1f3ff"/>
    </Panel>;
    case 'echo':return <Panel sky="#ffcb9c">
      {[0,1].map(n=><g key={n} transform={'translate('+(54+102*n)+' '+(n?49:71)+')'}>
        <path d="M-44 0V41Q0 68 44 41V0Z" fill={n?'#4ac6e8':'#fa6560'}/><path d="M-39 14L-19 48L0 19L20 48L39 14" stroke="#ffdf4f" strokeWidth="6"/>
        <ellipse rx="44" ry="16" fill="#fffcdf"/><path d="M-27 -39L6 -7" strokeWidth="9"/><circle cx="6" cy="-7" r="9" fill="#ffe63f"/>
      </g>)}</Panel>;
    case 'water':return <Panel><path d="M0 59Q60 47 98 60T210 58V140H0Z" fill="#4fb8f7"/>
      <path d="M19 48L58 12L97 48Z" fill="#fff4cc"/><path d="M9 43L63 52L110 40L88 65H32Z" fill="#ff7056"/>
      <path d="M125 119L131 96L161 87L190 103L185 121Z" fill="#788aaa"/>
      <circle cx="157" cy="69" r="8" fill="#cffaff"/><circle cx="175" cy="46" r="5" fill="#cffaff"/>
    </Panel>;
    case 'bulletin':return <Panel ground="#88d581"><Sun x={53} y={53}/><Cloud x={22} y={69}/><Pilot x={151} y={118} size={1.23} flip/></Panel>;
    case 'sky':return <Panel><Sun x={114} y={58}/><Cloud x={9} y={68} size={1.25}/><Cloud x={132} y={82} size={.9}/></Panel>;
    case 'weather':return <Panel sky="#b1d6ff">
      {['#ff6656','#ffca39','#66ce86','#8577df'].map((stroke,i)=><path key={stroke} d={'M'+(15+i*11)+' 104A'+(90-i*11)+' '+(90-i*11)+' 0 0 1 '+(195-i*11)+' 104'} stroke={stroke} strokeWidth="12"/>)}
      <Cloud x={3} y={57}/><Cloud x={128} y={57}/><Rain x={23} y={109}/><Rain x={146} y={109}/>
    </Panel>;
    case 'rainbow':return <Panel sky="#fff1cd">{['#ff554c','#ffe146','#48a9fc'].map((fill,i)=><g key={fill} transform={'translate('+(41+i*64)+' '+(i===1?46:68)+')'}>
      <path d="M0 33Q17 51 3 81" strokeWidth="3"/><ellipse rx="30" ry="36" fill={fill}/><path d="M-17 -9Q-14 -20 -6 -21" stroke="white" strokeWidth="7"/></g>)}</Panel>;
    case 'numbers':return <Panel sky="#8bd8c3">{[1,2,3].map(n=><g key={n} transform={'translate('+(n*65-25)+' '+(n===2?58:77)+') rotate('+(n-2)*9+')'}>
      <rect x="-29" y="-34" width="58" height="73" rx="9" fill="#ffac59"/><rect x="-29" y="-39" width="58" height="69" rx="9" fill="#fff2b6"/>
      <text y="13" fill="#282443" stroke="none" fontWeight="700" fontSize="52" textAnchor="middle">{n}</text></g>)}</Panel>;
    case 'farmWords':return <Panel ground="#9cdb7e"><Cloud x={20} y={14} size={.65}/><Picture x={5} y={26} w={108}><Animal kind="vache" cutout/></Picture><Picture x={111} y={42} w={86}><Animal kind="cochon" cutout/></Picture></Panel>;
    case 'homeWords':return <Panel sky="#ffdba4"><path d="M17 69L104 7L193 69M39 59V129H173V59" fill="#fffaf0"/><Picture x={49} y={57} w={59}><ObjectCard index={2}/></Picture><Picture x={107} y={57} w={59}><ObjectCard index={5}/></Picture></Panel>;
    case 'satchel':return <Panel sky="#b4f1dc">
      <path d="M81 36Q82 -5 128 15L132 36" strokeWidth="9"/>
      <rect x="44" y="24" width="123" height="104" rx="22" fill="#568bfc"/><rect x="56" y="72" width="98" height="45" rx="15" fill="#ff8c53"/>
      <path d="M60 86H149M77 88V98"/><Picture x={82} y={27} w={42}><Star/></Picture>
    </Panel>;
    case 'dress':return <Panel sky="#aac9ff"><Cloud x={10} y={14}/><Rain x={30} y={70}/><Pilot x={138} y={127} size={1.35}/><Picture x={103} y={-4} w={81}><Accessory id={0}/></Picture></Panel>;
    case 'describe':return <Panel ground="#a0da83"><Cloud x={21} y={13} size={.68}/><Pilot x={118} y={91} size={1.06}/>
      <path d="M38 81H170L203 128H10Z" fill="#ff7669"/><path d="M33 105H181M91 86L86 123M138 86L144 123" stroke="#ffe3c3" strokeWidth="6"/>
      {[0,1,5].map((id,i)=><Picture key={id} x={26+i*59} y={i===2?48:68} w={51}><Item id={id}/></Picture>)}</Panel>;
  }
}
