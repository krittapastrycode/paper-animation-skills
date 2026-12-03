/**
 * Stepped Cutout Animation Helpers for Remotion (24fps Master Timeline)
 * Reproduces tactile On-2s / On-3s / On-4s paper-cutout stop-motion physics.
 */

/**
 * Quantizes the current frame to animate on 2s, 3s, or 4s instead of smooth 24fps.
 * Example: stepFrame(frame, 2) -> 12fps feel; stepFrame(frame, 3) -> 8fps feel.
 */
export function stepFrame(frame: number, step: 1 | 2 | 3 | 4 = 2): number {
  return Math.floor(frame / step) * step;
}

/**
 * Natural 3-frame blink cycle ('open' | 'half' | 'closed') at 24fps.
 * Default interval: blinks every ~3.5 seconds (84 frames).
 */
export function blinkState(
  frame: number,
  intervalFrames = 84,
  offsetFrames = 0
): 'open' | 'half' | 'closed' {
  const f = (frame + offsetFrames) % intervalFrames;
  if (f === 0 || f === 4) return 'half';
  if (f === 1 || f === 2 || f === 3) return 'closed';
  return 'open';
}

/**
 * Subtle stepped micro-bob for idle breathing or floating paper props.
 */
export function microBob(
  frame: number,
  amplitudePx = 3,
  periodFrames = 24,
  step: 2 | 3 | 4 = 3
): number {
  const sf = stepFrame(frame, step);
  return Math.sin((sf / periodFrames) * Math.PI * 2) * amplitudePx;
}

/**
 * Deterministic stepped camera/character shake for shock or impact beats.
 */
export function steppedShake(
  frame: number,
  intensityPx = 8,
  step: 1 | 2 = 2
): { x: number; y: number } {
  const sf = stepFrame(frame, step);
  const x = Math.sin(sf * 12.9898) * intensityPx;
  const y = Math.cos(sf * 78.233) * intensityPx;
  return { x, y };
}

/**
 * Standard soft paper-cutout drop shadow CSS filter.
 */
export const PAPER_DROP_SHADOW = 'drop-shadow(0px 6px 14px rgba(0, 0, 0, 0.18))';
