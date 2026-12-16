import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { drawings, Marks, type Stroke } from '../components/Sketch';
import { tools, outline, type Tool } from '../components/shapes';
import { Pilot } from '../components/Pilot';
import { read, save } from '../components/progress';
import { say } from '../components/Activity';

export const Route = createFileRoute('/creer')({
  validateSearch: (s: Record<string,unknown>): {dessin?: string} =>
    typeof s.dessin === 'string' ? {dessin:s.dessin} : {},
  component: Studio
});

const palette = [
  ['Bleu nuit','#282443'],['Rouge','#f14d42'],['Orange','#ff8a24'],['Jaune','#ffda32'],
  ['Vert','#2eb577'],['Bleu','#258aed'],['Violet','#9158dd'],['Rose','#fa76b3']
];

function Studio() {
  const {dessin} = Route.useSearch();
  return <Canvas key={dessin || 'new'} id={dessin}/>;
}

function Canvas({id}:{id?:string}) {
  const [tool,choose]=useState<Tool>('Pinceau');
  const [cursor,move]=useState([400,275]);
  const start=useRef('');
  const [ink,color] = useState('#258aed');
  const [size,resize] = useState(14);
  const [strokes,paint] = useState<Stroke[]>([]);
  const [redo,remember] = useState<Stroke[]>([]);
  const [status,tell] = useState('');
  const [ready,setReady] = useState(false);
  const navigate = useNavigate();
  const drawing = useRef<number|null>(null);
  const surface = useRef<SVGSVGElement>(null);
  const draft = 'draft.'+(id || 'new');
  useEffect(()=>{
    const existing = drawings().find(d=>d.id===id);
    let initial = existing?.strokes || [];
    try {
      const previous = JSON.parse(read(draft) || 'null');
      if (Array.isArray(previous)) initial=previous;
    } catch { /* Leave the saved picture intact. */ }
    paint(initial);
    setReady(true);
    if (existing && initial === existing.strokes) tell('Dessin dans ton carnet !');
    say(existing ? 'Voici ton dessin !' : 'Choisis une couleur et dessine avec ton doigt !');
    return ()=>window.speechSynthesis?.cancel();
  },[id,draft]);
  function point(e:PointerEvent<SVGSVGElement>) {
    const matrix=e.currentTarget.getScreenCTM()!;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    return Math.round(p.x)+','+Math.round(p.y);
  }
  function mark(pos:string) {
    start.current=pos;
    const stroke={ink,size:ink==='piaf'?size+29:ink==='#ffffff'?size+20:size,points:outline(tool,pos,size)};
    return [...strokes,stroke];
  }
  function begin(e:PointerEvent<SVGSVGElement>) {
    if (!ready || drawing.current !== null || e.button !== 0) return;
    drawing.current=e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    paint(mark(point(e)));remember([]);tell('');
  }
  function draw(e:PointerEvent<SVGSVGElement>) {
    if (drawing.current !== e.pointerId) return;
    const pos=point(e);
    paint(current=>{
      const last=current.at(-1);
      if (!last || last.ink==='piaf') return current;
      if (tool!=='Pinceau') return [...current.slice(0,-1),{...last,points:outline(tool,start.current,last.size,pos)}];
      if (last.points.endsWith(' '+pos)) return current;
      return [...current.slice(0,-1),{...last,points:last.points+' '+pos}];
    });
  }
  function persist(next:Stroke[]) {
    if (!save(draft,JSON.stringify(next))) tell('Mémoire pleine. Télécharge ton dessin pour le garder.');
  }
  function finish(e:PointerEvent<SVGSVGElement>) {
    if (e.pointerId !== drawing.current) return;
    drawing.current=null;
    persist(strokes);
  }
  function change(next:Stroke[],future:Stroke[]) {
    if (drawing.current !== null) return;
    paint(next);remember(future);tell('');persist(next);
  }
  function keep() {
    const key=id || 'art-'+Date.now();
    const others=drawings().filter(d=>d.id!==key);
    if (!save('drawings',JSON.stringify([{id:key,strokes},...others]))) {
      tell('Mémoire pleine. Télécharge ton dessin pour le garder.');return;
    }
    if (!id) navigate({to:'/creer',search:{dessin:key},replace:true});
    save(draft,'null');
    tell('Dessin dans ton carnet !');say('Ton dessin est dans le carnet !');
  }
  function fresh() {
    if (drawing.current !== null) return;
    if (strokes.length && status !== 'Dessin dans ton carnet !') {
      if (status !== 'Commencer une nouvelle feuille ?') {tell('Commencer une nouvelle feuille ?');return;}
    }

    if (id) {
      save(draft,'null');
      navigate({to:'/creer',search:{},replace:true});
    } else change([],[]);
  }
  function download() {
    if (!surface.current) return;
    const svg=surface.current.cloneNode(true) as SVGSVGElement;
    svg.querySelector('.pen-target')?.remove();
    svg.setAttribute('width','1600');svg.setAttribute('height','1100');
    const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;a.download='mon-dessin-bidule.svg';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <main className="hub studio">
    <nav className="game-nav"><Link className="engins-link" to="/ateliers">‹ Ateliers</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Je dessine</h1>
    <div className="paints" aria-label="Couleurs">
      {palette.map(([name,value])=><button key={name} aria-label={name} aria-pressed={ink===value}
        style={{background:value}} onClick={()=>{color(value);say(name);}}/>)}
    </div>
    <svg ref={surface} className="paper" viewBox="0 0 800 550" tabIndex={0} aria-label="Feuille de dessin. Flèches pour déplacer le pinceau, espace pour poser une marque."
      onKeyDown={e=>{
        if (!ready || drawing.current!==null) return;
        const [x,y]=cursor;
        const step=e.shiftKey?8:32;
        const arrows:Record<string,number[]>={ArrowLeft:[Math.max(0,x-step),y],ArrowRight:[Math.min(800,x+step),y],
          ArrowUp:[x,Math.max(0,y-step)],ArrowDown:[x,Math.min(550,y+step)]};
        if(e.key===' '||e.key==='Enter')change(mark(cursor.join(',')),[]);
        else if(Object.hasOwn(arrows,e.key))move(arrows[e.key]);
        else return;
        e.preventDefault();
      }}
      onPointerDown={begin} onPointerMove={draw} onLostPointerCapture={finish}>
      <rect width="800" height="550" fill="white"/>
      <Marks strokes={strokes}/>
      <g className="pen-target" transform={`translate(${cursor[0]} ${cursor[1]})`}>
        <path stroke="white" strokeWidth="12" d="M-26 0H26M0-26V26"/><path stroke="#282443" strokeWidth="6" d="M-26 0H26M0-26V26"/>
      </g>
    </svg>
    <div className="brushes stamps">
      {tools.map((name,i)=><button key={name} aria-label={name} aria-pressed={ink!=='piaf'&&ink!=='#ffffff'&&tool===name}
        onClick={()=>{choose(name);if(ink==='piaf'||ink==='#ffffff')color('#258aed');say(name);}}>
        <svg width="29" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="3">
          <path d={['M3 28L5 20L23 2L30 9L12 27ZM5 20L12 27','M3 16a13 13 0 1 1 26 0a13 13 0 0 1-26 0','M4 4H28V28H4Z','M16 3L30 28H2Z'][i]}/>
        </svg>
      </button>)}
      <button aria-pressed={ink==='piaf'} aria-label="Tampon piaf" onClick={()=>{choose('Pinceau');color('piaf');say('Tampon piaf');}}>
        <svg width="41" viewBox="-54 -70 90 76"><Pilot x={0} y={0}/></svg>
      </button>
      <button aria-label="Gomme" title="Gomme" aria-pressed={ink==='#ffffff'} onClick={()=>{choose('Pinceau');color('#ffffff');say('Gomme');}}>
        <svg width="26" viewBox="0 0 30 30" aria-hidden="true"><path stroke="currentColor" strokeWidth="2" fill="#ff9488" d="M2 19L17 4Q19 2 21 4L28 11L13 26H9Z"/><path stroke="currentColor" strokeWidth="2" fill="white" d="M2 19L9 12L19 20L13 26H9Z"/></svg>
      </button>
    </div>
    <div className="brushes sizes">
      {[6,14,32].map((n,i)=><button key={n} aria-label={['Trait fin','Trait moyen','Gros trait'][i]} aria-pressed={size===n} onClick={()=>resize(n)}>
        <span style={{width:n,height:n}}/></button>)}
      <button aria-label="Annuler" disabled={!strokes.length} onClick={()=>change(strokes.slice(0,-1),[strokes.at(-1)!,...redo])}>↶</button>
      <button aria-label="Rétablir" disabled={!redo.length} onClick={()=>change([...strokes,redo[0]],redo.slice(1))}>↷</button>
    </div>
    <div className="story-end">
      <button className="engins-link" disabled={!strokes.length} onClick={keep}>Garder</button>
      <button className="engins-link" onClick={fresh}>{status==='Commencer une nouvelle feuille ?'?'Oui, nouvelle feuille':'Nouvelle feuille'}</button>
      <button className="engins-link" disabled={!strokes.length} onClick={download}>Télécharger</button>
    </div>
    <p role="status">{status}</p>
  </main>;
}
