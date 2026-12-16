import { read, save } from './progress';
import { moveCard } from './worldTransition';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { WorldArt, worlds } from './WorldArt';
import { Link, useLocation, useNavigate } from '@tanstack/react-router';

type WorldModule = { default: unknown };

/**
 * Mounts a 3D world. The engine (three.js + canvas textures) only exists in the browser,
 * so it is loaded lazily inside the effect and never runs during prerendering.
 */
export function WorldStage({ load, onDestination, skipStart, visitPath }: {
  load: () => Promise<WorldModule>
  onDestination?: (zone: string) => void
  visitPath?: string
  skipStart?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const path = useLocation({ select: location => location.pathname.replace(/\/$/, '') });
  const english=useLocation({select:location=>location.hash==='english'});
  const world = worlds.find(w => w.to === path);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error' | 'unavailable'>('loading');

  const card = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation | undefined>(undefined);
  useLayoutEffect(() => {
    if (card.current) motion.current = moveCard(card.current, path);
    return () => { motion.current?.cancel(); };
  }, [path]);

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
        onDestination, skipStart, english, lessonVoice:read('voice')!=='off',
        onStart: () => save('visit.' + (visitPath ?? path), String(Date.now())),
        homeHref: import.meta.env.BASE_URL + (english?"anglais/":"explorer/"),
        onHome: () => navigate({ to: english?"/anglais":"/explorer" }),
        onReady: () => {
          const show = () => { if (!cancelled) setPhase('ready'); };
          if (motion.current?.playState === 'running') motion.current.finished.then(show, show);
          else show();
        },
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
  }, [english, load, navigate, onDestination, skipStart, path, visitPath]);

  return (
    <>
      <div ref={ref} className="world-root" inert={phase !== 'ready'} />
      {phase !== 'ready' && (
        <div className="world-loader">
          <div ref={card} className="loader-card">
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
          <Link to="/explorer">Retour aux mondes</Link>
        </div>
      )}
    </>
  );
}
