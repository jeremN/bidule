import { useState, useCallback } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { WorldStage } from '../components/WorldStage';

function DinoStage() {
  const [zone, setZone] = useState<string | null>(null);
  const load = useCallback(async () => {
    const { prehistoric } = await import('../worlds/dinosaures.js');
    return { default: prehistoric(zone ?? 'vallee') };
  }, [zone]);
  return <WorldStage key={zone ?? 'start'} load={load} onDestination={setZone} skipStart={zone !== null} />;
}

export const Route = createFileRoute('/dinosaures')({
  head: () => ({ meta: [{ title: 'Bidule · Les dinosaures' }] }),
  component: DinoStage,
});
