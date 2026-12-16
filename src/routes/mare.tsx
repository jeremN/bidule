import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/mare.js');

export const Route = createFileRoute('/mare')({
  head: () => ({ meta: [{ title: 'Bidule · La mare' }] }),
  component: () => <WorldStage load={load} />
});
