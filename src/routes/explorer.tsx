import { rememberCard } from '../components/worldTransition';
import { WorldArt, worlds } from '../components/WorldArt';
import { Flight } from '../components/Pilot';
import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/explorer')({
  component: Explorer
});

function Explorer() {
  return (
    <main className="hub">
      <Link className="engins-link" to="/">‹ Accueil</Link>
      <header>
        <h1><Flight />J’explore</h1>
        <p className="lead">Choisis un monde et fais marcher les machines en 3D !</p>
        <Link className="engins-link" to="/engins">Piloter les engins →</Link>
      </header>
      <section className="worlds" aria-label="Les mondes">
        {worlds.map((w) => (
          <Link key={w.to} to={w.to} className="world" onClick={rememberCard}>
            <WorldArt world={w} />
            <div className="world-title"><h2>{w.title}</h2><b aria-hidden="true"></b></div>
            <p>{w.text}</p>
          </Link>
        ))}
      </section>
      <footer>
        Fait à la maison. Code sur <a href="https://github.com/jeremN/bidule">GitHub</a>.
      </footer>
    </main>
  );
}
