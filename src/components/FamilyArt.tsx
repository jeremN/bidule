import { rhythm } from './family';
import { Animal } from './Animal';
import { Sock } from './Collections';
import { Glass } from './DiscoveryScenes';
import { Pilot } from './Pilot';

const sock='M30 14H74V80Q74 97 55 103L32 110C8 117 -3 84 19 76L30 71Z';
function Truck(){
  return <g strokeWidth="4" fill="#ffb430">
    <rect x="4" y="52" width="146" height="22" rx="6" fill="#75595b"/>
    <path d="M98 54V14H133L151 42V65H91Z"/>
    <path d="M109 22H128L141 42H109Z" fill="#a5eaff"/>
    <path d="M-5 4H94L83 52H12Z"/>
    <path d="M15 16L24 40M42 16L47 40M70 16L67 40M117 53H110"/>
    {[29,69,126].map(x=><g key={x}><circle cx={x} cy="73" r="18" fill="#434662"/>
      <circle cx={x} cy="73" r="8" fill="#fff3cd"/></g>)}
  </g>;
}

export function FamilyArt({i}:{i:number}){
  return <svg className="family-scene" viewBox="0 0 540 150" aria-hidden="true">
    <rect width="540" height="150" fill={i%2?'#ffebc1':'#c6f0ff'}/>
    <path d="M0 112Q68 92 206 115T540 95V150H0Z" fill={i%2?'#ffc985':'#a0e193'}/>
    <Pilot x={108} y={127} size={1.3} gesture={i===3?'listen':'point'} outfit={i===3?'music':i===2?'garden':undefined}/>
    {i===0&&(['chat','canard'] as const).map((kind,n)=><svg key={kind} x={187+166*n} y="9" width="152" height="132"><Animal kind={kind} cutout/></svg>)}
    {i===1&&<g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M385 104L405 57L435 89L459 48L503 106Z" fill="#b29a8d"/>
      <g transform="translate(191 21) scale(1.18)"><Truck/></g>
    </g>}
    {i===2&&<g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M373 129L396 64L407 52L399 129Z" fill="#965a40"/>
      <path d="M377 71C338 37 376 10 409 22C442 -11 502 17 476 44C522 68 477 106 451 81C435 112 383 99 377 71Z" fill="#45bc82"/>
      <path d="M221 39H313C356 37 330 11 316 21M180 64H275Q301 68 287 87M234 96H341" stroke="#346898" fill="none" strokeWidth="8"/>
    </g>}
    {i===3&&<g stroke="#282443" strokeWidth="7" strokeLinecap="round">
      {rhythm.map((sound,n)=><g key={n} transform={'translate('+(221+n*88)+' 73)'}>
        {sound==='mains'?<circle r="26" fill="#ff6459"/>:<path d="M-25 0h50" strokeWidth="13"/>}
      </g>)}
    </g>}
    {i===4&&[2,3,1,0].map((angle,j)=><svg key={j} x={265+j%2*65} y={10+Math.floor(j/2)*65} width="65" height="65"><Glass angle={angle}/></svg>)}
    {i===5&&[0,4,0,4].map((id,j)=><svg key={j} x={170+88*j} y="15" width="87" height="117"><Sock id={id}/></svg>)}
  </svg>;
}

export function DrawingSpace({i}:{i:number}){
  return <svg className="family-trace" viewBox="0 0 540 156" stroke="#595972" strokeWidth="2" fill="none" aria-hidden="true">
    {i===0&&<>
      <svg x="10" width="74" height="74"><Animal kind="chat" cutout/></svg>
      <svg x="10" y="78" width="74" height="74"><Animal kind="canard" cutout/></svg>
      <path d="M91 46H525M91 118H525" strokeDasharray="6 8"/>
    </>}
    {i===1&&<>
      <g transform="translate(15 52) scale(.52)"><Truck/></g>
      <rect x="200" y="19" width="94" height="38" rx="12"/><rect x="230" y="101" width="94" height="38" rx="12"/>
      <path d="M423 44L433 104H506L516 44Z" strokeWidth="4"/>
    </>}
    {i===2&&[137,395].map(x=><path key={x} transform={'translate('+x+' 0)'} d="M-52 144H52M-11 144L-4 93H4L11 144Z" strokeWidth="3"/>)}
    {i===3&&[0,1,2,3].map(n=><rect key={n} x={15+n*130} y="20" width="116" height="116" rx="12"/>)}
    {i===4&&[68,342].map(x=><path key={x} transform={'translate('+x+' 13)'} d="M0 0H130V130H0ZM65 0V130M0 65H130M0 0L130 130M130 0L0 130"/>)}
    {i===5&&[0,1,2,3].map(n=><path key={n} transform={'translate('+(24+n*130)+' 8) scale(1.17)'} d={sock}/>)}
  </svg>;
}
