import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/musique.js');

export const Route = createFileRoute('/musique')({
  head: () => ({ meta: [{ title: 'Bidule · La musique' }] }),
  component: () => <WorldStage load={load} />
});
