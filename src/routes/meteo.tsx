import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

const load = () => import('../worlds/meteo.js');

export const Route = createFileRoute('/meteo')({
  head: () => ({ meta: [{ title: 'Bidule · La météo' }] }),
  component: () => <WorldStage load={load} />
});
