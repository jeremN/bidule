import { Animal } from './Animal';
import { Stage } from './Discover';
import type { Picture } from './wildlife';

function Eyes({y=69}:{y?:number}){
  return <>{[47,93].map(x=><g key={x}>
    <ellipse cx={x} cy={y} rx="6" ry="8" fill="#282443"/>
    <circle cx={x+2} cy={y-3} r="3" fill="white" stroke="none"/>
  </g>)}</>;
}
function Mammal({kind}:{kind:'rabbit'|'fox'|'mouse'}){
  return <g fill={{rabbit:'#e7b87d',fox:'#ff8536',mouse:'#b0abc9'}[kind]}>
    {[-1,1].map(s=><g key={s} transform={'translate(70 0) scale('+s+' 1)'}>
      {kind==='mouse'?<><circle cx="37" cy="39" r="26"/><circle cx="37" cy="39" r="16" fill="#ffabb0"/></>:
        kind==='rabbit'?<><path d="M12 52C-1 0 52 -22 38 60Z"/><path d="M25 42L30 20" stroke="#f08e8f" strokeWidth="9"/></>:
        <><path d="M12 36L55 7L48 70Z"/><path d="M25 40L46 24L42 52" fill="#ffc599"/></>}
    </g>)}
    <path d={kind==='fox'?'M9 83Q15 29 70 29Q125 29 131 83L70 115Z':'M17 81C19 22 121 22 123 81C128 126 12 126 17 81Z'}/>
    <path d={kind==='fox'?'M10 83Q47 67 70 95Q93 67 130 83L70 115Z':'M43 99Q42 80 70 84Q98 80 97 99Q72 120 43 99Z'} fill="#fff5da" stroke="none"/>
    <Eyes y={kind==='fox'?62:74}/>
    <path d="M62 88Q70 84 78 88L70 95Z" fill={kind==='fox'?'#282443':'#ff8b96'}/>
    <path d="M59 98Q64 104 70 95Q76 104 81 98" fill="none" strokeWidth="3"/>
    {kind==='mouse' && <path d="M41 88L6 83M41 95L10 106M99 88L134 83M99 95L130 106" strokeWidth="3"/>}
  </g>;
}

export function WildArt({id}:{id:Picture}){
  if(id==='duck')return <Animal kind="canard" cutout/>;
  if(id==='butterfly' || id==='caterpillar')return <Stage index={id==='butterfly'?3:1}/>;
  return <svg viewBox="0 0 140 120" aria-hidden="true" stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
    {(id==='rabbit'||id==='fox'||id==='mouse') && <Mammal kind={id}/>}
    {id==='owl' && <g fill="#b47451">
      <path d="M19 97Q3 35 15 15L44 24Q70 15 96 24L125 15Q137 35 121 97Q70 132 19 97Z"/>
      <path d="M43 86L50 93L57 86M83 86L90 93L97 86" fill="none" stroke="#ffe0ad"/>
      {[42,98].map(x=><circle key={x} cx={x} cy="54" r="28" fill="#fff4d5"/>)}
      <Eyes y={54}/><path d="M60 69L70 61L80 69L70 82Z" fill="#ffb632"/>
    </g>}
    {id==='tit' && <g fill="#4a91d5">
      <path d="M61 94L57 111H47M88 94L91 111H100" fill="none"/>
      <path d="M90 73L134 57L102 90Z"/>
      <path fill="#ffe44b" d="M30 46Q72 33 115 73Q101 106 54 100Q15 93 30 46Z"/>
      <circle cx="49" cy="40" r="31"/><ellipse cx="46" cy="47" rx="26" ry="18" fill="white"/>
      <path d="M23 37L74 43M49 59L60 93" strokeWidth="7"/>
      <path d="M23 41L5 49L24 54Z" fill="#ffab31"/><circle cx="36" cy="40" r="5"/>
      <path d="M63 53Q94 46 118 79Q72 93 63 53Z"/><path d="M79 60L98 72" stroke="white"/>
    </g>}
    {(id==='bee'||id==='ladybird') && <g>
      <path d="M57 32Q46 10 34 10M83 32Q94 10 106 10M38 61L18 51M102 61L122 51M36 77H12M104 77H128M41 94L23 109M99 94L117 109" fill="none"/>
      {id==='bee' && <path d="M63 60C-18 -14 -6 99 59 81M77 60C158 -14 146 99 81 81" fill="#bdeaff"/>}
      <ellipse cx="70" cy="76" rx="35" ry="36" fill={id==='bee'?'#ffcd37':'#ff554c'}/>
      {id==='bee'?<path d="M40 77Q70 87 100 77M47 95Q70 103 93 95" strokeWidth="9" fill="none"/>:
        <><path d="M70 62V111"/>{[51,89].map(x=><g key={x}><circle cx={x} cy="76" r="5"/><circle cx={x} cy="94" r="4"/></g>)}</>}
      <ellipse cx="70" cy="43" rx="30" ry="23" fill="#4c4164"/>
      <path d="M57 39V43M83 39V43M65 52Q70 57 75 52" stroke="white" fill="none"/>
    </g>}
    {id==='grass' && <path d="M24 99Q23 70 6 46Q33 49 49 79L37 19Q67 31 70 79Q88 26 111 15L95 76Q119 45 135 51L116 99Z" fill="#70cf58"/>}
    {id==='leaf' && <><path d="M24 93Q9 18 123 14Q119 113 24 93Z" fill="#8add62"/><path d="M11 108L103 34M50 76V51M72 59L95 62" fill="none"/></>}
    {id==='seed' && <><path d="M35 88Q12 48 109 12Q118 95 78 104Q50 111 35 88Z" fill="#ecb051"/><path d="M46 86Q41 59 95 31" fill="none" stroke="#fff1bc" strokeWidth="8"/></>}
    {id==='pond' && <>
      <ellipse cx="70" cy="78" rx="65" ry="32" fill="#6ed4ff"/>
      <path d="M10 64L28 75L30 38M27 67L41 49M105 63L111 26M113 53L131 41" stroke="#347957" fill="none"/>
      <path d="M30 38V21M111 28L114 13" stroke="#8c543c" strokeWidth="10"/>
      <path d="M53 73H71M34 89H59" stroke="white"/>
      <ellipse cx="96" cy="86" rx="22" ry="9" fill="#89dc55"/><path d="M94 82Q69 61 91 69Q96 51 101 69Q123 61 99 82Z" fill="#ff8abb"/>
    </>}
    {id==='burrow' && <>
      <path d="M6 57Q59 7 134 57V107H6Z" fill="#ca8954"/>
      <path d="M6 57Q59 7 134 57L124 70Q63 40 14 71Z" fill="#90db54"/>
      <path d="M42 106C33 38 106 38 98 106Z" fill="#553753"/><path d="M46 38L37 22M46 38L55 13M99 40L109 24" stroke="#367550"/>
    </>}
    {id==='hive' && <g fill="#ffcb52">
      <path d="M31 95V112M109 95V112" strokeWidth="10"/>
      <rect x="23" y="36" width="94" height="62" rx="4"/>
      <path d="M15 37L70 8L125 37Z" fill="#f97356"/><path d="M24 57H116M24 76H116M46 45H62M46 66H62"/>
      <path d="M57 91H83" strokeWidth="9"/><path d="M47 97H93" stroke="#995331"/>
    </g>}
  </svg>;
}
