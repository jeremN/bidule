import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/jouets.js');

export const Route = createFileRoute('/jouets')({
  head: () => ({ meta: [{ title: 'Bidule · La fabrique de jouets' }] }),
  component: () => <WorldStage load={load} />
});
