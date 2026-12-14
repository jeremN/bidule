export const emotions = [
  ['La joie','Le piaf dit « Je suis content ! »','Il sourit. Et toi, comment montres-tu ta joie ?'],
  ['La tristesse','Le piaf dit « Je suis triste. »','Il a une larme sur la joue. Que pourrais-tu lui dire ?'],
  ['La colère','Le piaf dit « Je suis en colère ! »','Il fronce les sourcils. On souffle doucement avec lui ?'],
  ['La peur','Le piaf dit « J’ai peur ! »','Ses yeux sont tout ronds. À qui peut-il demander de l’aide ?']
] as const;
export const senses = [
  ['Les yeux','Avec quoi vois-tu les couleurs ?','Avec mes yeux, je vois. Cherche du bleu autour de toi.'],
  ['Les oreilles','Avec quoi entends-tu le tambour ?','Avec mes oreilles, j’écoute. Quel bruit entends-tu ?'],
  ['Le nez','Avec quoi sens-tu le parfum des fleurs ?','Avec mon nez, je sens les odeurs.'],
  ['La langue','Avec quoi reconnais-tu le goût sucré ?','Avec ma langue, je goûte.'],
  ['La main','Avec quoi peux-tu caresser un chat ?','Avec ma main, je touche. Ma peau sent la douceur.']
] as const;
export const babies=['le chaton','le chiot','le veau','le porcelet','l’agneau','le caneton'];

// The bird states its own feeling. A facial expression alone can have several meanings.
export function Face({mood}:{mood:number}) {
  const happy=mood===0, sad=mood===1, angry=mood===2;
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    <rect width="170" height="150" fill="#aaebff"/>
    <path d="M0 130Q60 90 170 122V150H0" fill="#87d6ae"/>
    <g stroke="#282443" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M38 157Q38 107 85 107Q132 107 132 157" fill="#ffbe30"/>
      <path d="M37 139L12 122L48 119M36 116Q81 128 134 116L131 134Q85 147 35 133Z" fill="#ff5849"/>
      <path d="M65 28Q50 2 81 17Q92 0 97 20Q124 10 108 30C164 48 148 126 86 126C19 126 6 46 65 28Z" fill="#ffda38"/>
      {[-1,1].map(s=><g key={s} transform={`translate(85 0) scale(${s} 1)`}>
        <ellipse cx="22" cy="68" rx="18" ry={mood===3?23:18} fill="white"/>
        {happy?<path d="M15 71Q23 57 30 71" fill="none"/>:<>
          <ellipse cx="20" cy={sad?73:68} rx={angry?6:8} ry="10" fill="#282443"/>
          <circle cx="18" cy={sad?69:64} r="3" stroke="none" fill="white"/>
        </>}
        <path d={angry?'M6 57L37 39':sad?'M9 39Q19 50 34 47':happy?'M10 44Q21 34 34 42':'M9 39Q20 27 35 39'} fill="none" strokeWidth="6"/>
        <ellipse cx="39" cy="90" rx="10" ry="5" stroke="none" fill="#ff9659"/>
      </g>)}
      <path d={happy?'M59 93Q85 79 111 93Q86 132 59 93Z':sad?'M63 104Q84 71 107 104Q85 97 63 104Z':angry?'M62 94L85 86L108 94L86 103Z':'M72 99C72 81 98 81 98 99C98 119 72 119 72 99Z'} fill="#ff8531"/>
      {sad && <path d="M54 81Q38 102 54 105Q70 102 54 81Z" fill="#65c7ff" strokeWidth="3"/>}
    </g>
  </svg>;
}

export function Sense({index}:{index:number}) {
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    <rect width="170" height="150" fill="#fff3cd"/>
    <g stroke="#282443" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="#ffb687">
      {index===0 && <>{[-1,1].map(s=><g key={s} transform={`translate(${85+s*34} 76)`}>
        <ellipse rx="32" ry="43" fill="white"/><circle r="21" fill="#64c8ee"/><circle r="11" fill="#282443"/><circle cx="-5" cy="-6" r="5" fill="white" stroke="none"/>
      </g>)}</>}
      {index===1 && <><path d="M52 93C13 4 136 -4 124 64Q121 80 105 93C94 108 97 137 69 130Q53 126 52 93Z"/>
        <path d="M60 60C55 23 119 30 100 65L86 77Q93 100 72 104M65 73Q83 68 86 77" fill="none"/></>}
      {index===2 && <><path d="M70 34Q64 73 42 79Q18 113 69 111Q85 126 101 111Q148 114 130 82Q107 70 103 34" />
        <path d="M52 104Q57 98 65 106M104 106Q112 98 118 104" fill="none"/></>}
      {index===3 && <><path d="M25 51Q84 65 145 51Q130 109 85 109Q40 108 25 51Z" fill="#863450"/>
        <path d="M47 98Q55 73 85 83Q115 73 123 98C130 150 40 150 47 98Z" fill="#ff7688"/>
        <path d="M85 84V106" fill="none"/></>}
      {index===4 && <path d="M58 127L26 86Q15 65 35 69L54 84L45 40C42 23 60 22 63 38L70 63L69 25C69 7 87 7 88 25L91 61L98 31C102 14 120 18 116 35L110 70L123 50C131 37 146 48 139 62L125 106Q119 143 58 127Z"/>}
    </g>
  </svg>;
}
