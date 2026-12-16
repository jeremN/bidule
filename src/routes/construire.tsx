import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { BlockScene, Piece } from '../components/BlockScene';
import { cellAt, colors, edit, emptyBoard, models, names, shapes, turned, validBoard, type Board } from '../components/buildingKit';
import { read, save } from '../components/progress';
import { say } from '../components/Activity';
import { Replay, useAtlasVoice } from '../components/Atlas';

export const Route=createFileRoute('/construire')({
  head:()=>({meta:[{title:'Bidule · Mes constructions'}]}),
  validateSearch:(s:Record<string,unknown>):{modele?:string}=>
    typeof s.modele==='string'&&/^blocks-\d+$/.test(s.modele)?{modele:s.modele}:{},
  component:Workshop
});

function Workshop(){
  const {modele}=Route.useSearch();
  return <Build key={modele||'new'} id={modele}/>;
}

const hint='Choisis une pièce. Touche une case pour la poser. Touche encore pour empiler !';
function Build({id}:{id?:string}){
  useAtlasVoice();
  const navigate=useNavigate();
  const draft='bricks.'+(id||'new');
  const [board,show]=useState(emptyBoard);
  const [past,history]=useState<Board[]>([]);
  const [future,redo]=useState<Board[]>([]);
  const [turn,rotate]=useState(0);
  const [flat,topView]=useState(false);
  const [color,tint]=useState(0);
  const [shape,pick]=useState(0);
  const [status,tell]=useState('');
  const [ready,enable]=useState(false);
  useEffect(()=>{
    const saved=models(read('builds')).find(m=>m.id===id);
    let initial=saved?.board||emptyBoard();
    try{
      const data=JSON.parse(read(draft)||'null');
      if(validBoard(data))initial=data;
    }catch{/* Keep the saved model. */}
    show(initial);enable(true);say(hint);
  },[draft,id]);

  function message(text:string){tell(text);say(text);}
  function change(next:Board,previous:Board[],later:Board[]){
    history(previous.slice(-80));redo(later);show(next);
    if(save(draft,JSON.stringify(next)))tell('');
    else message('Mémoire pleine. Ton changement reste sur cette page.');
  }
  function place(cell:number){
    if(!ready)return;
    const next=edit(board,cell,shape===-1?null:turned(shape*6+color,turn));
    if(typeof next==='string'){message(next);return;}
    change(next,[...past,board],[]);
  }
  function keep(){
    const key=id||'blocks-'+Date.now();
    const others=models(read('builds')).filter(m=>m.id!==key);
    if(!save('builds',JSON.stringify([{id:key,board},...others]))){
      message('Mémoire pleine. Impossible de garder cette construction.');return;
    }
    save(draft,'null');
    if(!id)navigate({to:'/construire',search:{modele:key},replace:true});
    else message('Construction gardée !');
  }
  const count=board.flat().length;
  return <main className="hub studio builder">
    <nav className="game-nav"><Link className="engins-link" to="/ateliers">‹ Ateliers</Link>
      <Link to="/carnet" className="engins-link">Mon carnet</Link></nav>
    <h1>Je construis <Replay text={hint}/></h1>
    <div className="block-workbench">
      <div>
        <div className="block-view">
          {flat?<div className="block-plan">{board.map((_,slot)=>{
            const cell=cellAt(slot,turn),stack=board[cell],last=stack.at(-1);
            return <button key={cell} data-slot={slot} aria-label={'Case '+(slot+1)+', hauteur '+stack.length} onClick={()=>place(cell)}>
              {last===undefined?'+':<><svg viewBox="-55 -55 110 110" aria-hidden="true"><Piece piece={turned(last,turn)}/></svg><b>{stack.length}</b></>}
            </button>;
          })}</div>:<BlockScene board={board} turn={turn} onPlace={place}/>}
        </div>
        <div className="block-tools">
          <button aria-label="Tourner à gauche" onClick={()=>rotate((turn+3)%4)}>↶</button>
          <button aria-pressed={flat} onClick={()=>topView(!flat)}>{flat?'Voir en 3D':'Vue du dessus'}</button>
          <button aria-label="Tourner à droite" onClick={()=>rotate((turn+1)%4)}>↷</button>
        </div>
      </div>
      <div>
        <div className="block-tools bricks">{shapes.map((name,i)=>
          <button key={name} aria-label={name} aria-pressed={shape===i} onClick={()=>{pick(i);message(name);}}>
            <svg viewBox="-55 -55 110 110" aria-hidden="true"><Piece piece={i*6+color}/></svg>
          </button>)}</div>
        <div className="paints">{colors.map((paint,i)=>
          <button key={paint} aria-label={names[i]} aria-pressed={i===color} style={{background:paint}}
            onClick={()=>{tint(i);if(shape===-1)pick(0);message(names[i]);}}/>)}</div>
        <div className="block-tools">
          <button aria-pressed={shape===-1} onClick={()=>{pick(-1);message('Touche la pièce à enlever.');}}>Retirer</button>
          <button disabled={!past.length} onClick={()=>change(past.at(-1)!,past.slice(0,-1),[board,...future])}>Annuler</button>
          <button disabled={!future.length} onClick={()=>change(future[0],[...past,board],future.slice(1))}>Refaire</button>
        </div>
        <p role="status">{status||(count?count+(count>1?' pièces':' pièce'):'Touche une case pour commencer !')}</p>
        <div className="story-end">
          <button className="engins-link" disabled={!count} onClick={keep}>Garder</button>
          {id?<Link className="engins-link" to="/construire" search={{}}>Nouvelle construction</Link>:
            <button className="engins-link" disabled={!count} onClick={()=>change(emptyBoard(),[...past,board],[])}>Tout retirer</button>}
        </div>
        {id&&<p>Ta construction est dans le carnet. « Garder » enregistre tes changements.</p>}
      </div>
    </div>
  </main>;
}
