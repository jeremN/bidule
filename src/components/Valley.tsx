import {Pilot} from './Pilot';
import {records} from './cm2Inquiry';

export function Valley({year}:{year:number}){
  return <svg viewBox="0 0 320 164" role="img" aria-label={records[year]}>
    <rect width="320" height="164" fill="#abe4ff"/>
    <circle cx="271" cy="31" r="22" fill="#ffdb54"/>
    <g stroke="#292543" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M-5 104Q52 -18 149 64Q222 1 327 84V170H-5Z" fill="#76c598"/>
      <path d="M-4 86Q58 60 136 89T325 80V170H-4Z" fill="#c6e682"/>
      <path d="M-8 80Q132 88 64 117Q17 134 137 173H216Q38 133 92 116Q172 84 -8 75" fill="#65c8ef"/>
      <path d="M115 121L321 116" stroke="#ffd293" strokeWidth="12"/>
      <path d="M26 101V63H64V101Z" fill="#fff1cd"/>
      <path d="M19 63L45 40L71 63Z" fill="#f37454"/>
      <circle cx="58" cy="96" r="16" fill="#cf8b59"/>
      <path d="M42 96H74M58 80V112M47 85L69 107M47 107L69 85"/>
      {Array.from({length:[1,3,7][year]},(_,i)=><g key={i} transform={'translate('+(286-i%4*29)+' '+(i<4?85:55)+')'}>
        <rect width="23" height="23" fill="#fff5c8"/><path d="M-3 1L11 -11L26 1Z" fill="#ff6a53"/>
        <path d="M8 22V10H15V22" fill="#ba7756"/>
      </g>)}
      {year>0&&<><path d="M123 92L125 25H139L141 92" fill="#e47750"/>
        <path d="M131 20Q124 6 101 14T62 3" fill="none" stroke="#faf8ef" strokeWidth="11" strokeLinecap="round"/>
        <path d="M108 108V73L133 58V73L158 58V73L183 58V108Z" fill="#ef9868"/>
        {[116,140,164].map(x=><rect key={x} x={x} y="81" width="12" height="17" fill="#cbebff"/>)}</>}
      {year===2&&<>
        <path d="M0 151H320M0 158H320"/><path d="M0 155H320" strokeWidth="11" strokeDasharray="4 10"/>
        <rect x="245" y="118" width="56" height="32" fill="#fff2cd"/>
        <path d="M237 119L248 108H298L309 119Z" fill="#545377"/>
        <text x="273" y="138" textAnchor="middle" stroke="none" fontWeight="bold" fontSize="13">GARE</text>
        <path d="M102 142V127H145V113H166V142Z" fill="#374c6a"/>
        <path d="M111 128V114H121V128M64 143V126H98V143Z" fill="#ea6353"/>
        {[73,90,116,137,157].map(x=><circle key={x} cx={x} cy="144" r="7" fill="#ffcf52"/>)}
      </>}
    </g>
  </svg>;
}

export function InquiryArt({topic}:{topic:number}){
  return <svg viewBox="0 0 320 205" aria-hidden="true">
    <rect width="320" height="205" fill={['#c6e682','#ffde75','#9ee3fc','#b1e6be'][topic]}/>
    {topic===0?<Valley year={2}/>:<g stroke="#292543" strokeWidth="5" strokeLinejoin="round">
      {topic===1?<><rect x="95" y="51" width="202" height="97" rx="22" fill="#ff745a"/>
        {[112,158,204,250].map(x=><rect key={x} x={x} y="64" width="34" height="41" rx="7" fill="#dcfaff"/>)}
        <path d="M96 119H296" stroke="#fff1d2" strokeWidth="9"/></>:
      topic===2?<><path d="M123 42H275L254 178H144Z" fill="#ecfbff"/>
        <path d="M131 95Q176 74 203 94T267 95L254 178H144Z" fill="#39b8ea"/>
        {[153,210].map((x,i)=><g key={x} transform={'translate('+x+' 57) rotate('+(i?18:-17)+')'}>
          <rect width="46" height="46" rx="9" fill="#b9edff"/><path d="M10 26V11H25" stroke="white" fill="none"/></g>)}</>:
      <><path d="M93 147L109 103L154 94L179 56H231L257 103L294 111V147Z" fill="#fd654b"/>
        <path d="M168 94L186 67H223L241 94Z" fill="#b4ebff"/><path d="M206 67V94M86 78H128M100 58H149" strokeLinecap="round"/></>}
      {topic!==2&&[144,252].map(x=><g key={x}><circle cx={x} cy="148" r="24" fill="#494461"/><circle cx={x} cy="148" r="11" fill="white"/></g>)}
    </g>}
    <Pilot x={57} y={185} size={1.04} gesture="point"/>
  </svg>;
}
