import { useState, useCallback } from 'react';
import { WorldStage } from './WorldStage';

export function SpaceStage({ initial }: { initial: 'base' | 'orbit' | 'explore' }) {
  const [zone, setZone] = useState<string | null>(null);
  const load = useCallback(async () => {
    const { spaceWorld } = await import('../worlds/espace.js');
    return { default: spaceWorld(zone ?? initial) };
  }, [zone, initial]);

  const active = zone ?? initial;
  const visitPath = active === 'base' ? '/espace' : active === 'orbit' ? '/orbite' : '/lune-mars';
  return <WorldStage visitPath={visitPath} key={zone ?? 'start'} load={load} onDestination={setZone} skipStart={zone !== null} />;
}
