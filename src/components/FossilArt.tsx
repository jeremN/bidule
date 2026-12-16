import type {Fossil} from './fossils';
const pictures=import.meta.glob<string>('../art/fossiles/*.webp',{eager:true,import:'default'});
export function Reconstruction({item}:{item:Fossil}){
  return <img alt="" width="621" height="393" src={pictures['../art/fossiles/'+item.id+'.webp']} draggable={false}/>;
}

export function Trace({id}:{id:Fossil['id']}){
  return <svg viewBox="0 0 300 180" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    <rect width="300" height="180" fill="#cd8959"/>
    <path d="M0 29L63 9L111 14L160 1L263 11L276 43L300 55V129L271 166L182 173L91 159L16 170L0 127Z" fill="#eab375"/>
    <path d="M0 121L45 113L64 130L72 164M45 113L61 88M252 7L233 29L253 59L288 69L300 100M233 29L196 25M247 180L263 148L294 135" fill="none" stroke="#925032" strokeWidth="3"/>
    {Array.from({length:42},(_,i)=><circle key={i} cx={(i*71)%300} cy={(i*37)%180} r={1+i%3} fill={i%2?'#ffcd8b':'#b26b40'}/>)}
    <g fill="#fff0b8" stroke="#593729" strokeWidth="4" style={{filter:'drop-shadow(0 5px 0 #834a39)'}}>
      {id==='triceratops'&&<>
        <path d="M147 130Q89 156 78 109L61 89L65 67L58 46L77 39L87 20L116 23L133 12L152 19L175 12L193 25L219 22L228 42L245 55L238 75L244 91L225 109Q216 152 147 130Z" fill="#e3c484"/>
        <path d="M113 70L148 57L190 71L199 102L176 131L158 155H143L121 126L104 103Z"/>
        {[-1,1].map(s=><g key={s} transform={'translate(150 0) scale('+s+' 1)'}>
          <path d="M12 82Q25 54 54 26Q41 58 38 86Z"/>
          <ellipse cx="25" cy="99" rx="11" ry="13" fill="#633e30"/>
          <path d="M9 123L18 120L10 132Z" fill="#633e30"/>
        </g>)}
        <path d="M138 119L150 92L162 119Z"/>
      </>}
      {id==='stegosaure'&&<>
        <path d="M91 141L68 93L102 52L162 12L209 66L227 107L205 144L165 151L122 146Z"/>
        <path d="M102 129L89 95L125 57M120 139L114 96L158 34M143 144L162 77L161 54M163 139L184 85L178 62M187 133L209 105L200 82" stroke="#b37c4a" strokeWidth="5" fill="none"/>
      </>}
      {id==='trex'&&<g transform="rotate(22 150 90)">
        <path d="M108 29Q157 5 192 31L193 77L187 85L190 92L182 98L183 105L175 109L175 116L166 120L165 126L157 129L155 135Q129 156 106 155Q133 123 117 85Z"/>
        <path d="M112 66L188 63M128 81Q144 110 126 134M164 82L156 108" fill="none" stroke="#ba8048"/>
      </g>}
      {id==='diplodocus'&&[0,1,2].map(i=><g key={i} transform={'translate('+(24+i*83)+' '+(72-i*11)+') rotate(-7)'}>
        <path d="M5 33L17 24L21 4L32 0L45 19L69 25L78 24L80 57L72 64L61 56L24 57L11 66L4 57Z"/>
        <path d="M20 40Q44 23 62 39Q41 57 20 40Z" fill="#a46943"/>
      </g>)}
      {id==='arch'&&<g transform="rotate(-27 150 90)" fill="#835132">
        <path d="M49 90Q70 41 143 44Q197 51 254 85L183 85L233 92Q137 150 64 107L112 91Z"/>
        {Array.from({length:12},(_,i)=><path key={i} d={'M'+(70+i*11)+' 91l35 '+(-31+Math.abs(i-4)*3)+'M'+(70+i*11)+' 95l36 '+(30-Math.abs(i-4)*3)} strokeWidth="2" stroke="#dfaf74"/>)}
        <path d="M21 98L243 85" stroke="#ffe0a2"/>
      </g>}
      {id==='ich'&&<g transform="rotate(17 150 90)">
        <path d="M48 51L85 59L103 51L100 121L77 112L47 121Z"/>
        {Array.from({length:5},(_,j)=>Array.from({length:8-j},(_,i)=>
          <rect key={i} x={106+21*i} y={38+j*21+i*2} width={19-i*.7} height={19-i*.7} rx="6" strokeWidth="2.6"/>))}
      </g>}
    </g>
  </svg>;
}
