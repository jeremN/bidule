import { createFileRoute, Link } from '@tanstack/react-router';
import { games, type Game } from '../components/progress';
import { Count, English, Memory } from '../components/Games';
import { Listen, isListening } from '../components/Listen';
import { Living } from '../components/Living';
import { Manipulate } from '../components/Manipulate';
import { Observation } from '../components/Observation';
import { Sort } from '../components/Sort';
import { Guided } from '../components/Guided';
import { Letters } from '../components/Letters';
import { Build } from '../components/Build';
import { Body } from '../components/Body';
import { Addition } from '../components/Addition';
import { Compare } from '../components/Compare';
import { Collections } from '../components/Collections';
import { Sequence } from '../components/Sequence';
import { Echo } from '../components/Echo';
import { Trace } from '../components/Trace';
import { Water } from '../components/Water';
import { Workshop, Puzzle } from '../components/Workshop';

export const Route = createFileRoute('/mission/$jeu')({ component: Mission });

function Mission() {
  const id = Route.useParams().jeu as Game;
  if (!games.includes(id)) return <Link to="/">Retour à l’accueil</Link>;
  if (id === 'socks' || id === 'rows') return <Collections key={id} game={id}/>;
  if (id === 'echo') return <Echo/>;
  if (id === 'living') return <Living/>;
  if (id === 'memory') return <Memory/>;
  if (id === 'sort') return <Sort/>;
  if (id === 'guided') return <Guided/>;
  if (id === 'letters') return <Letters/>;
  if (id === 'build') return <Build/>;
  if (id === 'body') return <Body/>;
  if (id === 'add') return <Addition/>;
  if (id === 'compare') return <Compare/>;
  if (id === 'count') return <Count/>;
  if (id === 'weather') return <English/>;
  if (id === 'puzzle') return <Puzzle/>;
  if (isListening(id)) return <Listen key={id} game={id}/>;
  if (id === 'basket' || id === 'snack' || id === 'height' || id === 'train') return <Manipulate key={id} game={id}/>;
  if (id === 'missing' || id === 'shadow') return <Observation key={id} game={id}/>;
  if (id === 'sequence' || id === 'episodes') return <Sequence key={id} game={id}/>;
  if (id === 'trace' || id === 'arches' || id === 'loops') return <Trace key={id} game={id}/>;
  if (id === 'water') return <Water/>;
  return <Workshop key={id} game={id}/>;
}
