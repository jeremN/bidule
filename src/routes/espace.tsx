import { useState, useCallback } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

function Space() {
  const [zone, setZone] = useState<string | null>(null);
  const load = useCallback(async () => {
    const { spaceWorld } = await import('../worlds/espace.js');
    return { default: spaceWorld(zone ?? 'base') };
  }, [zone]);

  return <WorldStage key={zone ?? 'start'} load={load} onDestination={setZone} skipStart={zone !== null} />;
}

export const Route = createFileRoute('/espace')({
  head: () => ({ meta: [{ title: "Bidule · L'Espace" }] }),
  component: Space
});
