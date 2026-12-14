import { Pilot } from './Pilot';

export const objects = [
  ['La brosse à dents','Avec quoi te brosses-tu les dents ?','La brosse à dents nettoie tes dents.'],
  ['La cuillère','Avec quoi manges-tu ta soupe ?','La cuillère transporte la soupe jusqu’à ta bouche.'],
  ['Le parapluie','Que peux-tu ouvrir au-dessus de ta tête quand il pleut ?','Le parapluie te protège de la pluie.'],
  ['Le peigne','Avec quoi démêles-tu tes cheveux ?','Les dents du peigne séparent les cheveux.'],
  ['Le crayon','Avec quoi dessines-tu sur le papier ?','La pointe du crayon laisse une trace.'],
  ['La clé','Que glisses-tu dans la serrure ?','La clé tourne pour ouvrir la porte.']
] as const;

export const moments = [
  ['Le matin','Le soleil se lève. Trouve le matin !','Le matin, le piaf prend son petit déjeuner.'],
  ['Midi','Le soleil est haut dans le ciel. Montre midi !','À midi, le piaf pique-nique dans le parc.'],
  ['Le soir','La nuit tombe. Trouve le soir !','Le soir, le piaf se glisse sous la couette.']
] as const;

export function ObjectCard({index}:{index:number}) {
  const drawings=[
    <g transform="rotate(32 85 75)">
      <rect x="76" y="12" width="17" height="120" rx="8" fill="#68e4d7"/>
      <rect x="72" y="63" width="25" height="77" rx="12" fill="#36bdef"/>
      {[14,24,34,44].map(y=><rect key={y} x="55" y={y} width="22" height="10" rx="3" fill="white" strokeWidth="3"/>)}
      <path d="M83 79V102" stroke="white"/>
    </g>,
    <g transform="rotate(35 85 75)">
      <path d="M79 55L74 124Q85 146 96 124L91 55Z" fill="#ff826b"/>
      <ellipse cx="85" cy="40" rx="24" ry="33" fill="#b9ddf8"/>
      <path d="M70 42Q70 24 83 19" stroke="white" strokeWidth="7" fill="none"/>
    </g>,
    <g>
      <path d="M85 13V117C85 143 54 143 54 117" strokeWidth="8" fill="none"/>
      <path d="M18 77C18 1 152 1 152 77Q137 55 116 77Q85 54 54 77Q36 55 18 77Z" fill="#ff685c"/>
      <path d="M54 77Q54 28 85 20Q116 26 116 77Q85 54 54 77Z" fill="#ffdb4a"/>
    </g>,
    <g transform="rotate(-27 85 75)">
      {Array.from({length:10},(_,i)=><rect key={i} x={28+12*i} y="61" width="8" height="44" rx="4" fill="#bf90ff" strokeWidth="3"/>)}
      <rect x="24" y="44" width="124" height="24" rx="10" fill="#bf90ff"/>
      <path d="M38 53H83" stroke="white"/>
    </g>,
    <g transform="rotate(43 85 75)">
      <path d="M68 40H102V105L85 139L68 105Z" fill="#ffd048"/>
      <path d="M68 106H102L85 139Z" fill="#ffdbb0"/>
      <path d="M79 126H91L85 139Z" fill="#282443"/>
      <path d="M68 40V24Q68 12 80 12H90Q102 12 102 24V40Z" fill="#ff8073"/>
      <path d="M79 41V104M92 41V104" strokeWidth="3"/>
    </g>,
    <g transform="rotate(39 85 75)" fill="#ffca37">
      <path d="M76 58H94V96H112V112H101V120H112V134H76Z"/>
      <circle cx="85" cy="42" r="32"/><circle cx="85" cy="38" r="12" fill="#fff3cd"/>
    </g>
  ];
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    <rect width="170" height="150" fill="#fff3cd"/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">{drawings[index]}</g>
  </svg>;
}

export function Moment({index}:{index:number}) {
  const night=index===2;
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    <rect width="170" height="150" fill={['#ffd499','#9ce4ff','#444688'][index]}/>
    {night ? <>
      <path d="M138 12A25 25 0 1 0 157 47Q122 49 138 12" fill="#fff5be"/>
      <path d="M19 11V27M11 19H27M68 24V36M62 30H74M96 7V19M90 13H102" stroke="#fff5be" strokeWidth="4"/>
    </> : <circle cx="122" cy={index===0?83:30} r="25" fill="#ffe43e" stroke="#fff8d6" strokeWidth="6"/>}
    <path d="M0 81Q42 55 83 80T170 67V150H0Z" fill={night?'#7360a0':'#74cb82'}/>
    <Pilot x={54} y={night?121:111} size={1.04} angle={night?-17:0}/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round">
      {night ? <>
        <rect x="9" y="101" width="152" height="56" rx="14" fill="#fff5db"/>
        <path d="M46 111Q124 74 168 106V154H46Z" fill="#69bcff"/>
        <path d="M116 110L120 119L131 120L123 127L126 137L116 132L106 137L108 127L101 120L112 119Z" fill="#ffdb42"/>
      </> : index===0 ? <>
        <rect x="-5" y="106" width="180" height="52" fill="#eca067"/>
        <path d="M129 91Q151 84 150 100Q148 111 129 108" fill="none"/>
        <rect x="95" y="84" width="37" height="34" rx="8" fill="#ff6d61"/>
        <path d="M33 126C14 94 87 94 73 126Z" fill="#ffcd69"/>
      </> : <>
        <path d="M23 104H144L170 146H0Z" fill="#fff5db"/>
        <path d="M28 117H149M14 132H160M59 106L52 144M112 106L118 144" stroke="#ff8776" strokeWidth="6"/>
        <path d="M80 119L115 86L146 119V130H80Z" fill="#ffcb67"/>
        <path d="M80 119H146" stroke="#37764b" strokeWidth="6"/>
      </>}
    </g>
  </svg>;
}
