import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/aquarium.js');

export const Route = createFileRoute('/aquarium')({
  head: () => ({ meta: [{ title: 'Bidule · L’aquarium' }] }),
  component: () => <WorldStage load={load} />
});
