export const steps = [
  ['Avance la pelleteuse', '→'],
  ['Ramasse la terre', '↑'],
  ['Remplis le camion', '→'],
  ['Conduis le camion', '→'],
  ['Soulève la benne', '↑']
];

// Every position can be reconstructed when a child changes direction.
export function earthwork(step, progress) {
  const t = step + Math.min(1, Math.max(0, progress));
  const phase = (start, end) => Math.min(1, Math.max(0, (t-start)/(end-start)));
  const approach = phase(0,1), dig = phase(1,1.35), scoop = phase(1.35,1.58);
  const raise = phase(1.58,2), turn = phase(2,2.52), pour = phase(2.52,2.82);
  const back = phase(3,3.3), drive = phase(3.2,4), tip = phase(4,4.55);
  const load = phase(2.78,3), unload = phase(4.35,4.72);
  return {
    x:-4.5+3*approach, truck:2+8*drive, center:-.45+8.45*drive,
    boom:32-37*dig+15*scoop+48*raise-26*back,
    stick:-92+37*dig-65*scoop+35*raise-7*back,
    bucket:-62+42*dig-75*scoop+120*pour-87*back,
    yaw:-1.02*(turn-back), bed:.95*(tip-phase(4.75,5)),
    source:1-.88*scoop, ball:scoop*(1-phase(2.66,2.8)),
    cargo:load-unload, destination:phase(4.47,4.84),
    falling:phase(2.66,3), sliding:phase(4.28,4.84)
  };
}
