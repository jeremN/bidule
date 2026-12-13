import type { MouseEvent } from 'react';

// One pointer navigation only. History entries and direct links never replay it.
type Origin = { path: string; x: number; y: number; width: number; angle: number };
let origin: Origin | undefined;

export function rememberCard(event: MouseEvent<HTMLAnchorElement>) {
  origin = undefined;
  if (typeof DOMMatrixReadOnly === 'undefined' || !event.detail || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const link = event.currentTarget;
  const rect = link.getBoundingClientRect();
  const transform = getComputedStyle(link).transform;
  const matrix = new DOMMatrixReadOnly(transform === 'none' ? undefined : transform);
  // Both cards pivot on their top edge, so different caption heights don't shift the art.
  origin = {
    path: link.pathname.replace(/\/$/, ''),
    x: rect.left + rect.width / 2 - matrix.c * link.offsetHeight / 2,
    y: rect.top + rect.height / 2 - matrix.d * link.offsetHeight / 2,
    width: link.offsetWidth * Math.hypot(matrix.a, matrix.b),
    angle: Math.atan2(matrix.b, matrix.a),
  };
}

export function moveCard(card: HTMLElement, path: string) {
  const from = origin;
  origin = undefined;
  if (from?.path !== path || !card.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dx = from.x - card.offsetLeft - card.offsetWidth / 2;
  const dy = from.y - card.offsetTop;
  const scale = from.width / card.offsetWidth;
  const start = `translate(${dx}px,${dy}px) rotate(${from.angle}rad) scale(${scale})`;
  const motion = card.animate(
    [{ transform: start }, { transform: getComputedStyle(card).transform }],
    { duration: 250, easing: 'cubic-bezier(.77, 0, .175, 1)' },
  );
  for (const element of card.parentElement?.querySelectorAll('h1, [role="status"], a') ?? []) {
    element.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: element.tagName === 'H1' ? 30 : 80, duration: 160, fill: 'backwards',
      easing: 'cubic-bezier(.23, 1, .32, 1)',
    });
  }
  return motion;
}
