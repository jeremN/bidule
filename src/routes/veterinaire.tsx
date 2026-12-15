import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/veterinaire.js');

export const Route = createFileRoute('/veterinaire')({
  head: () => ({ meta: [{ title: 'Bidule · Chez le vétérinaire' }] }),
  component: () => <WorldStage load={load} />
});
