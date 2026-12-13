import { createFileRoute } from '@tanstack/react-router';
import { SpaceStage } from '../components/SpaceStage';

export const Route = createFileRoute('/espace')({
  head: () => ({ meta: [{ title: 'Bidule · La base spatiale' }] }),
  component: () => <SpaceStage initial="base" />
});
