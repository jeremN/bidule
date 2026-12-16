import {createFileRoute,Link} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {Replay,useAtlasVoice} from '../components/Atlas';
import {say} from '../components/Activity';
import {read,save} from '../components/progress';
import {levels,mathsProgress} from '../components/ce1Maths';
import {topics,decimal,parseDecimal,fractionHint,fractions,places,signs,shop,price,garden,drawings,drawHint} from '../components/cm1Maths';
import {Square,Garden} from '../components/CMGeometry';
import {pointName} from '../components/ce2Maths';

export const Route=createFileRoute('/cm1-maths')({
  head:()=>({meta:[{title:'Bidule · Maths au CM1'}]}),
  validateSearch:(s:Record<string,unknown>):{atelier:number}=>{
    const n=Number(s.atelier);
    return {atelier:Number.isInteger(n)&&topics[n-1]?n:1};
  },
  component:Maths
});

function Maths(){
  const {atelier}=Route.useSearch();
  return <Lesson key={atelier} topic={atelier-1}/>;
}

function Lesson({topic}:{topic:number}){
  useAtlasVoice();
  const key='cm1.math.'+topic;
  const [step,go]=useState(0);
  const [best,reach]=useState(0);
  const [loaded,enable]=useState(false);
  const [full,warn]=useState(false);
  useEffect(()=>{
    const saved=mathsProgress(read(key));
    reach(saved);go(saved===levels?0:saved);enable(true);
  },[key]);
  function success(){
    const n=Math.max(best,step+1);
    reach(n);warn(!save(key,String(n)));
  }
  return <main className="hub studio cp-french ce-maths">
    <nav className="game-nav"><Link className="engins-link" to="/cm1" hash="maths">‹ Mon CM1</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>{loaded?topics[topic]:'Mathématiques'}</h1>
    <nav className="cp-steps" aria-label="Étapes">
      {Array.from({length:levels},(_,i)=><button key={i} aria-label={'Exercice '+(i+1)} aria-current={step===i?'step':undefined}
        disabled={!loaded||i>best} onClick={()=>go(i)}>{i+1}</button>)}
    </nav>
    {loaded&&<Exercise key={step} topic={topic} step={step} success={success} next={()=>go(step+1)}/>}
    {full&&<p role="alert">Mémoire pleine. Ton étape reste sur cette page.</p>}
  </main>;
}

function Exercise({topic,step,success,next}:{topic:number;step:number;success:()=>void;next:()=>void}){
  const [done,finish]=useState(false);
  const [message,tell]=useState('');
  function explain(text:string){tell(text);say(text);}
  function win(text:string){finish(true);success();explain(text);}
  const props={step,done,win,explain,clear:()=>tell('')};
  return <section className="cp-sheet">
    {topic===0?<Fraction {...props}/>:topic===1?<Shop {...props}/>:topic===2?<Plot {...props}/>:<Board {...props}/>}
    <p role="status">{message}</p>
    {done&&(step<levels-1?<button className="engins-link" onClick={next}>Suite →</button>:
      topic<topics.length-1?<Link className="engins-link" to="/cm1-maths" search={{atelier:topic+2}}>Atelier suivant →</Link>:
        <Link className="engins-link" to="/cm1" hash="maths">Retour au CM1</Link>)}
  </section>;
}

type Props={step:number;done:boolean;win:(s:string)=>void;explain:(s:string)=>void;clear:()=>void};

function Prompt({text}:{text:string}){
  useEffect(()=>say(text),[text]);
  return <div className="cp-order"><strong>{text}</strong><Replay text={text}/></div>;
}

function Answer({unit,done,clear,check}:{unit:string;done:boolean;clear:()=>void;check:(raw:string)=>void}){
  const [raw,write]=useState('');
  return <form onSubmit={e=>{e.preventDefault();if(!done)check(raw);}}>
    <label className="ce-answer">Résultat
      <input inputMode="decimal" aria-label="Résultat" maxLength={8} value={raw} readOnly={done}
        onChange={e=>{write(e.target.value);clear();}}/>{unit}</label>
    {!done&&<button type="submit" className="engins-link">Vérifier</button>}
  </form>;
}

function Fraction({step,done,win,explain,clear}:Props){
  const [a,b]=fractions[step];
  const [value,set]=useState(0);
  const max=a>b?200:100;
  const text=a+' sur '+b;
  return <>
    <Prompt text={'Colorie '+text+' puis écris cette fraction en nombre décimal.'}/>
    <strong className="cm-frac"><span>{a}</span>{b}</strong>
    <div className="cm-squares"><Square count={Math.min(100,value)}/>{max===200&&<Square count={Math.max(0,value-100)}/>}</div>
    <p>Un carré entier vaut 1. Une bande vaut un dixième, une case vaut un centième.</p>
    <div className="cm-paint">{places.map((name,i)=>{
      const amount=10**(2-i);
      return <div key={name}>
        <b>{name}</b>
        {[1,-1].map(sign=><button key={sign} disabled={done||value+sign*amount<0||value+sign*amount>max}
          aria-label={(sign===1?'Ajouter ':'Retirer ')+name} onClick={()=>{set(value+sign*amount);clear();}}>
          {sign>0?'+':'−'}{amount} {amount>1?'cases':'case'}</button>)}
      </div>;
    })}</div>
    <Answer unit="" done={done} clear={clear} check={raw=>{
      const issue=fractionHint(step,value,raw);
      if(issue)explain(issue);else win(a+'/'+b+' = '+value+'/100 = '+decimal(value)+'.');
    }}/>
  </>;
}

function Shop({step,done,win,explain,clear}:Props){
  const [op,choose]=useState(-1);
  const item=shop[step];
  const right=item.op<2?decimal(item.b)+' €':item.b;
  return <>
    <Prompt text={item.text}/>
    <p>Choisis le signe puis écris le prix en euros.</p>
    <div className="block-tools ce-signs">{signs.map((sign,i)=>
      <button key={sign} aria-pressed={op===i} aria-label={['Addition','Soustraction','Multiplication','Division'][i]}
        disabled={done} onClick={()=>{choose(i);clear();}}>{sign}</button>)}</div>
    <div className="cm-receipt">{decimal(item.a)} € {signs[op]||'?'} {right}</div>
    <Answer unit="€" done={done} clear={clear} check={raw=>{
      if(op!==item.op)explain(item.hint);
      else if(parseDecimal(raw)!==price(step))explain('Le signe est juste. Un euro vaut 100 centimes. '+item.hint);
      else win(price(step)+' centimes, soit '+decimal(price(step))+' €.');
    }}/>
  </>;
}

function Plot({step,done,win,explain,clear}:Props){
  const {w,h,area,parts,answer,unit}=garden(step);
  const [chosen,set]=useState<number[]>([]);
  return <>
    <Prompt text={area?'Sélectionne toutes les rangées à planter. Quelle est l’aire du jardin ?':
      'Sélectionne les côtés à clôturer. Quel est le périmètre du jardin ?'}/>
    <Garden w={w} h={h} area={area} chosen={chosen}/>
    <p>Chaque case mesure 1 m de côté.</p>
    <div className="block-tools ce-signs">{parts.map((_,i)=>
      <button key={i} aria-pressed={chosen.includes(i)} disabled={done} onClick={()=>{
        set(chosen.includes(i)?chosen.filter(n=>n!==i):[...chosen,i]);clear();
      }}>{area?'Rangée '+(i+1):['Haut','Droite','Bas','Gauche'][i]}</button>)}</div>
    <p aria-live="polite">{chosen.length?chosen.map(i=>parts[i]).join(' + ')+' = ?':''}</p>
    <Answer unit={unit} done={done} clear={clear} check={raw=>{
      if(chosen.length!==parts.length)explain(area?'Il reste des rangées vertes.':'Suis le contour et repère les côtés encore foncés.');
      else if(parseDecimal(raw)!==answer*100)explain(area?'Multiplie le nombre de rangées par le nombre de cases par rangée.':'Additionne deux longueurs et deux largeurs.');
      else win((area?w+' × '+h:'2 × ('+w+' + '+h+')')+' = '+answer+' '+unit+'.');
    }}/>
  </>;
}

function Board({step,done,win,explain,clear}:Props){
  const {name,points:target,instructions}=drawings[step];
  const [points,place]=useState<number[]>([]);
  const full=points.length===target.length;
  const pos=(n:number)=>[10+20*(n%5),10+20*Math.floor(n/5)].join(',');
  return <>
    <Prompt text={name+' · '+(full?'Vérifie ton tracé.':instructions[points.length])}/>
    <details><summary>Programme de construction</summary>
      <ol className="cm-instructions">{instructions.map(s=><li key={s}>{s}</li>)}</ol>
    </details>
    <div className="cm-coordinates">
      <div className="cm-columns">{[...'ABCDE'].map(c=><b key={c}>{c}</b>)}</div>
      <div className="cm-rows">{[1,2,3,4,5].map(n=><b key={n}>{n}</b>)}</div>
      <div className="ce-board">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {[10,30,50,70,90].map(n=><path key={n} d={'M10 '+n+'h80M'+n+' 10v80'} stroke="#a9cbdc" strokeWidth=".6"/>)}
          {full?<polygon points={points.map(pos).join(' ')} fill="#ffdb6c" stroke="#313052" strokeWidth="1.5"/>:
            <polyline points={points.map(pos).join(' ')} fill="none" stroke="#313052" strokeWidth="1.5"/>}
          {step===5&&<path d="M50 0V100" stroke="#ab395f" strokeDasharray="3 2"/>}
        </svg>
        {Array.from({length:25},(_,n)=><button key={n} aria-label={pointName(n)} aria-pressed={points.includes(n)}
          disabled={done||full||points.includes(n)} onClick={()=>{
            const seq=[...points,n],issue=drawHint(step,seq);
            if(n!==target[points.length]){explain(issue);return;}
            place(seq);clear();
          }}><span>{points.includes(n)?points.indexOf(n)+1:''}</span></button>)}
      </div>
    </div>
    <p>{points.map(pointName).join(' → ')}</p>
    {!done&&<div className="block-tools">
      <button disabled={!points.length} onClick={()=>{place(points.slice(0,-1));clear();}}>Annuler</button>
      <button disabled={!points.length} onClick={()=>{place([]);clear();}}>Effacer</button>
      <button type="submit" onClick={()=>full?win('Tracé terminé. Reproduis le tracé sur papier quadrillé.'):explain(drawHint(step,points))}>Vérifier</button>
    </div>}
  </>;
}
