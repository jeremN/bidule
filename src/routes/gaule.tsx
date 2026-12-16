import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/gaule.js');

export const Route = createFileRoute('/gaule')({
  head: () => ({ meta: [{ title: 'Bidule · La Gaule romaine' }] }),
  component: () => <WorldStage load={load} />
});
