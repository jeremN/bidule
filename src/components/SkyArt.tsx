import {useId} from 'react';
import {sky,type SkyItem} from './skyAtlas';
import {Pilot} from './Pilot';

export function Stars(){
  return <g fill="#fffbed">
    {Array.from({length:85},(_,i)=><circle key={i} cx={(i*113+37)%320} cy={(i*29+i*i*3)%270} r={.46+(i%6)*.19} opacity={.38+i%5*.14}/>)}
    {[ [38,48],[290,170],[271,28],[64,209],[194,63],[12,133] ].map(([x,y])=>
      <path key={x} transform={'translate('+x+' '+y+')'} d="M0 -7L1 -1L6 0L1 1L0 7L-1 1L-6 0L-1 -1Z" fill="#ffe895"/>)}
  </g>;
}
function Satellite(){
  return <g transform="rotate(-23)" stroke="#242243" strokeWidth="2.5" strokeLinejoin="round">
    <path d="M-50 -4H50V4H-50Z" fill="#c6d9fc"/>
    {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
      <rect x="22" y="-19" width="36" height="38" rx="3" fill="#2770de"/>
      <path d="M23 -6H57M23 7H57M34 -18V18M46 -18V18" stroke="#a1dcff" strokeWidth="1.5"/>
    </g>)}
    <rect x="-16" y="-26" width="32" height="52" rx="6" fill="#ffd134"/>
    <path d="M-15 -12H15M-16 13H16M-8 26V32H8V26" fill="#e1dded"/>
    <circle r="9" fill="#186ca2"/><circle cx="-2" cy="-2" r="3" fill="white" stroke="none"/>
    <path d="M-18 -38Q0 -9 18 -38Z" fill="#f3f5ff"/><path d="M0 -38V-46" stroke="white"/><circle cy="-46" r="4" fill="#fc7864"/>
  </g>;
}
export function Globe({item,x=0,y=0,size=1}:{item:SkyItem;x?:number;y?:number;size?:number}){
  const uid=useId().replace(/:/g,'');
  const id=item.id,sun=id==='sun',rings=id==='saturn'||id==='uranus';
  const bands=id==='jupiter'?['#b95d38','#ffe4b2','#d08152','#fff2cc','#aa573c','#efac79']:
    id==='venus'?['#ffda80','#ffb43f','#ffe5a7']:id==='saturn'?['#e9ad5e','#fceabe','#e8a765']:
    id==='neptune'?['#456bec','#2f4caf','#599bfc']:['#acffff','#61cece','#6fdcdc'];
  const rim=id==='saturn'?'rotate(-19)':'rotate(75)';
  const radius=id==='saturn'?64:53;
  return <g transform={'translate('+x+' '+y+') scale('+size+')'}>
    {id==='satellite'?<Satellite/>:<>
      <defs>
        <clipPath id={uid+'-disc'}><circle r="40"/></clipPath>
        <radialGradient id={uid+'-light'} cx=".29" cy=".24" r=".78">
          <stop stopColor="#fff8d5" stopOpacity=".4"/>
          <stop offset=".55" stopColor="#ffffff" stopOpacity="0"/>
          <stop offset=".86" stopColor={sun?'#ff8b14':'#211951'} stopOpacity=".26"/>
          <stop offset="1" stopColor={sun?'#ff6714':'#19133c'} stopOpacity=".56"/>
        </radialGradient>
      </defs>
      {sun&&<g fill="#ffe25c" stroke="#ff981a" strokeWidth="2.5">
        {Array.from({length:18},(_,i)=><path key={i} transform={'rotate('+20*i+')'} d={'M-6 -38Q-3 -46 1 '+(i%2?-50:-56)+'Q7 -42 6 -38Z'}/>)}
      </g>}
      {rings&&<ellipse transform={rim} rx={radius} ry="13" fill="none" stroke="#fdd094" strokeWidth={id==='saturn'?10:2}/>}
      <circle r="40" fill={item.color}/>
      <g clipPath={'url(#'+uid+'-disc)'}>
        {id==='earth'?<>
          <path fill="#79c950" d="M-12 -40L9 -38L11 -31L25 -33L37 -22L26 -19L19 -11L11 -16L5 -12L7 -7L15 -4L18 3L12 12L9 23L2 29L-3 15L-3 8L-14 6L-18 -4L-12 -12L-3 -12L-5 -19L-16 -17L-14 -24L-7 -26ZM-45 -16L-30 -21L-26 -14L-33 -5L-28 1L-20 6L-24 15L-31 21L-32 31L-45 19ZM34 9L29 13L29 20L40 22L42 11Z"/>
          <path fill="white" d="M-33 -33L-7 -30L8 -34L23 -32L30 -41H-31ZM-27 34L-6 31L7 36L25 32L22 44H-23Z"/>
          <path d="M-37 -21Q-28 -27 -14 -22M-23 12L-14 14M14 -8Q23 -5 34 -9M13 21L22 22" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" opacity=".8"/>
        </>:id==='moon'||id==='mercury'||id==='sun'?<>
          {[[1,-16,11],[-20,12,8],[12,20,6],[24,-3,6],[-26,-14,4],[32,13,3],[-12,-31,5],[-5,30,3],[2,5,4],[-14,-3,2],[13,-31,3]].map(([cx,cy,r])=>
            <g key={cx} transform={'translate('+cx+' '+cy+')'}>
              <circle r={r} fill={sun?'#ff8714':'#433757'} opacity={sun ? .64 : .32}/>
              <path d={'M'+(-r)+' 0a'+r+' '+r+' 0 0 0 '+2*r+' 0'} fill="none" stroke="#fff9cd" strokeWidth="2" opacity=".56"/>
            </g>)}
        </>:id==='mars'?<>
          <path d="M-42 -12L-23 -18L-12 -6L-3 -9L7 -4L-2 5L-28 8L-35 22L-46 17ZM4 18L15 10L32 14L37 29L14 36L-3 30Z" fill="#b83829"/>
          <path d="M-19 1L-10 -1L5 2L22 -3M8 1L16 4" stroke="#742d34" strokeWidth="2" fill="none"/>
          <path fill="#fff3d4" d="M-28 -34Q0 -26 18 -35L23 -43H-28Z"/>
          <circle cx="18" cy="-17" r="7" fill="#de4e27"/><circle cx="17" cy="-18" r="3" fill="#9e3734"/>
        </>:<g transform={id==='uranus'?'rotate(75)':'rotate(-8)'}>
          {Array.from({length:13},(_,i)=><path key={i} transform={'translate(0 '+(i*7-43)+')'} d="M-47 -4Q-10 4 15 -2T47 1" stroke={bands[i%bands.length]} strokeWidth={i%3===0?8:4} fill="none"/>)}
          {id==='jupiter'&&<g transform="translate(14 13)"><ellipse rx="14" ry="8" fill="#ffe9b8"/><ellipse rx="11" ry="6" fill="#c94024"/><ellipse rx="6" ry="3" fill="#f57b44"/></g>}
          {id==='neptune'&&<path d="M-20 12Q-5 18 2 10M4 -16L22 -17" stroke="white" strokeLinecap="round" strokeWidth="2.6" fill="none"/>}
        </g>}
        <circle r="40" fill={'url(#'+uid+'-light)'}/>
      </g>
      <circle r="40" stroke={sun?'#ffde34':'#19183c'} strokeWidth="2.3" fill="none"/>
      {rings&&<g transform={rim} fill="none">
        <path d={'M-'+radius+' 0a'+radius+' 13 0 0 0 '+2*radius+' 0'} stroke="#ffe0a2" strokeWidth={id==='saturn'?10:2}/>
        {id==='saturn'&&<path d="M-64 0A64 13 0 0 0 64 0" stroke="#c37e4b" strokeWidth="2"/>}
      </g>}
    </>}
  </g>;
}

export function SkyCover(){
  return <svg viewBox="0 0 320 205" aria-hidden="true" className="sky-field">
    <Stars/><Globe item={sky[3]} x={62} y={179} size={2.2}/>
    <Globe item={sky[6]} x={232} y={70} size={1.18}/>
    <Globe item={sky[9]} x={77} y={44} size={.53}/>
    <Pilot x={208} y={198} size={1.35} angle={-15} gesture="cheer"/>
  </svg>;
}
