export const seasons=[
  ['Le printemps','Trouve le printemps. Le pommier fleurit !','Au printemps, les fleurs du pommier s’ouvrent.'],
  ['L’été','Trouve l’été. Les pommes grossissent au soleil.','En été, les pommes poussent parmi les feuilles vertes.'],
  ['L’automne','Trouve l’automne. Les feuilles orange tombent.','En automne, les feuilles du pommier changent de couleur et tombent.'],
  ['L’hiver','Trouve l’hiver. Le pommier n’a plus de feuilles.','En hiver, les branches sont nues. Parfois, il neige.']
] as const;

export function Season({index}:{index:number}) {
  const winter=index===3;
  const autumn=index===2;
  const leaves=['#a4df65','#5ac663','#ff983d'][index];
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    <rect width="170" height="150" fill={['#9bdeff','#75d3ff','#ffdb9c','#92bce6'][index]}/>
    {index===1 && <circle cx="142" cy="27" r="21" fill="#ffda38" stroke="#fff4b0" strokeWidth="5"/>}
    <path d="M0 113Q37 98 82 110T170 100V150H0Z" fill={winter?'#fff':autumn?'#e7b65f':'#9ddb77'}/>
    <ellipse cx="85" cy="133" rx="43" ry="7" fill="#31395d" opacity=".16"/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {!winter && <path d="M49 90C10 90 10 54 30 48Q24 21 58 26C72 0 111 5 113 31Q147 24 141 56C168 81 126 107 109 88Q77 106 49 90Z" fill={leaves}/>}
      <path d="M67 134L75 119L77 90L47 63L45 42L54 62L79 77L83 30L92 67L112 55L120 36L120 59L94 82L95 120L104 134Z" fill="#b5774d"/>
      {[[38,60],[64,39],[98,24],[124,66],[66,76],[105,76],[84,52]].map(([x,y],i)=>
        <g key={i} transform={'translate('+x+' '+y+')'} strokeWidth="2.5">
          {winter ? <circle r="4" fill="white" stroke="none"/> :
            autumn ? <path d="M-10 -7Q9 -12 11 8Q-6 14 -10 -7Z" fill="#ef6644"/> :
            index===0 ? <>
              <path d="M-5 -5C-3 -17 6 -14 6 -5C18 -6 15 6 6 5C8 16 -5 16 -6 6C-18 7 -17 -7 -5 -5Z" fill="#fff0f8"/>
              <circle r="4" fill="#ff89ac"/>
            </> : <>
              <path d="M1 0L-2 -10"/>
              <path d="M0 -4C-14 -10 -10 15 0 10C10 15 14 -10 0 -4Z" fill="#ff5c51"/>
            </>}
        </g>)}
      {autumn && <path d="M26 99Q46 98 40 114Q23 113 26 99ZM121 131Q126 112 146 119Q140 135 121 131ZM43 134Q55 122 61 138Z" fill="#ff8143" strokeWidth="2"/>}
      {winter && <g stroke="white" strokeWidth="4">
        {[22,60,143].map((x,i)=><path key={x} transform={'translate('+x+' '+[32,106,88][i]+')'} d="M0 -10V10M-9 -5L9 5M-9 5L9 -5"/>)}
      </g>}
    </g>
  </svg>;
}
