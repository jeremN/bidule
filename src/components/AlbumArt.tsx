import { TaleArt } from './TaleArt';
import { WorldArt, worlds } from './WorldArt';
import type { Book } from './stories';

function Sun({moon=false}){
  return <g transform="translate(239 44)">
    {!moon&&Array.from({length:8},(_,i)=><path key={i} transform={'rotate('+i*45+')'} d="M0 -29V-35"/>)}
    <circle r="23" fill="#ffdf61"/><path d="M-10 -3v2m20 -2v2M-5 6q5 6 10 0" fill="none"/>
  </g>;
}
function Sky({night=false}){
  return <><rect width="300" height="200" fill={night?'#55569d':'#9ce5ff'} stroke="none"/>
    {night?<path d="M20 27h10m-5 -5v10M105 64h12m-6 -6v12M169 23h10m-5 -5v10M265 96h10m-5 -5v10" stroke="#fff5c2"/>:
      <path d="M17 56Q9 30 39 35C39 12 78 13 79 38Q104 34 99 56Z" fill="white" stroke="none"/>}
  </>;
}
function Eyes({closed=false}){
  return <g fill="none" strokeWidth="4">
    <path d={closed?'M-17 0q5 6 10 0M7 0q5 6 10 0':'M-12 -2v5M12 -2v5'}/>
    <path d="M-4 9q4 5 8 0" strokeWidth="2.5"/>
  </g>;
}
function Cat({p}:{p:number}){
  const asleep=p===0||p===3;
  return <><Sky/><path d="M0 123H300V200H0" fill="#ffbf8f"/>
    <path d="M0 133H300M0 184H300M40 184L31 202M224 184L234 204" stroke="#dc895f"/>
    <ellipse cx="149" cy="158" rx="122" ry="25" fill="#ffecaa"/>
    <g transform={['translate(120 129)','translate(106 117)','translate(145 80) rotate(12)','translate(165 129)'][p]} fill="#ff9850">
      <path d="M-41 0C-109 2 -71 -66 -63 -42Q-66 -9 -38 -17Z"/>
      <ellipse cx="-9" rx="52" ry={asleep?25:34}/>
      {p===2?<><path d="M17 11Q28 -9 76 16L70 30Q46 25 24 30" />
        <ellipse cx="70" cy="23" rx="16" ry="10" fill="#fff5cf"/></>:<ellipse cx="24" cy="23" rx="19" ry="10" fill="#fff5cf"/>}
      <g transform={asleep?'translate(36 -5) rotate(12)':'translate(36 -33)'}>
        <path d="M-36 0L-35 -42L-12 -26Q0 -29 14 -25L34 -40L36 0C36 40 -36 40 -36 0Z"/>
        <path d="M-6 -25L-1 -14L5 -25" fill="#bf542b" stroke="none"/>
        <path d="M-22 8l-24 -4m24 11l-20 4M22 8l24 -4m-24 11l20 4"/><Eyes closed={asleep}/>
      </g>
    </g>
    <g transform={'translate('+[255,202,70,88][p]+' 146) rotate('+p*72+')'}>
      <circle r="20" fill="#fa605b"/><path d="M-18 -9Q0 3 18 -9L19 3Q0 17 -19 3Z" fill="#fff2b0"/>
    </g>
    {asleep&&<path d="M155 66h13l-13 12h13M184 29h22l-22 20h22" fill="none" strokeWidth="4"/>}
  </>;
}
function Snail({p}:{p:number}){
  return <><Sky night/>{p>0&&<g transform="translate(22 -11)"><Sun moon/></g>}
    <path d="M-5 166Q125 185 306 94V210H-5" fill="#65c896"/>
    <path d="M-5 191Q40 154 66 206Q123 161 154 205Q185 159 210 184Q246 137 310 160V210H-5Z" fill="#36877a" stroke="none"/>
    <g transform={'translate('+[59,116,163,187][p]+' '+[143,138,125,117][p]+') rotate('+(-6*p)+')'}>
      <path d="M-52 15Q-11 13 19 3C10 -43 61 -37 57 -1Q55 28 -52 23Z" fill="#ffe989"/>
      <circle cx="-11" cy="-14" r="32" fill="#ff9067"/><path d="M-12 -11c-8 -9 12 -15 13 -2C5 12 -34 7 -33 -14Q-31 -39 -1 -36" fill="none"/>
      <path d="M26 -22l-4 -16M47 -23l5 -15"/><circle cx="22" cy="-38" r="4"/><circle cx="52" cy="-38" r="4"/>
      <g transform="translate(38 -12)"><Eyes closed={p===3}/></g>
    </g></>;
}
function Sea(){
  return <><path d="M-3 142Q45 125 90 142T185 142T305 142V206H-3" fill="#45bde8"/>
    <path d="M12 171q18 8 34 0m55 12q18 8 34 0m80 -17q18 8 34 0" stroke="white" fill="none"/></>;
}
function Boat({p}:{p:number}){
  return <><Sky/><Sun/>
    {p===3&&<g transform="translate(240 114)"><path d="M-16 28L-9 -28H9L16 28Z" fill="white"/><path d="M-13 9L-11 -7H11L13 9ZM-16 -28L0 -43L16 -28Z" fill="#ff665d"/></g>}
    <Sea/>
    {p>0&&<path d="M12 68h56q18 -10 3 -16M20 81h24q20 13 10 18" fill="none" stroke="white" strokeWidth="5"/>}
    <g transform={'translate('+[106,127,164,143][p]+' 132)'}>
      <path d="M2 0V-108"/>{p>=2&&<path d="M5 -104Q75 -61 67 -15H5Z" fill="#ffdc45"/>}
      <circle cx="-29" cy="-27" r="23" fill="#edb28c"/><path d="M-55 -37q21 -43 49 0Z" fill="#ff675c"/>
      <g transform="translate(-28 -27) scale(.8)"><Eyes closed={p===1}/></g>
      <path d="M-77 -10H81L52 22H-52Z" fill="#ff685c"/><path d="M-59 2H62" stroke="white" strokeWidth="5"/>
      {p===0&&<path d="M-26 -10L-62 31" strokeWidth="8"/>}
    </g></>;
}
function Bean({p}:{p:number}){
  return <><Sky/><Sun/>
    <path d="M-5 112Q45 101 94 111T200 111T305 111V205H-5" fill="#bc7956"/>
    <path d="M15 135h9m65 25h10m109 -25h13m35 45h6M50 182h8" stroke="#925236" strokeWidth="7"/>
    {p>0&&<path d={p===1?'M153 138q21 13 0 42':'M150 109q23 34 -5 85m14 -47l-28 17m25 8l17 11m-14 -53l24 7'} fill="none" stroke="#fff1bc" strokeWidth="5"/>}
    {p>=2&&<path d={'M150 111Q144 76 150 '+(p===2?80:39)} stroke="#23714c" strokeWidth="9" fill="none"/>}
    {p<2?<path d="M120 144C118 102 207 128 175 155Q165 162 150 148Q127 165 120 144Z" fill="#ffe2a1"/>:
      <g transform={'translate(150 '+(p===2?81:69)+')'} fill="#c6df60">
        <path d="M0 0Q-48 18 -38 -17Q-24 -35 0 0Q33 -34 39 -12Q43 16 0 0Z"/>
      </g>}
    {p===3&&<g fill="#51ca76"><path d="M150 45Q149 9 202 20Q198 55 150 45Q108 67 83 21Q129 6 150 45Z"/>
      <path d="M110 32L150 45L186 28" fill="none"/></g>}
  </>;
}
function Rain({p}:{p:number}){
  return <><Sky/>{p!==2&&<Sun/>}
    {p===3&&<><path d="M-8 146L88 43L167 119L216 87L310 152Z" fill="#72ca89"/>
      <path d="M100 78Q42 117 137 108T140 150L218 150Q216 94 119 100T100 78Z" fill="#45bde8"/></>}
    <Sea/>
    {(p===1||p===2)&&<path d="M78 77C45 70 58 32 91 37C106 4 149 2 166 32C204 21 233 76 191 77Z" fill={p===1?'#fff':'#9bafd4'}/>}
    {p===0&&[105,150,195].map(x=><path key={x} transform={'translate('+x+' 115)'} d="M0 0C-22 -15 13 -25 0 -45L-10 -34M0 -45L11 -38" fill="none" stroke="#33477b"/>)}
    {p===1&&Array.from({length:11},(_,i)=><circle key={i} cx={85+i*10} cy={54+(i%2)*9} r="3" stroke="none" fill="#4185bd"/>)}
    {p===2&&Array.from({length:12},(_,i)=><path key={i} transform={'translate('+(71+i%6*28)+' '+(88+Math.floor(i/6)*26)+')'} d="M0 0Q-13 18 0 18T0 0Z" fill="#49bbfc" strokeWidth="2"/>)}
  </>;
}
function Rocket({p}:{p:number}){
  return <>{p<2?<Sky/>:<><Sky night/><circle cx="35" cy="310" r="160" fill="#51b8ee"/><path d="M6 156L66 162L87 189L33 202L-5 176" fill="#a5da71"/></>}
    {p===0&&<path d="M0 174H300V200H0" fill="#8da8c2"/>}
    <g transform={'translate(150 '+[73,46,62,104][p]+')'}>
      {p<3&&<>
        {p===1&&<path d="M-22 87L-9 135L0 122L10 143L22 87Z" fill="#ffd543" stroke="#ed6844"/>}
        <path d="M-20 50L-42 85V97L0 82L42 97V85L20 50" fill="#ff6554"/>
        <path d="M-26 20H26L22 88H-22Z" fill="#fff6de"/>
        <path d="M-24 57H24M-24 71H24" stroke="#ff6554" strokeWidth="10"/>
        {[-1,1].map(side=><path key={side} transform={'scale('+side+' 1) translate('+(p===2?55:0)+' 0)'} d="M0 -40Q34 -19 26 20H0Z" fill={p===1?'#ff6655':'#e3eff7'}/>)}
      </>}
      {p!==1&&<g transform={p===3?'rotate(-17) scale(1.7)':''}>
        {p===3&&[-1,1].map(side=><g key={side} transform={'scale('+side+' 1)'}>
          <path d="M16 0H30"/><rect x="26" y="-13" width="46" height="26" fill="#4a8fef"/>
          <path d="M41 -12V12M56 -12V12M26 0H72" stroke="#c0ebff" strokeWidth="1.5"/></g>)}
        <path d="M0 -7V-27M-11 -24Q0 -8 11 -24Z" fill="white"/>
        <rect x="-15" y="-10" width="30" height="26" rx="4" fill="#ffd04d"/>
        <circle r="6" fill="#75deff"/>
      </g>}
    </g></>;
}
const drawings:Record<string,typeof Cat>={mimi:Cat,lulu:Snail,voile:Boat,haricot:Bean,pluie:Rain,decollage:Rocket};
export function AlbumArt({book,page=0,eager=false}:{book:Book;page?:number;eager?:boolean}){
  if('start' in book)return <WorldArt world={worlds.find(w=>w.to===book.start[0])!} eager={eager}/>;
  if(book.kind==='invention')return <TaleArt book={book} page={page}/>;
  const Drawing=drawings[book.id];
  return <span className="art"><svg viewBox="0 0 300 200" width="100%" aria-hidden="true" fill="#292447"
    stroke="#292447" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <Drawing p={page}/>
  </svg></span>;
}
