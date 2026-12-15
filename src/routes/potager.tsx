import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/potager.js');

export const Route = createFileRoute('/potager')({
  head: () => ({ meta: [{ title: 'Bidule · Le potager' }] }),
  component: () => <WorldStage load={load} />
});
