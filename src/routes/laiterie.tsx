import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/laiterie.js');

export const Route = createFileRoute('/laiterie')({
  head: () => ({ meta: [{ title: 'Bidule · La laiterie' }] }),
  component: () => <WorldStage load={load} />
});
