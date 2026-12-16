import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/ecole.js');

export const Route = createFileRoute('/ecole')({
  head: () => ({ meta: [{ title: 'Bidule · L’école' }] }),
  component: () => <WorldStage load={load} />
});
