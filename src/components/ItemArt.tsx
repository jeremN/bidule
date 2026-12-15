const drawings=[
  <><path d="M40 23Q47 11 36 6" fill="none"/><path fill="#79c957" d="M41 18Q44 2 62 6Q60 20 41 18Z"/>
    <path fill="#ff6054" d="M40 23C6 6 1 57 25 71Q33 74 40 70Q53 76 61 66C78 41 67 10 40 23Z"/>
    <path stroke="white" d="M21 39Q22 32 28 32"/></>,
  <><path d="M40 22Q38 11 47 5" fill="none"/><path fill="#6db64b" d="M40 16Q37 3 21 6Q23 19 40 16Z"/>
    <path fill="#b9df48" d="M40 18C23 18 32 32 19 42C-8 80 88 86 60 41C49 30 55 18 40 18Z"/><path d="M23 55L27 48" stroke="white"/></>,
  <g transform="rotate(32 40 40)"><path fill="#69c259" d="M35 28Q10 1 34 15Q40 -7 46 14Q67 5 45 29Z"/>
    <path fill="#ff9133" d="M24 28Q40 18 56 28Q55 48 43 73Q38 79 34 68Z"/><path d="M27 37H37M52 47H43M33 59H38"/></g>,
  <g transform="rotate(40 40 40)"><rect x="30" y="4" width="20" height="58" rx="5" fill="#ff8694"/><path fill="#ffce39" d="M30 16H50V58H30Z"/><path fill="#ffdcaa" d="M30 58H50L40 76Z"/><path d="M40 22V52M39 71H41"/></g>,
  <g transform="rotate(-12 40 40)"><rect x="14" y="10" width="51" height="60" rx="6" fill="white"/><path fill="#628bff" d="M14 64V16Q14 10 20 10H65V58H20Q14 58 14 64Z"/><path d="M24 11V57M33 23H55M33 32H48"/></g>,
  <><rect x="30" y="6" width="20" height="18" rx="4" fill="#ffcf45"/><path fill="#4dd8cc" d="M30 19H50L60 35V65Q60 72 52 72H28Q20 72 20 65V35Z"/><path fill="#fffdf3" d="M20 39H60V56H20Z"/></>,
  <g fill="#cc8749"><circle cx="40" cy="53" r="18"/>{[23,57].map(x=><g key={x}><circle cx={x} cy="64" r="10"/><circle cx={x} cy="17" r="10"/></g>)}
    <circle cx="40" cy="30" r="21"/><ellipse fill="#ffdcab" cx="40" cy="36" rx="10" ry="8"/><path d="M31 25V26M49 25V26M38 34H42"/></g>,
  <g transform="rotate(-35 40 40)"><rect x="27" y="4" width="26" height="72" rx="3" fill="#ffd13f"/><path d="M27 14H40M27 24H34M27 34H40M27 44H34M27 54H40M27 64H34"/></g>,
  <><circle cx="40" cy="40" r="32" fill="#ff745d"/><path fill="#fff5da" d="M8 40Q40 11 72 40Q40 69 8 40Z"/><path fill="#55bdff" d="M40 8Q18 40 40 72Q62 40 40 8Z"/></>
];
export function Item({id}:{id:number}){
  return <svg viewBox="0 0 80 80" aria-hidden="true" stroke="#282443" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">{drawings[id]}</svg>;
}

export function FoodArt({id}:{id:number}){
  if(id===0 || id===1 || id===3)return <g stroke="#282443" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">{drawings[id===3?2:id]}</g>;
  return <g stroke="#282443" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    {id===2 && <g fill="#a97aef">
      <path d="M37 24Q39 9 52 5M40 17Q18 22 17 6Q36 4 40 17Z" fill="#78cd69"/>
      {[[40,62],[29,46],[51,46],[18,29],[62,29],[40,29]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="12"/>)}
    </g>}
    {id===4 && <><path d="M38 31Q4 7 32 13Q44 -9 48 14Q76 8 46 32Z" fill="#6ac770"/>
      <path d="M39 26C5 23 10 63 36 63L42 75L45 63C75 59 69 21 39 26Z" fill="white"/>
      <path d="M18 48C12 15 69 18 63 49Q41 58 18 48Z" fill="#ff5179"/></>}
    {id===5 && <><path d="M16 38L29 54L28 71H51L50 54L64 36Z" fill="#abdf66"/>
      <path d="M13 44Q0 24 20 21Q20 9 32 12Q46 -2 57 16Q70 15 68 27Q82 42 61 47Q46 42 38 51Q29 42 13 44Z" fill="#4ab972"/>
      <path d="M26 27Q32 17 42 26M42 35Q46 28 54 32" fill="none"/></>}
    {id===6 && <g transform="rotate(-32 40 40)"><path fill="#f3a746" d="M4 42C4 10 76 9 76 42Q76 60 40 60Q4 60 4 42Z"/>
      <path d="M23 27L29 39M38 24L44 36M53 26L59 38" stroke="#ffedaf" strokeWidth="6"/></g>}
    {id===7 && [0,1,2].map(n=><g key={n} transform={'translate('+(n===1?8:0)+' '+(n*22)+')'}>
      <path fill="#ffcf48" d="M12 7L35 13L60 7L57 14L61 21L59 26L36 21L12 26L15 20L11 14Z"/>
      <path d="M32 13V20M39 13V20"/></g>)}
    {id===8 && <><path fill="#fffdf3" d="M11 42Q8 30 17 29Q15 16 28 18Q38 5 48 17Q65 15 64 29Q73 30 69 42Z"/>
      <path d="M23 29L27 27M36 22L39 26M51 31L56 28M40 35H44" stroke="#c3a575"/>
      <path d="M6 39H74Q70 69 40 69Q10 69 6 39Z" fill="#59b9ff"/><path d="M14 48H66" stroke="white"/></>}
  </g>;
}
