import { Offline } from '../components/Offline';
import { Backups } from '../components/Backups';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Profiles } from '../components/Profiles';
import { Cycle } from '../components/Cycle';
import { read, save, skills, games, progress } from '../components/progress';

export const Route = createFileRoute('/parents')({ component: Parents });

function Parents(){
  const [generation,reset]=useState(0);
  const [restored,notify]=useState(false);
  return <ParentReport key={generation} restored={restored} changed={(done=false)=>{notify(done);reset(n=>n+1);}}/>;
}

function ParentReport({changed,restored}:{changed:(done?:boolean)=>void;restored:boolean}) {
  const [report, refresh] = useState<ReturnType<typeof progress>[]>([]);
  const [settings, update] = useState<Record<string,string>>({});
  const [error, failed] = useState(false);
  useEffect(() => {
    refresh(games.map(progress));
    update(Object.fromEntries(['voice','pairs','level','firstName','grade'].map(k => [k, read(k) || ''])));
  }, []);
  function change(key: string, value: string) {
    failed(!save(key,value));
    update({...settings,[key]:value});
    if (key === 'voice') window.speechSynthesis?.cancel();
  }
  return <main className="hub activity">
    <Link to="/" className="engins-link">‹ Accueil</Link>
    <h1>Espace parents</h1>
    {restored&&<p role="status">Carnet restauré. <Link to="/carnet">Ouvrir le carnet →</Link></p>}
    <Profiles changed={changed} name={settings.firstName}/>
    <Offline/>
    <section className="settings">
      <h2>Réglages · Maternelle</h2>
      <label>Prénom ou surnom<input className="first-name" type="text" autoComplete="off" spellCheck={false}
        maxLength={32} placeholder="PIAF" value={settings.firstName || ''}
        onChange={e=>change('firstName',e.target.value)}/></label>
      <small>Facultatif pour « Mes lettres ». Les trois premières lettres latines sont utilisées, ou cinq en défi. Efface le champ pour revenir à PIAF. Le prénom reste dans ce navigateur.</small>
      <label>Voix des activités et des histoires<input type="checkbox" checked={settings.voice !== 'off'}
        onChange={e => change('voice',e.target.checked ? 'on' : 'off')}/></label>
      <label>Difficulté<select value={settings.level || 'auto'} onChange={e => change('level',e.target.value)}>
        <option value="auto">Automatique</option><option value="easy">Découverte</option><option value="plus">Défi</option>
      </select></label>
      <label>Jeu des paires<select value={settings.pairs || 'auto'} onChange={e => change('pairs',e.target.value)}>
        <option value="auto">Selon le niveau</option><option value="2">2 paires</option><option value="3">3 paires</option>
      </select></label>
      <small>En mode automatique, deux parties de suite sans aide ni erreur augmentent la difficulté. Le jeu des paires autorise quelques essais. Le comptage et la météo gardent trois choix. Le tracé se resserre en mode défi. Pour l’eau, seule l’observation compte, quelle que soit la prédiction.</small>
      {error && <small role="alert">Enregistrement indisponible sur cet appareil.</small>}
    </section>
    <section className="settings">
      <h2>Suggestions du carnet</h2>
      <label>Découvertes<select value={settings.grade||'auto'} onChange={e=>change('grade',e.target.value)}>
        <option value="auto">Automatique</option><option value="apprendre">Petite section</option>
        <option value="moyenne">Moyenne section</option><option value="grande">Grande section</option>
      </select></label>
      <small>En automatique, le carnet propose un jeu inédit dans la dernière section de maternelle jouée, ou en petite section pour commencer. Les thèmes choisis par l’enfant passent en premier. Sans favoris, le carnet tient compte des jeux et des mondes visités depuis sept jours.</small>
      <small>Pour les révisions, les échéances les plus anciennes passent en premier. À nombre de jours de retard égal, on privilégie les parties avec aide ou erreur, puis les thèmes préférés. Les autres activités restent accessibles.</small>
      <Link className="engins-link" to="/carnet">Choisir les thèmes →</Link>
    </section>
    <section className="settings">
      <h2>Jouer hors écran</h2>
      <p>Six fiches à faire ensemble, avec une variante par section de maternelle. À lire, écouter ou imprimer.</p>
      <Link className="engins-link" to="/famille">Fiches en famille →</Link>
    </section>
    <Backups changed={()=>{changed(true);window.scrollTo(0,0);}}/>
    <Cycle/>
    <section className="settings">
      <h2>À imprimer · Grande section</h2>
      <p>Deux feuilles A4 pour tracer huit lettres et résoudre trois problèmes avec des objets.</p>
      <Link className="engins-link" to="/feuilles-gs">Écriture et calcul →</Link>
    </section>
    <section className="settings">
      <h2>Notions travaillées</h2>
      <small>Parties terminées et suggestions de révision à 1, 3 ou 7 jours. Ces repères ne mesurent pas la maîtrise.</small>
      {report.map(({count,due},i) => {
        const id = games[i];
        return <article key={id}>
          <Link to="/mission/$jeu" params={{jeu:id}}>{skills[id][1]}{skills[id][0]==='moyenne'?' · MS':skills[id][0]==='grande'?' · GS':''}</Link>
          <strong>{count} partie{count === 1 ? '' : 's'}</strong>
          <small>{skills[id][2]}</small>
          {due > 0 && <small>{due <= Date.now() ? 'À revoir' : 'À revoir dès le ' + new Date(due).toLocaleDateString('fr-FR')}</small>}
        </article>;
      })}
      <small>Réglages et compteurs enregistrés dans ce navigateur uniquement. Les voix dépendent de ton appareil.</small>
    </section>
  </main>;
}
