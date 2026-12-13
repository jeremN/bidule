import { useState, useCallback } from 'react';
import { WorldStage } from './WorldStage';

export function SpaceStage({ initial }: { initial: 'base' | 'orbit' | 'explore' }) {
  const [zone, setZone] = useState<string | null>(null);
  const load = useCallback(async () => {
    const { spaceWorld } = await import('../worlds/espace.js');
    return { default: spaceWorld(zone ?? initial) };
  }, [zone, initial]);

  return <WorldStage key={zone ?? 'start'} load={load} onDestination={setZone} skipStart={zone !== null} />;
}
