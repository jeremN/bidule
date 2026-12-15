export function BeatArt({foot}:{foot:boolean}){
  return <svg viewBox="0 0 120 112" aria-hidden="true">
    <g stroke="#282443" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      {foot?<g transform="rotate(-8 60 60)">
        <path d="M25 10H67L65 56L25 61Z" fill="#6fc5ff"/>
        <path d="M22 39H69V56H22Z" fill="#4a8fef"/>
        <path d="M17 53Q38 66 63 48L85 64Q112 65 110 89H12Z" fill="#ff6658"/>
        <path d="M12 82H110V95H12Z" fill="#fffdf3"/>
        <path d="M67 55L59 64M78 61L71 70" stroke="white" strokeWidth="7"/>
        <path d="M84 23L89 11M94 33L107 27M52 105H98" fill="none"/>
      </g>:<>
        {[0,1].map(i=><g key={i} transform={i?'translate(109 8) scale(-1 1)':'translate(6 0)'}>
          <path d="M17 91L20 75Q7 60 8 44Q13 37 22 51L35 21Q42 13 45 26Q52 21 54 32Q63 30 60 43Q68 45 61 59L51 78L45 96Z" fill={i?'#ffbf83':'#e49260'}/>
          <path d="M45 26L37 45M54 32L45 50M60 43L53 55" strokeWidth="3" fill="none"/>
          <path d="M12 83L48 92L44 106L7 98Z" fill={i?'#6fc5ff':'#fe6756'}/>
        </g>)}
        <path d="M59 13V4M30 19L23 10M87 19L95 10" fill="none"/>
      </>}
    </g>
  </svg>;
}
