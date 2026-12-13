import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/eau.js');

export const Route = createFileRoute('/eau')({
  head: () => ({ meta: [{ title: 'Bidule · Le circuit de l’eau' }] }),
  component: () => <WorldStage load={load} />
});
