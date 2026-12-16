import { useEffect, useRef, useState } from 'react';
import { Pilot } from './Pilot';

const scopeUrl=()=>new URL(import.meta.env.BASE_URL,location.origin).href;
type Phase='checking'|'absent'|'loading'|'ready'|'waiting'|'unsupported'|'failed'|'missing';

export function Offline(){
  const [phase,set]=useState<Phase>('checking');
  const [percent,show]=useState(0);
  const [size,measure]=useState('');
  const [note,tell]=useState('');
  const [online,connect]=useState(true);
  const reg=useRef<ServiceWorkerRegistration|null>(null);
  const applying=useRef(false);
  const repairing=useRef(false);
  const listen=useRef<(r:ServiceWorkerRegistration)=>void>(()=>{});

  useEffect(()=>{
    if(!('serviceWorker' in navigator)||!window.isSecureContext||!import.meta.env.PROD){
      set('unsupported');return;
    }
    const sw=navigator.serviceWorker;
    const abort=new AbortController();
    const {signal}=abort;
    function connection(){connect(navigator.onLine);}
    function failed(){
      if(repairing.current){
        repairing.current=false;set('missing');
        tell('Réparation interrompue. Vérifie la connexion et la place disponible.');
        return;
      }
      set('failed');
      tell(reg.current?.active?'Mise à jour interrompue. La copie déjà installée reste disponible.':'Téléchargement interrompu. Vérifie la connexion et la place disponible.');
    }
    function check(r:ServiceWorkerRegistration){
      if(r.waiting&&r.active){set('waiting');return;}
      if(r.installing){
        const worker=r.installing;
        set('loading');
        worker.addEventListener('statechange',()=>{
          if(worker.state==='redundant'&&!r.waiting)failed();
          if(worker.state==='installed'&&r.active)set('waiting');
        },{signal});
      }else if(r.active)r.active.postMessage('bidule-check');
    }
    listen.current=r=>{
      if(signal.aborted)return;
      if(reg.current!==r){
        reg.current=r;
        r.addEventListener('updatefound',()=>check(r),{signal});
      }
      check(r);
    };
    function receive(event:MessageEvent){
      const data=event.data;
      if(!data?.type?.startsWith?.('bidule-'))return;
      if(data.bytes)measure((data.bytes/1000000).toLocaleString('fr-FR',{maximumFractionDigits:1})+' Mo');
      if(data.type==='bidule-progress'){
        if(!repairing.current&&event.source instanceof ServiceWorker&&event.source.state!=='installing')return;
        set('loading');show(Math.floor(data.completed*100/data.total));
      }
      if(data.type==='bidule-failed')failed();
      if(data.type==='bidule-ready'){
        if(applying.current){location.reload();return;}
        repairing.current=false;set('ready');tell('');
      }
      if(data.type==='bidule-complete'&&!reg.current?.installing&&!reg.current?.waiting)set('ready');
      if(data.type==='bidule-missing')set('missing');
      if(data.type==='bidule-close-tabs'){
        applying.current=false;set('waiting');
        tell('Ferme les autres onglets de Bidule avant d’appliquer la mise à jour.');
      }
    }
    sw.addEventListener('message',receive,{signal});
    connection();
    window.addEventListener('online',connection,{signal});
    window.addEventListener('offline',connection,{signal});
    sw.getRegistration(scopeUrl()).then(r=>{
      if(signal.aborted)return;
      if(r?.scope===scopeUrl())listen.current(r);
      else set('absent');
    }).catch(()=>set('unsupported'));
    return ()=>abort.abort();
  },[]);

  // Installation and progress notifications use different browser task queues.
  // Reconcile the UI with the registration even after a tab resumes from sleep.
  useEffect(()=>{
    if(phase!=='loading')return;
    const poll=window.setInterval(()=>{
      const r=reg.current;
      if(r?.waiting&&r.active)set('waiting');
      else if(r?.active&&!r.installing&&!repairing.current)r.active.postMessage('bidule-check');
    },1200);
    return ()=>window.clearInterval(poll);
  },[phase]);

  async function prepare(){
    show(0);tell('');
    const r=reg.current;
    try{
      if(phase==='waiting'&&r?.waiting){
        applying.current=true;set('checking');
        r.waiting.postMessage('bidule-apply');
      }else if(r?.active){
        set('checking');
        await r.update();
        if(phase==='missing'&&!r.installing&&!r.waiting){
          repairing.current=true;
          set('loading');
          r.active.postMessage('bidule-repair');
        }else{
          listen.current(r);
          if(!r.installing&&!r.waiting)tell('Aucune nouvelle version détectée.');
        }
      }else{
        set('loading');
        const registration=await navigator.serviceWorker.register(scopeUrl()+'sw.js',{scope:scopeUrl(),updateViaCache:'none'});
        listen.current(registration);
      }
    }catch{
      applying.current=false;
      set(phase==='missing'?'missing':r?.active?'ready':'failed');
      tell('Connexion impossible. Réessaie quand le réseau sera disponible.');
    }
  }
  const busy=phase==='checking'||phase==='loading';
  const label={checking:'Vérification…',absent:'À télécharger',loading:'Téléchargement · '+percent+' %',
    ready:'Disponible hors connexion',waiting:'Nouvelle version prête',unsupported:'Mode indisponible ici',
    failed:'Téléchargement interrompu',missing:'Copie locale incomplète'}[phase];
  return <section className="settings offline-pack" data-state={phase}>
    <h2>Jouer sans Internet</h2>
    <div className="offline-state" role="status">
      <svg viewBox="0 0 116 96" aria-hidden="true"><Pilot x={57} y={84} gesture={phase==='ready'?'cheer':'point'} outfit="garden"/></svg>
      <div>{label}{size&&<span>Taille · {size}</span>}</div>
    </div>
    {phase==='loading'&&<progress value={percent} max="100" aria-label="Téléchargement de Bidule"/>}
    {phase!=='unsupported'&&!busy&&<button className="engins-link" disabled={!online&&phase!=='waiting'} onClick={prepare}>
      {phase==='waiting'?'Appliquer et recharger':phase==='ready'?'Vérifier les mises à jour':phase==='missing'?'Réparer la copie':phase==='failed'?'Réessayer':'Télécharger Bidule'}
    </button>}
    {note&&<small role="status">{note}</small>}
    <small>{phase==='unsupported'?'Ce navigateur doit autoriser le stockage hors connexion sur le site sécurisé.':
      !online?'Cet appareil est hors ligne. Les voix disponibles dépendent de l’appareil.':
      'Tous les mondes, les jeux, les histoires et les fiches sont inclus. Les voix dépendent de l’appareil. Les liens externes nécessitent Internet.'}</small>
    <small>La copie est commune à tous les profils de ce navigateur. Pense à sauvegarder les carnets avant d’effacer les données du site.</small>
  </section>;
}
