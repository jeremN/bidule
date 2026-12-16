import { createFileRoute, Link } from '@tanstack/react-router';
import { books } from '../components/stories';
import { Reader } from '../components/Reader';

export const Route = createFileRoute('/livre/$id')({component: Book});

function Book() {
  const {id} = Route.useParams();
  const story = books.find(s=>s.id === id);
  return story ? <Reader key={story.id} story={story}/> : <Link to="/lire">Mes histoires</Link>;
}
