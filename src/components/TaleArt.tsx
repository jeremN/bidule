import { Pilot } from './Pilot';
import type { Tale } from './tales';

function Landscape({place}:{place:number}){
  return <>
    <rect width="300" height="200" fill={['#9be5ff','#ffe2a1','#9ccaff'][place]} stroke="none"/>
    <circle cx="191" cy="39" r="24" fill="#ffdb4d"/>
    <path d="M8 46q-2 -19 20 -15c5 -29 44 -26 46 -2q22 -3 22 17ZM228 60q-2 -18 13 -15q15 -34 40 0q20 -2 17 15Z" stroke="none" fill="#fffdf3"/>
    {place===0?<><path d="M0 115Q32 37 92 97Q126 43 171 87Q242 25 300 92V200H0" fill="#68c594" stroke="none"/>
      {[16,276].map(x=><g key={x} transform={'translate('+x+' 0)'}>
        <path d="M-21 139L-11 38H11L21 139" fill="#b87953"/>
        <path d="M-65 25Q-68 -5 -33 -7Q0 -41 26 -6Q63 -2 56 26Q93 78 34 71Q7 95 -24 69Q-88 72 -65 25Z" fill="#50b36b"/>
        <path d="M-33 33l8 6l5 -7M9 49l8 6l5 -7" fill="none" stroke="#28644c"/>
      </g>)}</>:place===1?<><path d="M0 85H300V200H0" fill="#4abde8"/>
      <path d="M15 99q19 7 28 0m55 13q20 7 33 0m100 -12q17 7 36 0" fill="none" stroke="white"/>
      <path d="M85 22q9 -7 16 3q8 -11 16 -6m12 18q10 -7 15 3q7 -9 15 -6" fill="none"/></>:
    <><path d="M-9 135L63 21L135 96L237 7L330 148Z" fill="#728bc5"/>
      <path d="M33 69L63 21L102 62L77 54L62 71L54 57ZM187 51L237 7L271 59L238 44L224 58L216 43Z" fill="white"/>
      {[16,112,175,288].map((x,i)=><path key={x} transform={'translate('+x+' '+(15+21*i)+')'} d="M-6 0H6M0 -6V6" stroke="white"/>)}</>}
    <path d="M-4 129Q67 109 160 126T306 119V205H-4Z" fill={['#aee164','#ffd184','#fffaff'][place]}/>
    <path d="M15 178h15m60 9h20m55 -11h9m84 10h13" stroke={['#75ad39','#d49454','#bfdcf6'][place]} strokeWidth="5"/>
  </>;
}

function Friend({hero,closed=false}:{hero:number;closed?:boolean}){
  if(hero===0)return <Pilot x={5} y={0} size={1.12} asleep={closed} gesture={closed?'listen':'point'}/>;
  const fox=hero===2;
  return <g fill={fox?'#ff8b48':'#f1c196'}>
    {fox?<><path d="M-9 -5Q-54 1 -55 -48Q-17 -41 -9 -5Z"/><path d="M-55 -48Q-38 -45 -31 -37L-45 -34L-47 -23Q-56 -32 -55 -48Z" fill="#fff9e2"/></>:
      <circle cx="-24" cy="-19" r="12" fill="#fff9e2"/>}
    <ellipse cy="-23" rx="22" ry="23"/><ellipse cx="6" cy="-18" rx="13" ry="15" fill="#fff9e2"/>
    <ellipse cx="-11" cy="-4" rx="12" ry="6"/><ellipse cx="16" cy="-4" rx="12" ry="6"/>
    {fox?<path d="M-26 -51L-28 -88L-2 -69L23 -87L28 -49Z"/>:
      [-12,13].map(x=><g key={x} transform={'translate('+x+' -78) rotate('+x+')'}>
        <ellipse rx="11" ry="27"/><ellipse rx="4" ry="19" fill="#fa857b" stroke="none"/>
      </g>)}
    <path d="M-21 -40L30 -41L19 -27H-15L-35 -22Z" fill="#49d6e5"/>
    <ellipse cy="-55" rx="32" ry="24"/>
    <ellipse cx="8" cy="-46" rx="18" ry="11" fill="#fff9e2" stroke="none"/>
    <path d={closed?'M-10 -58q4 5 8 0m18 0q4 5 8 0':'M-6 -62v7m25 -7v7'} fill="none" strokeWidth="4"/>
    <path d="M4 -49h8l-4 4Z"/>
    <path d="M7 -43q6 7 10 -1" fill="none" strokeWidth="2"/>
  </g>;
}

function Surprise({object}:{object:number}){
  if(object===0)return <g><path d="M-34 -33C-34 -91 34 -91 34 -33C34 10 -34 10 -34 -33Z" fill="#fff3cd"/>
    <path d="M-28 -37L-10 -29L6 -43L21 -33L33 -40" fill="none"/>
    <g fill="#4fbe99" stroke="none"><circle cx="-9" cy="-54" r="9"/><circle cx="17" cy="-19" r="7"/><circle cx="-18" cy="-18" r="5"/></g></g>;
  if(object===1)return <g fill="#f96b62"><rect x="-33" y="-50" width="66" height="50" rx="6"/>
    <rect x="-38" y="-58" width="76" height="18" rx="4"/>
    <path d="M-7 0V-57C-53 -70 -15 -92 0 -60C14 -92 52 -70 7 -57V0Z" fill="#ffde4f"/></g>;
  return <g fill="#ff977f"><path d="M-19 0Q-69 -52 -35 -52Q-33 -74 -15 -61Q0 -85 15 -61Q35 -73 35 -52Q69 -48 19 0Z"/>
    <path d="M-35 -52L-11 -9M-14 -59L-4 -9M14 -59L4 -9M35 -52L11 -9" fill="none"/>
    <path d="M-25 0Q0 -21 25 0Z" fill="#ffe479"/></g>;
}

function Guest({object,closed}:{object:number;closed:boolean}){
  return <g fill={['#60d79c','#84cfff','#ff6955'][object]}>
    {object===0?<><path d="M1 -8Q47 4 46 -39L35 -31L25 -45L16 -29Z"/>
      <ellipse cy="-21" rx="21" ry="22"/>
      <ellipse cx="-5" cy="-16" rx="11" ry="14" fill="#ffe18b"/>
      <ellipse cx="-16" cy="-3" rx="11" ry="6"/><ellipse cx="11" cy="-3" rx="11" ry="6"/><path d="M-27 -57L-32 -78L-11 -64L8 -80L14 -55" fill="#ffdb46"/>
      <rect x="-36" y="-64" rx="19" width="58" height="40"/></>:object===1?<><path d="M0 -53V-81M-11 -26L-38 -12M10 -23L36 -41" strokeWidth="7"/>
      <path d="M-10 -5V1M10 -5V1" strokeWidth="9"/><circle cy="-81" r="6" fill="#ff7253"/><rect x="-18" y="-34" width="36" height="32" rx="6"/>
      <rect x="-34" y="-65" width="64" height="39" rx="11"/><circle cy="-15" r="6" fill="#ffda38"/></>:
      <g>{[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
        <path d="M11 -16L27 -14L33 -5M5 -12L16 -7L19 0M21 -22L39 -36" fill="none" strokeWidth="6"/>
        <path d="M43 -30Q18 -34 29 -56L40 -43L48 -56Q64 -41 43 -30Z"/></g>)}
        <ellipse cy="-26" rx="31" ry="21"/></g>}
    <g transform={object===2?'translate(0 -32)':'translate(-6 -49)'}>
      <path d={closed?'M-14 0q4 5 8 0m12 0q4 5 8 0':'M-10 -3v6m20 -6v6'} fill="none" strokeWidth="4"/>
      <path d="M-5 9q5 5 10 0" fill="none"/>
    </g>
  </g>;
}
function Finale({end}:{end:number}){
  if(end===1)return <>{[[0,-19,20],[30,11,12],[-29,30,15],[9,52,10]].map(([x,y,r])=>
    <g key={x} transform={'translate('+x+' '+y+')'}><circle r={r} fill="#b3edff" fillOpacity=".85"/>
      <path d="M-6 0Q-6 -6 0 -6" stroke="white" fill="none"/></g>)}</>;
  return end===0?<g fill="#ff5c72"><path d="M-22 8V-25L19 -34V0M-22 -13L19 -22V-34L-22 -25Z"/>
    <ellipse cx="-31" cy="9" rx="10" ry="7"/><ellipse cx="10" rx="10" ry="7"/></g>:
    <path d="M-26 8H-9L-26 26H-9M5 -25H32L5 2H32" fill="none" strokeWidth="6"/>;
}

const ink={stroke:'#292447',fill:'#292447',strokeWidth:3,strokeLinejoin:'round',strokeLinecap:'round'} as const;
export function Icon({step,i}:{step:number;i:number}){
  return <svg viewBox={step===1?'0 0 300 200':'-64 -112 128 128'} aria-hidden="true" {...ink}>
    {step===0?<Friend hero={i}/>:step===1?<Landscape place={i}/>:step===2?<Surprise object={i}/>:<g transform="translate(0 -56)"><Finale end={i}/></g>}
  </svg>;
}
export function TaleArt({book,page}:{book:Tale;page:number}){
  const final=page===3,sleep=final&&book.end===2,dance=final&&book.end===0;
  return <span className="art"><svg viewBox="0 0 300 200" width="100%" aria-hidden="true" {...ink}>
    <Landscape place={book.place}/>
    <ellipse cx="150" cy="157" rx="108" ry="12" fill="#392f6b" opacity=".14" stroke="none"/>
    <g transform={page===0?'translate(150 162) scale(1.35)':sleep?'translate(111 158) rotate(12)':dance?'translate(76 142) rotate(-13)':'translate(79 155)'}>
      <Friend hero={book.hero} closed={sleep}/>
    </g>
    {page===1&&<g transform="translate(212 155) rotate(6)"><Surprise object={book.object}/>
      <path d="M-43 -72l-10 -12M0 -89v-13M41 -68l13 -13" fill="none" strokeWidth="5"/></g>}
    {page>=2&&<g transform={sleep?'translate(188 158) rotate(-10)':dance?'translate(223 144) rotate(13)':'translate(217 154)'}>
      <Guest object={book.object} closed={sleep}/>
    </g>}
    {final&&<g transform="translate(150 48)"><Finale end={book.end}/></g>}
  </svg></span>;
}

export function Portrait({id}:{id:number}){
  return <svg className="portrait" viewBox="-61 -108 122 122" aria-hidden="true" {...ink}>
    {id<3?<Friend hero={id}/>:<Guest object={id-3} closed={false}/>}
  </svg>;
}
