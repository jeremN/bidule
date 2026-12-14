import { Pilot } from './Pilot';

export const episodes = [
  ['Le piaf construit une tour.', 'Il pose un cube rouge.', 'Il ajoute un cube bleu.', 'Il termine avec un cube jaune.'],
  ['Le piaf reçoit un cadeau.', 'Le paquet est fermé.', 'Le piaf soulève le couvercle.', 'Un ballon sort du paquet !'],
  ['Le piaf surveille le nid.', 'Un œuf repose dans le nid.', 'La coquille se fend.', 'Un petit poussin sort de l’œuf !']
];

function Tower({stage}:{stage:number}) {
  return ['#ff6458','#56c4ff','#ffdb36'].slice(0,stage+1).map((fill,i)=>
    <g key={fill} transform={'translate(91 '+(103-i*39)+')'} fill={fill}>
      <rect width="46" height="39" rx="6"/>
      <path d="M9 17V9H28" stroke="white" fill="none"/>
      <path d="M35 10V30H15" stroke="#282443" opacity=".22" fill="none"/>
    </g>);
}

function Gift({stage}:{stage:number}) {
  return <>
    <rect x="81" y="85" width="72" height="58" rx="5" fill="#ff685b"/>
    <path d="M108 86H126V142H108Z" fill="#ffda38"/>
    {stage<2 ? <g transform={stage?'translate(-11 -31) rotate(-13 117 80)':undefined}>
      <path d="M117 74C64 76 94 32 117 74C135 33 170 76 117 74" fill="#ffda38"/>
      <rect x="76" y="73" width="82" height="20" rx="5" fill="#ff9781"/>
    </g> : <>
      <path d="M116 59Q106 72 118 85" fill="none"/>
      <ellipse cx="116" cy="38" rx="28" ry="31" fill="#b68aff"/>
      <path d="M99 35Q99 26 109 22" fill="none" stroke="white" strokeWidth="6"/>
    </>}
  </>;
}

function Nest({stage}:{stage:number}) {
  return <>
    {stage<2 ? <>
      <path d="M82 95C82 31 139 5 150 88C158 142 82 145 82 95Z" fill="#fffbed"/>
      {stage===1 && <path d="M116 36L104 62L123 68L109 86L126 95L117 119" fill="none" strokeWidth="6"/>}
    </> : <>
      <circle cx="116" cy="74" r="34" fill="#ffdf4d"/>
      <path d="M108 42Q94 19 117 31Q137 10 126 43" fill="#ffdf4d"/>
      {[100,128].map(x=><circle key={x} cx={x} cy="68" r="3" fill="#282443"/>)}
      <path d="M103 81L114 75L125 81L114 90Z" fill="#ff9234"/>
      <path d="M82 91L98 105L112 91L131 106L151 92Q152 137 117 136Q82 134 82 91Z" fill="#fffbed"/>
    </>}
    <path d="M71 112H161Q158 148 116 148Q76 148 71 112Z" fill="#d99754"/>
    <path d="M81 120L129 139M145 117L98 137M105 118L142 130" stroke="#80442f"/>
  </>;
}

export function StoryPanel({scene,stage}:{scene:number;stage:number}) {
  const Drawing=[Tower,Gift,Nest][scene];
  return <svg viewBox="0 0 170 165" aria-hidden="true">
    <rect width="170" height="165" fill={['#9ee3ff','#ffe6ab','#b9efff'][scene]}/>
    <path d="M0 114Q96 95 170 114V165H0Z" fill={scene===1?'#e4be97':'#97df88'}/>
    <ellipse cx="88" cy="143" rx="74" ry="9" fill="#282443" opacity=".15"/>
    <Pilot x={43} y={141} size={1.04} angle={stage===2?-7:0}/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"><Drawing stage={stage}/></g>
  </svg>;
}
