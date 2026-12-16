import { useEffect, useRef, useState } from 'react';
import { encodeBackup, parseBackup, sizeLimit, totals } from './backup';
import { canSwap, games, installBook, profiles, snapshot, swapBooks } from './progress';

type Preview=ReturnType<typeof parseBackup>;
export function Backups({changed}:{changed:()=>void}){
  const [book,preview]=useState<Preview>();
  const [swap,confirmSwap]=useState(false);
  const [undo,allowSwap]=useState(false);
  const [error,warn]=useState('');
  const [message,tell]=useState('');
  const [busy,wait]=useState(false);
  const input=useRef<HTMLInputElement>(null);
  useEffect(()=>allowSwap(canSwap()),[]);

  function download(){
    warn('');tell('');
    try{
      const data=encodeBackup(snapshot(),games);
      const url=URL.createObjectURL(new Blob([data],{type:'application/json'}));
      const link=document.createElement('a');
      link.href=url;
      link.download='bidule-'+(profiles().find(p=>p.active)!.id+1)+'-'+new Date().toISOString().slice(0,10)+'.json';
      document.body.append(link);
      link.click();link.remove();
      window.setTimeout(()=>URL.revokeObjectURL(url),30000);
      tell('Téléchargement demandé. Garde le fichier dans un endroit privé.');
    }catch{warn('Impossible de préparer le fichier. Vérifie que le carnet est accessible dans ce navigateur.');}
  }
  async function inspect(file:File){
    wait(true);warn('');tell('');preview(undefined);
    try{
      if(file.size>sizeLimit)throw Error();
      preview(parseBackup(await file.text(),games));
    }catch{warn('Fichier illisible, incomplet ou incompatible. Choisis une sauvegarde Bidule de 16 Mo maximum. Le carnet reste inchangé.');}
    finally{wait(false);}
  }
  function apply(){
    try{
      if(book)installBook(book.entries);
      else if(swap)swapBooks();
      else return;
    }catch{
      warn('Impossible de restaurer le carnet. Vérifie la place disponible et les autorisations du navigateur.');
      return;
    }
    changed();
  }
  return <section className="settings backup">
    <h2>Sauvegarde du carnet</h2>
    <div>Le fichier contient les réglages, le surnom éventuel, les progrès, les visites, les créations et les brouillons du joueur sélectionné.</div>
    <div className="backup-actions">
      <button className="engins-link" onClick={download}>Télécharger le carnet</button>
      <input hidden ref={input} type="file" accept=".json,application/json" aria-label="Fichier de sauvegarde"
        onChange={e=>{
          const file=e.target.files?.[0];
          e.target.value='';
          if(file)void inspect(file);
        }}/>
      {!book&&!swap&&<>
        <button className="engins-link" disabled={busy} onClick={()=>input.current?.click()}>Ouvrir un fichier</button>
        {undo&&<button className="engins-link" disabled={busy} onClick={()=>{confirmSwap(true);warn('');tell('');}}>Version précédente</button>}
      </>}
    </div>
    {(book||swap)&&<div className="backup-preview">
      {book&&<>
        <h3>Aperçu du fichier</h3>
        <div>{book.entries.firstName?.trim()||'Sans surnom'} · {new Date(book.date).toLocaleDateString('fr-FR')}</div>
        <dl>{totals(book.entries,games).map(([label,n])=><div key={label}><dt>{label}</dt><dd>{n}</dd></div>)}</dl>
      </>}
      <div>{book?'Ce fichier remplacera':'La version précédente remplacera'} le carnet de <strong>{profiles().find(p=>p.active)?.name}</strong>, y compris les réglages. Le carnet actuel deviendra la version précédente. Les autres profils resteront inchangés.</div>
      <div className="backup-actions">
        <button className="engins-link" onClick={()=>{confirmSwap(false);preview(undefined);warn('');}}>Annuler</button>
        <button className="engins-link" onClick={apply}>{book?'Restaurer ce fichier':'Revenir à cette version'}</button>
      </div>
    </div>}
    {error&&<small role="alert">{error}</small>}
    <div role="status">{busy?'Vérification du fichier…':message}</div>
  </section>;
}
