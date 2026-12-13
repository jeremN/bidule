import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/boulangerie.js');

export const Route = createFileRoute('/boulangerie')({
  head: () => ({ meta: [{ title: 'Bidule · La boulangerie' }] }),
  component: () => <WorldStage load={load} />
});
