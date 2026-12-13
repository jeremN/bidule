import { useEffect, useRef, useState } from 'react';
import { WorldArt, worlds } from './WorldArt';
import { Link, useLocation, useNavigate } from '@tanstack/react-router';

type WorldModule = { default: unknown };

/**
 * Mounts a 3D world. The engine (three.js + canvas textures) only exists in the browser,
 * so it is loaded lazily inside the effect and never runs during prerendering.
 */
export function WorldStage({ load }: { load: () => Promise<WorldModule> }) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const path = useLocation({ select: location => location.pathname.replace(/\/$/, '') });
  const world = worlds.find(w => w.to === path);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error' | 'unavailable'>('loading');

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    document.documentElement.classList.add('in-world');
    // Give the browser a paint before synchronous geometry construction, even on a cache hit.
    let frame = 0;
    const painted = new Promise<void>(resolve => {
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => resolve()); });
    });
    Promise.all([import('../kit/stage.js'), load(), painted]).then(([{ createStage }, module]) => {
      if (cancelled || !ref.current) return;
      dispose = createStage(module.default, ref.current, {
        onHome: () => navigate({ to: '/' }),
        onReady: () => setPhase('ready'),
        onUnavailable: () => setPhase('unavailable')
      });
    }).catch(error => {
      if (cancelled) return;
      console.error(error);
      setPhase('error');
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      dispose?.();
      document.documentElement.classList.remove('in-world');
    };
  }, [load, navigate]);

  return (
    <>
      <div ref={ref} className="world-root" inert={phase !== 'ready'} />
      {phase !== 'ready' && (
        <div className="world-loader">
          <div className="loader-card">
            {world && <WorldArt world={world} eager />}
            <h1>{world?.title ?? 'Bidule'}</h1>
          </div>
          {phase === 'loading' ? (
            <p role="status">Chargement<span aria-hidden="true"><i /><i /><i /></span></p>
          ) : (
            <div role="alert">
              <p>{phase === 'unavailable' ? 'La 3D est indisponible sur cet appareil.' : 'Oups, ce monde n’a pas pu se charger.'}</p>
              {phase === 'error' && <button onClick={() => window.location.reload()}>Réessayer</button>}
            </div>
          )}
          <Link to="/">Retour aux mondes</Link>
        </div>
      )}
    </>
  );
}
