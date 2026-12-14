import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { read, save, titles } from '../components/Activity';

export const Route = createFileRoute('/parents')({ component: Parents });

function Parents() {
  const [settings, update] = useState<Record<string,string>>({});
  const [error, failed] = useState(false);
  useEffect(() => {
    update(Object.fromEntries(['voice','pairs',...Object.keys(titles)].map(k => [k, read(k) || ''])));
  }, []);
  function change(key: string, value: string) {
    failed(!save(key,value));
    update({...settings,[key]:value});
    if (key === 'voice') window.speechSynthesis?.cancel();
  }
  return <main className="hub activity">
    <Link to="/" className="engins-link">‹ Accueil</Link>
    <h1>Espace parents</h1>
    <section className="settings">
      <h2>Premiers jeux · Petite section</h2>
      <label>Voix des activités<input type="checkbox" checked={settings.voice !== 'off'}
        onChange={e => change('voice',e.target.checked ? 'on' : 'off')}/></label>
      <label>Jeu des paires<select value={settings.pairs || '2'} onChange={e => change('pairs',e.target.value)}>
        <option value="2">2 paires</option><option value="3">3 paires</option>
      </select></label>
      <h2>Parties terminées</h2>
      {Object.entries(titles).map(([id,title]) => <p key={id}>{title}<strong>{settings[id] || 0}</strong></p>)}
      <small>{error ? 'Enregistrement indisponible sur cet appareil.' : 'Réglages et compteurs enregistrés dans ce navigateur uniquement. Les voix dépendent de ton appareil.'}</small>
    </section>
  </main>;
}
