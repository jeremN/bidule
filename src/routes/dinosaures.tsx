import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/dinosaures.js');

export const Route = createFileRoute('/dinosaures')({
  head: () => ({ meta: [{ title: 'Bidule · Les dinosaures' }] }),
  component: () => <WorldStage load={load} />,
});
