import { useEffect, useState } from 'react';
import { avatars, chooseProfile, profiles } from './progress';
import { Portrait } from './TaleArt';
import { say } from './Activity';

export function Profiles({changed,name}:{changed?:()=>void;name?:string}){
  const [list,set]=useState<ReturnType<typeof profiles>>();
  const [adding,show]=useState(false);
  const [error,warn]=useState(false);
  useEffect(()=>{
    const refresh=()=>set(profiles());
    refresh();
    window.addEventListener('storage',refresh);
    return ()=>window.removeEventListener('storage',refresh);
  },[]);
  if(!list||(!changed&&list.length<2))return null;
  const available=avatars.map((_,i)=>i).filter(i=>!list.some(p=>p.id===i));
  function pick(id:number,label:string,create=false){
    if(!chooseProfile(id,create)){warn(true);set(profiles());return;}
    warn(false);
    set(profiles());
    say(label);
    changed?.();
  }
  const alert=<p role="alert">Impossible d’enregistrer le profil. Vérifiez le stockage du navigateur.</p>;
  if(!list.length)return <section className="settings">{alert}</section>;
  return <section className={changed?'settings profile-panel':'home-profiles'}>
    <h2>{changed?'Profils de la famille':'Qui joue ?'}</h2>
    <div className="profile-row">
      {list.map(p=>{
        const label=p.active&&name!==undefined?name.trim()||avatars[p.id]:p.name;
        return <button key={p.id} aria-pressed={p.active} onClick={()=>p.active?say(label):pick(p.id,label)}
          aria-label={label===avatars[p.id]?label:label+' · '+avatars[p.id]}>
          <Portrait id={p.id}/><span>{label}</span>
        </button>;
      })}
    </div>
    {changed&&<>
      {available.length>0&&<button className="engins-link" aria-expanded={adding}
        onClick={()=>show(!adding)}>{adding?'Annuler':'+ Ajouter un profil'}</button>}
      {adding&&available.length>0&&<>
        <h3>Choisis un personnage pour le nouveau carnet</h3>
        <div className="profile-row">
          {available.map(id=><button key={id} onClick={()=>pick(id,avatars[id],true)}>
            <Portrait id={id}/><span>{avatars[id]}</span>
          </button>)}
        </div>
      </>}
      <small>Chaque personnage a son carnet et ses réglages dans ce navigateur. Le piaf conserve les parties déjà jouées. Pour changer de joueur, touche son personnage ici ou à l’accueil.</small>
    </>}
    {error&&alert}
  </section>;
}
