import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/hopital.js');

export const Route = createFileRoute('/hopital')({
  head: () => ({ meta: [{ title: 'Bidule · L’hôpital' }] }),
  component: () => <WorldStage load={load} />
});
