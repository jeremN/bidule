import { Face } from './Discovery';
import { FoodArt } from './ItemArt';
import type { Theme } from './english';

function Clothes({index}:{index:number}){
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    <rect width="170" height="150" fill="#fff3cd"/>
    <g stroke="#282443" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {index===0 && <>
        <circle cx="85" cy="27" r="18" fill="#ffce41"/>
        <path d="M29 104Q32 38 85 38Q138 38 141 104Z" fill="#ff7059"/>
        <path d="M52 87L69 70L85 87L101 70L118 87" fill="none" stroke="#fff1ba" strokeWidth="8"/>
        <rect x="22" y="98" width="126" height="30" rx="9" fill="#f45357"/>
        <path d="M43 107V118M58 107V118M73 107V118M88 107V118M103 107V118M118 107V118M133 107V118"/>
      </>}
      {index===1 && <>
        <path d="M57 18Q85 32 113 18L159 44L141 77L122 67V132H48V67L29 77L11 44Z" fill="#54c1ff"/>
        <path d="M57 18Q85 67 113 18Q85 30 57 18Z" fill="#fffdf3"/>
        <path d="M85 55L94 72L113 75L99 89L102 107L85 98L68 107L71 89L57 75L76 72Z" fill="#ffcf39"/>
      </>}
      {index===2 && [0,1].map(i=><g key={i} transform={'translate('+(i*69)+' 0) rotate(9 52 75)'}>
        <path d="M36 21H79V107Q79 130 60 130H24Q2 118 16 101L36 89Z" fill="#c69dff"/>
        <path d="M36 38H79M36 56H79" stroke="white" strokeWidth="8"/>
        <path d="M79 95Q51 93 55 130M17 101Q42 104 35 130" fill="#fc7c9e"/>
      </g>)}
      {index===3 && <>
        <path d="M38 16H132L143 134H99L85 63L71 134H27Z" fill="#528bea"/>
        <path d="M38 31H132M85 32V50M37 53Q59 51 59 32M133 53Q111 51 111 32M29 120H72M98 120H141" fill="none"/>
        <circle cx="85" cy="24" r="4" fill="#ffcd3c" strokeWidth="2"/>
      </>}
      {index===4 && [0,1].map(i=><g key={i} transform={'translate('+(i*78)+' 0)'}>
        <path d="M35 28H81V121H10V108Q10 92 35 88Z" fill="#ffcf36"/>
        <path d="M10 114H81V128H10ZM31 23H85V40H31Z" fill="#42c6a2"/>
        <path d="M45 52V78" stroke="white" strokeWidth="6"/>
      </g>)}
      {index===5 && <g fill="#ff7066">
        <path d="M79 49L127 105L97 126L54 68Z"/>
        <path d="M83 47L67 128L27 119L55 38Z"/>
        <path d="M31 119L28 130M46 124L43 135M62 128L59 139M101 123L107 132M113 115L120 124M124 108L131 117"/>
        <path d="M32 100L70 109M87 112L116 91" stroke="#ffda40" strokeWidth="9"/>
        <rect x="25" y="15" width="120" height="50" rx="22"/>
        <path d="M42 38Q86 59 128 35" fill="none"/>
      </g>}
    </g>
  </svg>;
}

function Action({index}:{index:number}){
  const sleep=index===2,swim=index===5;
  return <svg viewBox="0 0 170 150" aria-hidden="true" stroke="#282443" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <rect width="170" height="150" stroke="none" fill={sleep?'#9383d5':'#bdeeff'}/>
    {sleep && <rect x="9" y="25" width="152" height="100" rx="24" fill="#fffaf4"/>}
    <path d="M24 158Q32 94 85 98Q138 94 146 158" fill="#ffba32"/>
    <g transform={sleep?'rotate(-16 85 72)':'translate(0 0)'}>
      <rect x="39" y="16" width="92" height="96" rx="42" fill="#edaa77"/>
      <path d="M40 69C18 40 48 10 69 14Q96 1 112 18Q145 21 130 68L118 42Q89 61 54 48Z" fill={swim?'#f75c68':'#74412f'}/>
      {swim && <><path d="M39 71H131"/>{[65,105].map(x=><circle key={x} cx={x} cy="71" r="17" fill="#6cccff"/>)}</>}
      {[65,105].map(x=>sleep?<path key={x} d={'M'+(x-8)+' 69q8 11 16 0'} fill="none"/>:
        <ellipse key={x} cx={x} cy={index===4?79:71} rx="4" ry="6" fill="#282443"/>)}
      {index===3 || index===0?<ellipse cx="85" cy="94" rx="10" ry="11" fill="#ce455e"/>:<path d="M76 92Q85 100 94 92" fill="none"/>}
    </g>
    {index===0 && <><path d="M48 143L65 118" strokeWidth="16" stroke="#edaa77"/>
      <g transform="translate(35 79) scale(.81)"><FoodArt id={0}/></g></>}
    {index===1 && <><path d="M87 94L104 92L118 124" fill="none"/>
      <path d="M97 108H147L140 145H104Z" fill="#4aabf2"/><path d="M108 119H135" stroke="white"/></>}
    {sleep && <><path d="M0 113Q79 96 170 117V155H0Z" fill="#50b5ff"/>
      <path d="M132 45H148L132 60H148M144 13H161L144 30H161" fill="none"/></>}
    {index===3 && <g fill="#ff6386"><path d="M23 92V51L44 45M144 67V29L158 35" fill="none"/>
      <ellipse cx="16" cy="92" rx="9" ry="7"/><ellipse cx="137" cy="67" rx="9" ry="7"/></g>}
    {index===4 && <><path d="M20 88L85 103L150 88V135L85 147L20 135Z" fill="#59cda4"/>
      <path d="M85 103V146M35 103L64 110M135 103L106 110" fill="none"/></>}
    {swim && <><path d="M-5 106Q14 91 33 106T71 106T109 106T147 106T185 106V155H-5Z" fill="#3ba5ec"/>
      <path d="M10 122Q30 135 50 122M96 130Q116 143 136 130" stroke="white" fill="none"/></>}
  </svg>;
}

export function EnglishArt({game,index}:{game:Theme;index:number}){
  if(game==='clothesWords')return <Clothes index={index}/>;
  if(game==='actionWords')return <Action index={index}/>;
  if(game==='feelingWords')return <Face mood={index}/>;
  return <svg viewBox="0 0 170 150" aria-hidden="true">
    <rect width="170" height="150" fill="#fff9ee"/>
    <g transform="translate(19 9) scale(1.65)"><FoodArt id={index}/></g>
  </svg>;
}
