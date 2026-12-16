import { createFileRoute, Link } from '@tanstack/react-router';
import { Menu } from '../components/Menu';
import { WorldArt, worlds } from '../components/WorldArt';
import { rememberCard } from '../components/worldTransition';
import { immersion } from '../kit/immersion.js';

export const Route = createFileRoute('/anglais')({ component: English });

function English(){
  return <Menu section="anglais">
    <div><a className="engins-link" href="#word-games">Mes jeux de mots ↓</a></div>
    <nav className="english-worlds" aria-label="Mondes en anglais">
      <h2>Je cherche en 3D</h2>
      <p>Écoute, trouve et répète. Touche « Indice » pour une aide en français.</p>
      <div className="stickers">
        {Object.keys(immersion).map(slug=>{
          const world=worlds.find(w=>w.to==='/'+slug)!;
          return <Link key={slug} className="world" to={world.to} hash="english" onClick={rememberCard}>
            <WorldArt world={world}/><strong>{world.title}</strong>
          </Link>;
        })}
      </div>
    </nav>
    <h2 id="word-games" tabIndex={-1}>Mes jeux de mots</h2>
  </Menu>;
}
