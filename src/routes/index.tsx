import { createFileRoute, Link } from '@tanstack/react-router';
import { WorldArt, worlds } from '../components/WorldArt';
import { Profiles } from '../components/Profiles';
import { Flight } from '../components/Pilot';
import { say } from '../components/Activity';

export const Route = createFileRoute('/')({ component: Home });

const doors = [
  ['/explorer', 'J’explore', '/dinosaures', 'Mondes et engins'],
  ['/jouer', 'Je joue', '/jouets', 'Paires et puzzles'],
  ['/apprendre', 'J’apprends', '/ferme', 'Mots, maths et sciences'],
  ['/anglais', 'Je parle', '/meteo', 'Mes mots en anglais'],
  ['/lire', 'Je lis', '/espace', 'Histoires à choisir'],
  ['/ateliers', 'Je crée', '/musique', 'Dessin, musique et construction'],
] as const;

function Home() {
  return <main className="hub welcome">
    <header>
      <h1><Flight /><span>Bi</span>dule</h1>
      <p className="lead">Qu’est-ce qu’on fait aujourd’hui ?</p>
    </header>
    <Profiles/>
    <nav className="doors" aria-label="Activités">
      {doors.map(([to, label, scene, subtitle]) =>
        <Link key={to} to={to} className="world" onClick={() => say(label)}>
          <WorldArt world={worlds.find(w => w.to === scene)!} eager />
          <div className="world-title">
            <div><h2>{label}</h2><small>{subtitle}</small></div>
            <b aria-hidden="true" />
          </div>
        </Link>)}
    </nav>
    <footer>
      <Link className="engins-link" to="/carnet" onClick={() => say('Mon carnet')}>Mon carnet</Link>
      <Link className="engins-link" to="/engins">Piloter les engins →</Link>
      <Link to="/parents">Espace parents</Link></footer>
  </main>;
}
