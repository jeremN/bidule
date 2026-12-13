import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/maison.js');

export const Route = createFileRoute('/maison')({
  head: () => ({ meta: [{ title: 'Bidule · La maison' }] }),
  component: () => <WorldStage load={load} />
});
