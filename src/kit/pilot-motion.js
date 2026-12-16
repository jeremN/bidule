// Local joint angles in radians. A gesture lasts 2.4 s, followed by a rest.
export function pilotPose(seconds, gesture, still = false) {
  const pulse = still ? 0 : Math.sin(Math.PI * Math.min(1, (seconds % 6) / 2.4)) ** 2;
  const beat = still ? 0 : Math.sin(7 * seconds);
  const sing = gesture === 'sing', listen = gesture === 'listen', point = gesture === 'point';
  return {
    gaze: still ? 0 : .28 * Math.sin(seconds * 1.35),
    nod: listen ? .14 + .08 * pulse : point ? -.13 - .08 * pulse : beat * (sing ? .1 : .035),
    wing: point ? .8 + .15 * pulse : listen ? 2 + .08 * pulse :
      sing ? .44 + .34 * beat : still ? 1.55 : .16 + pulse * (1.45 + .32 * beat),
    beak: sing ? .05 + .04 * beat : .035 * pulse,
    eye: still ? 1 : 1 - .92 * Math.max(0, 1 - Math.abs(seconds % 3.8 - 3.54) / .105)
  };
}
