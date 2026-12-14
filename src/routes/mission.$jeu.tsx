import { createFileRoute, Link } from '@tanstack/react-router';
import { games, type Game } from '../components/progress';
import { Count, English, Memory } from '../components/Games';
import { Workshop, Puzzle } from '../components/Workshop';

export const Route = createFileRoute('/mission/$jeu')({ component: Mission });

function Mission() {
  const id = Route.useParams().jeu as Game;
  if (!games.includes(id)) return <Link to="/">Retour à l’accueil</Link>;
  if (id === 'memory') return <Memory/>;
  if (id === 'count') return <Count/>;
  if (id === 'weather') return <English/>;
  if (id === 'puzzle') return <Puzzle/>;
  return <Workshop key={id} game={id}/>;
}
