import {pen,type Word,type Letter} from './upperWords';
import {Pilot} from './Pilot';

const art={
  vélo:<>
    {[50,160].map(x=><g key={x}><circle cx={x} cy="91" r="32" fill="#fffdf5" strokeWidth="8"/><path d={'M'+x+' 61v60m-30-30h60'} stroke="#94a7bb"/></g>)}
    <path d="M66 31L93 91H50L76 49H137L93 91M161 92L129 22H150" strokeWidth="9" fill="none"/>
    <path d="M66 31L93 91H50L76 49H137L93 91M161 92L129 22H150" strokeWidth="5" stroke="#ff7058" fill="none"/>
    <path d="M55 30h25" strokeWidth="9"/><circle cx="93" cy="91" r="10" fill="#ffdb33"/>
  </>,
  tuba:<>
    <path d="M136 68V94C136 132 75 132 75 97V45Q75 29 60 29H41" fill="none" strokeWidth="21"/>
    <path d="M136 68V94C136 132 75 132 75 97V45Q75 29 60 29H41" stroke="#ffca31" strokeWidth="13" fill="none"/>
    <path d="M98 22Q124 39 127 85H145Q145 43 181 22Z" fill="#ffca31"/>
    <ellipse cx="139" cy="22" rx="41" ry="10" fill="#db8438"/>
    {[83,99,115].map(x=><g key={x}><path d={'M'+x+' 52v40'} strokeWidth="8"/><path d={'M'+x+' 58v32'} stroke="#ffe46b"/><path d={'M'+(x-5)+' 48h10'}/></g>)}
    <path d="M41 19V39" strokeWidth="8"/>
  </>,
  képi:<g transform="rotate(-8 105 70)">
    <path d="M44 40H168L157 96H52Z" fill="#f95345"/><ellipse cx="106" cy="40" rx="62" ry="17" fill="#ff8773"/>
    <path d="M51 79Q110 67 161 77L157 96H52Z" fill="#465cae"/>
    <path d="M66 96H157Q201 121 131 118Q91 115 66 96Z" fill="#393c61"/>
    <circle cx="120" cy="78" r="12" fill="#ffdb33"/>
  </g>,
  lama:<>
    <path d="M35 126Q21 60 89 78L115 81L115 48H153L147 126Z" fill="#ffebbf"/>
    <path d="M118 36Q101 4 113 9Q128 12 131 33M140 31Q149 2 157 10Q164 17 152 39" fill="#ffebbf"/>
    <rect x="106" y="29" width="56" height="48" rx="21" fill="#fff4d4"/>
    <path d="M119 47v3M147 47v3M128 56h9l-5 5Z"/><path d="M55 79L54 109H96V80Z" fill="#f36953"/><path d="M61 91L75 102L89 91" stroke="#ffdf30" fill="none"/>
  </>,
  tipi:<>
    <path d="M92 10L160 123H48L119 10" fill="#ffca5c"/><path d="M83 56L97 67L111 54L125 65" fill="none" stroke="#e74a35" strokeWidth="9"/>
    <path d="M85 123L104 83L123 123Z" fill="#914637"/>
  </>,
  moto:<>
    {[48,164].map(x=><g key={x}><circle cx={x} cy="96" r="30" fill="#555878"/><circle cx={x} cy="96" r="16" fill="#fffceb"/></g>)}
    <path d="M48 96H110L149 49H130L165 96M133 51L122 24H107" fill="none" strokeWidth="9"/>
    <path d="M20 49L72 50L99 37Q120 28 139 55L106 82H70Z" fill="#ff5f42"/><path d="M38 43H86" strokeWidth="12"/>
    <circle cx="149" cy="43" r="13" fill="#ffdd45"/><rect x="74" y="76" width="35" height="25" rx="6" fill="#9db0c7"/>
  </>,
  domino:<g transform="rotate(-20 105 70)">
    <rect x="32" y="35" width="146" height="74" rx="10" fill="#fff"/><path d="M105 37v71"/>
    {[[51,53],[88,90],[125,53],[160,90],[160,53],[125,90]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="6" fill="#282443"/>)}
  </g>,
  kimono:<>
    <path d="M81 17L33 38L41 95L70 86L65 125H145L140 86L169 95L177 38L129 17Z" fill="#ff8574"/>
    <path d="M81 17L104 52L129 17H115L104 33L94 17Z" fill="#fff"/><path d="M129 17L86 81" strokeWidth="9"/>
    <rect x="68" y="72" width="74" height="20" fill="#ffcf32"/>
    {[54,156].map(x=><circle key={x} cx={x} cy="61" r="9" fill="#fff3cd"/>)}
  </>,
  canapé:<>
    <rect x="35" y="27" width="140" height="71" rx="19" fill="#67d5bc"/><path d="M105 29V93M39 106v14M171 106v14" strokeWidth="7"/>
    <rect x="35" y="77" width="140" height="33" rx="12" fill="#a2eddc"/>
    {[18,157].map(x=><rect key={x} x={x} y="61" width="35" height="51" rx="14" fill="#35b69e"/>)}
    <rect x="63" y="45" width="34" height="34" rx="6" fill="#ffcb32" transform="rotate(-9 80 62)"/>
  </>
};

export function WordArt({word}:{word:Word}){
  return <svg viewBox="0 0 210 140" aria-hidden="true" fill="#282443" stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
    <rect width="210" height="140" fill="#b9eaff" stroke="none"/>
    <path d="M0 104Q50 84 210 109V140H0Z" fill="#8de0ae" stroke="none"/>
    <ellipse cx="105" cy="124" rx="76" ry="7" stroke="none" opacity=".14"/>
    {art[word]}
  </svg>;
}

export function Hand({letter}:{letter:Letter}){
  return <svg viewBox="0 0 96 88" aria-hidden="true">
    <path d="M4 36H92M4 69H92" stroke="#83afdb" strokeWidth="2"/>
    <path className="gs-pen" pathLength="1" d={pen[letter]} stroke="#282443" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>;
}

export function TrainArt(){
  return <svg viewBox="0 0 210 140" aria-hidden="true" stroke="#282443" strokeWidth="4" strokeLinejoin="round">
    <rect width="210" height="140" fill="#a3e6ff" stroke="none"/>
    <Pilot x={57} y={71} size={.91}/>
    <path d="M0 116H210M69 94H140"/>
    {['VÉ','LO'].map((tile,i)=><g key={tile} transform={'translate('+(i*96+13)+' 66)'}>
      <rect width="86" height="39" rx="6" fill={i?'#ffcd3e':'#ff7961'}/>
      <text x="43" y="30" fill="#282443" stroke="none" textAnchor="middle" fontWeight="bold" fontSize="27">{tile}</text>
      {[19,66].map(x=><circle key={x} cx={x} cy="42" r="9" fill="white"/>)}
    </g>)}
  </svg>;
}
