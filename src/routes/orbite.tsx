import { createFileRoute } from '@tanstack/react-router';
import { SpaceStage } from '../components/SpaceStage';

export const Route = createFileRoute('/orbite')({
  head: () => ({ meta: [{ title: 'Bidule · En orbite' }] }),
  component: () => <SpaceStage initial="orbit" />
});
