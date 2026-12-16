import {useEffect,useLayoutEffect,useRef,useState,type PointerEvent} from 'react';
import {Activity,ContinueButton,say} from './Activity';
import {challenge,complete} from './progress';
import {letters,pen,type Letter} from './upperWords';
import {follow,strokes,type Point} from './upperPractice';

const sequence:Letter[]=['e','l','i','u','t','o','a','m'];

export function Cursive(){
  const [letter,choose]=useState<Letter>('e');
  const [round,advance]=useState(0);
  const [part,setPart]=useState(0);
  const [hard,level]=useState(false);
  const [hint,warn]=useState(false);
  const [cursor,move]=useState(0);
  const [points,sample]=useState<Point[]>([]);
  const path=useRef<SVGPathElement>(null);
  const pointer=useRef<number|null>(null);
  const current=useRef(0);
  const guided=useRef(false);
  const recorded=useRef(false);
  const stepPressed=useRef(false);
  const segments=strokes(pen[letter]);
  const last=points.length-1;
  const done=last>0&&cursor===last;
  const won=done&&round===2;
  useEffect(()=>{
    const plus=challenge('cursive');
    level(plus);choose(plus?'o':'e');
  },[]);
  useLayoutEffect(()=>{
    const node=path.current!;
    const length=node.getTotalLength(),n=Math.ceil(length);
    sample(Array.from({length:n+1},(_,i)=>node.getPointAtLength(i*length/n)));
  },[letter,part]);
  function reset(){
    pointer.current=null;stepPressed.current=false;current.current=0;move(0);warn(false);
  }
  function select(value:Letter){
    reset();setPart(0);choose(value);
  }
  function update(n:number){
    if(current.current===last||n<=current.current)return;
    warn(false);
    if(n===last){
      pointer.current=null;
      if(part+1<segments.length){
        reset();setPart(part+1);
        return;
      }
      if(round===2&&!recorded.current){
        recorded.current=true;complete('cursive',guided.current);
      }
    }
    current.current=n;move(n);
  }
  function track(e:PointerEvent<SVGSVGElement>){
    const ctm=e.currentTarget.getScreenCTM();
    if(!ctm||pointer.current!==e.pointerId||last<1)return;
    const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(ctm.inverse());
    const radius=hard?5:8;
    const at=current.current;
    const dist=Math.hypot(point.x-points[at].x,point.y-points[at].y);
    if(dist>radius+12){warn(true);return;}
    if(last===1&&dist<=8)update(last);
    else update(follow(points,at,point,radius));
  }
  const pos=points[cursor],ahead=points[Math.min(last,cursor+7)];
  const prompt=done?'Sur une feuille, écris la lettre '+letter+' avec un adulte.':
    part?letter==='i'?'Lève le doigt et pose le point.':'Lève le doigt et trace la barre.':
    'Trace la lettre '+letter+' en suivant la flèche.';
  function restart(){
    recorded.current=false;guided.current=false;advance(0);level(challenge('cursive'));
    select(sequence[(sequence.indexOf(letter)+1)%sequence.length]);
  }
  return <Activity game="cursive" prompt={prompt} praise={prompt} won={won} restart={restart}>
    <section className="writing-pad">
      <svg viewBox="-4 -2 104 90" role="slider" aria-label={'Tracé du '+letter}
        aria-valuenow={cursor} aria-valuemin={0} aria-valuemax={Math.max(1,last)} tabIndex={0}
        onKeyDown={e=>{
          if(done||!['ArrowRight','ArrowUp',' '].includes(e.key))return;
          e.preventDefault();guided.current=true;update(Math.min(last,current.current+5));
        }}
        onPointerDown={e=>{
          if(done||e.button!==0||pointer.current!==null)return;
          pointer.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);track(e);
        }}
        onPointerMove={track}
        onLostPointerCapture={e=>{if(pointer.current===e.pointerId)pointer.current=null;}}>
        <rect x="-4" y="-2" width="104" height="90" fill="#fffdf3"/>
        {[3,19.5,36,52.5,69,85.5].map(y=><path key={y} d={'M0 '+y+'h100'} stroke={y===69?'#588ed5':'#cfe1ef'} strokeWidth={y===69?1.2:.5}/>)}
        <path d="M4 -2V88" stroke="#f4978e" strokeWidth=".8"/>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {segments.map((d,i)=><path key={i} ref={i===part?path:null} d={d} data-stroke={i}
            stroke={i<part?'#137961':'#b0c9df'} strokeWidth={i<part?4:hard?5:7}/>)}
          <path d={segments[part]} stroke="#597590" strokeDasharray=".6 3.2" strokeWidth="1.1"/>
          {cursor>0&&<path d={segments[part]} pathLength="1" stroke="#137961" strokeWidth="4"
            strokeDasharray={cursor/last+' 2'}/>}
        </g>
        {!done&&pos&&<g transform={'translate('+pos.x+' '+pos.y+')'} stroke="#282443" strokeWidth="1">
          <circle r="7" fill="#ffdb3b"/>
          {last===1?<circle r="2" fill="#282443"/>:<path transform={'rotate('+Math.atan2(ahead.y-pos.y,ahead.x-pos.x)*180/Math.PI+')'}
            d="M-3 -3L3 0L-3 3Z" fill="#282443"/>}
        </g>}
      </svg>
      <div className="gs-actions">
        {won?<strong>{prompt}</strong>:<>
          <button onClick={()=>select(letter)}>↺ Effacer</button>
          {done?<ContinueButton next={()=>{advance(round+1);select(sequence[(sequence.indexOf(letter)+1)%sequence.length]);}}/>:
            <button key="step" onPointerDown={()=>{stepPressed.current=true;}}
              onPointerCancel={()=>{stepPressed.current=false;}}
              onClick={e=>{
                // A compatibility click from Suite can reach this newly mounted button.
                if(e.detail&&!stepPressed.current)return;
                stepPressed.current=false;guided.current=true;update(Math.min(last,current.current+8));
              }}>Un petit pas →</button>}
        </>}
      </div>
      {hint&&<p role="status">Repars du rond jaune.</p>}
      <div className="steps">{[0,1,2].map(n=><i key={n} data-filled={n<round||n===round&&done}/>)}</div>
      {!done&&<div className="letter-shelf" role="group" aria-label="Choisir une lettre">
        {letters.map(l=><button key={l} aria-pressed={l===letter} onClick={()=>{select(l);say('Lettre '+l);}}>{l}</button>)}
      </div>}
    </section>
  </Activity>;
}
