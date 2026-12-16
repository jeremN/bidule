import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/marche.js');

export const Route = createFileRoute('/marche')({
  head: () => ({ meta: [{ title: 'Bidule · Le marché' }] }),
  component: () => <WorldStage load={load} />
});
