import { createFileRoute } from '@tanstack/react-router';
import { SpaceStage } from '../components/SpaceStage';

export const Route = createFileRoute('/lune-mars')({
  head: () => ({ meta: [{ title: 'Bidule · La Lune et Mars' }] }),
  component: () => <SpaceStage initial="explore" />
});
