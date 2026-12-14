export const animals = [
  ['chat','Le chat','Miaou, miaou','Le chat miaule.'],
  ['chien','Le chien','Ouaf, ouaf','Le chien aboie.'],
  ['vache','La vache','Meuh','La vache meugle.'],
  ['cochon','Le cochon','Groin, groin','Le cochon grogne.'],
  ['mouton','Le mouton','Bêêê','Le mouton bêle.'],
  ['canard','Le canard','Coin, coin','Le canard cancane.']
] as const;

const coats = {chat:'#ffac43',chien:'#f6c074',vache:'#fffdf3',cochon:'#ffa1ad',mouton:'#ffdeae',canard:'#ffdc36'};
type Species = keyof typeof coats;

export function Animal({kind, cutout=false}: {kind:Species;cutout?:boolean}) {
  const coat=coats[kind];
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    {!cutout && <>
    <rect width="170" height="150" fill={kind==='canard'?'#9ae6ff':'#b8eaff'}/>
    <path d="M0 49Q0 35 14 35Q25 12 44 31Q59 31 62 49M126 26Q139 7 151 20Q169 13 170 26" fill="#fffdf3"/>
    <path d="M0 107Q30 84 89 108T170 95V150H0Z" fill={kind==='canard'?'#57c6ed':'#8ad685'}/>
    </>}
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill={coat}>
      <ellipse cx="85" cy="152" rx="45" ry="43"/>
      {[-1,1].map(s=><g key={s} transform={`translate(85 0) scale(${s} 1)`}>
        {kind==='chat' && <><path d="M17 43L46 13Q52 32 49 67Z"/><path d="M29 43L43 29V53Z" stroke="none" fill="#ff7983"/></>}
        {kind==='vache' && <path d="M22 37Q39 34 37 12Q58 35 37 46Z" fill="#ffd276"/>}
        {kind==='cochon' && <path d="M19 48Q24 15 54 28L61 56L39 66Z" fill="#ff8293"/>}
        {(kind==='mouton'||kind==='vache') && <path d="M35 52Q58 38 73 49Q58 77 40 66Z" fill={kind==='vache'?'#604039':'#f6b08c'}/>}
      </g>)}
      <rect x="34" y="33" width="102" height="96" rx="44"/>
      {kind==='chien' && <g fill="#a2583c"><path d="M57 37Q21 23 19 75Q40 99 57 37Z"/><path d="M112 36Q148 17 151 72Q132 97 112 36Z"/></g>}
      {kind==='vache' && <path d="M46 51Q65 26 78 35Q90 62 61 67L36 66Z" fill="#59423c" stroke="none"/>}
      {kind==='mouton' && <path d="M32 64Q14 39 40 32Q39 13 66 22Q84 0 102 20Q124 10 129 32Q157 42 138 65Q119 75 110 55Q94 69 84 53Q67 70 56 56Q48 70 32 64Z" fill="#fffdf3"/>}
      {kind==='canard' && <path d="M73 33Q59 6 86 23Q99 5 103 34" stroke="none"/>}
      {kind==='chat' && <path d="M70 38L74 48M85 35V50M100 38L96 48" stroke="#b65c24"/>}
      {[-1,1].map(s=><g key={s} transform={`translate(85 0) scale(${s} 1)`}>
        <ellipse cx="23" cy="78" rx="6" ry="9" fill="#282443"/>
        <circle cx="21" cy="74" r="2.8" fill="white" stroke="none"/>
        <ellipse cx="36" cy="94" rx="8" ry="4" fill="#f57e73" stroke="none"/>
        {kind==='chat' && <path d="M40 95L62 89M40 101L62 107" strokeWidth="3"/>}
      </g>)}
      {kind==='canard' ? <path d="M51 101Q85 79 119 101Q91 134 51 101Z" fill="#ff922d"/> :
        kind==='cochon'||kind==='vache' ? <g><rect x="55" y="92" width="60" height="35" rx="17" fill="#ff8995"/>
          <path d="M74 107V113M96 107V113" strokeWidth="6"/></g> :
        <g><path d="M56 105Q70 83 85 98Q100 83 114 105Q103 134 85 119Q66 134 56 105Z" stroke="none" fill="#fff6e3"/>
          <path d="M77 94H93L85 102Z" fill="#282443"/>
          <path d="M85 103Q80 114 72 109M85 103Q90 114 98 109" strokeWidth="3" fill="none"/></g>}
    </g>
  </svg>;
}
