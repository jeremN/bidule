import { Pilot } from './Pilot';
import { describe,type Stock } from './cpMaths';

function Apple({x,y}:{x:number;y:number}){
  return <g transform={`translate(${x} ${y})`} stroke="#32233e" strokeWidth="1.6" strokeLinejoin="round">
    <path d="M0-5Q-1-12 7-11Q6-5 0-5Z" fill="#6ac85f"/>
    <path d="M0-5C15-11 9 11 0 8C-9 11-15-11 0-5Z" fill="#ff5246"/>
    <path d="M-5-1L-4-2" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
  </g>;
}

function Crate({x,y}:{x:number;y:number}){
  return <g transform={`translate(${x} ${y})`}>
    <rect x="1" y="3" width="116" height="56" rx="8" fill="#9d633f"/>
    <rect width="116" height="55" rx="7" stroke="#382840" strokeWidth="3" fill="#ffce76"/>
    <path d="M4 28H112" stroke="#d88642" strokeWidth="2"/>
    {Array.from({length:10},(_,i)=><Apple key={i} x={14+22*(i%5)} y={16+24*Math.floor(i/5)}/>)}
  </g>;
}

export function StockPicture({stock,capacity}:{stock:Stock;capacity:number}){
  const rows=Math.max(2,Math.ceil(Math.max(stock.tens,capacity)/2));
  return <svg viewBox={`0 0 384 ${rows*64+8}`} role="img" aria-label={describe(stock)} className="apple-stock">
    <rect width="254" height="100%" rx="12" fill="#b9ebd0"/>
    <rect x="260" width="124" height="100%" rx="12" fill="#c6ebff"/>
    {Array.from({length:rows*2},(_,i)=><g key={i}>
      {i<stock.tens?<Crate x={7+124*(i%2)} y={5+64*Math.floor(i/2)}/>:
        <rect x={7+124*(i%2)} y={5+64*Math.floor(i/2)} width="116" height="55" rx="7"
          stroke="#62ad98" strokeWidth="2" strokeDasharray="6 5" fill="none"/>}
    </g>)}
    {Array.from({length:stock.ones},(_,i)=><Apple key={i} x={278+22*(i%5)} y={24+25*Math.floor(i/5)+(i>=10?10:0)}/>)}
  </svg>;
}

export function OrchardArt({track}:{track:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#9be4ff','#ffdb95','#d0ccff','#a2ede7'][track]}/>
    <circle cx="266" cy="38" r="24" fill="#ffed89"/>
    <path d="M0 114Q84 47 176 115Q251 69 320 115V205H0" fill="#89d570"/>
    <g stroke="#292541" strokeWidth="3" strokeLinejoin="round">
      <path d="M17 154L37 74H54L61 155Z" fill="#ac6539"/>
      <path d="M-9 88C-24 47 4 16 24 20C46-9 94 27 89 51Q118 87 69 105Q29 118-9 88Z" fill="#45b773"/>
    </g>
    <Apple x={22} y={55}/><Apple x={66} y={76}/><Apple x={55} y={35}/><Apple x={30} y={90}/>
    <Pilot x={108} y={164} size={1.31} gesture={track===3?'cheer':'point'} outfit="garden"/>
    {track===0?<g transform="translate(166 90) scale(1.15)"><Crate x={0} y={0}/></g>:
      track===1?<><Crate x={174} y={55}/><Crate x={170} y={122}/><Apple x={300} y={170}/></>:
      track===2?<g fill="#fffdf3" stroke="#292541" strokeWidth="3">
        <rect x="169" y="62" width="130" height="85" rx="13" fill="#37605b"/>
        <path d="M189 105H225M207 87V123M245 105H281" stroke="#fffdf3" strokeWidth="9" strokeLinecap="round"/>
      </g>:<g stroke="#302442" strokeWidth="4">
        <path d="M183 131C186 38 273 35 277 131" stroke="#7d462e" strokeWidth="10" fill="none"/>
        {[0,1,2,3].map(i=><Apple key={i} x={199+i*21} y={122-i%2*10}/>)}
        <path d="M169 125H294L277 174H186Z" fill="#e99a46"/><path d="M182 144H283M208 126L216 173M255 126L248 173" stroke="#994e2e"/>
      </g>}
    <Apple x={32} y={180}/><Apple x={145} y={185}/>
  </svg>;
}
