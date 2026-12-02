export type EntrancePhase =
  | 'backdrop'
  | 'wordmark'
  | 'wordmark-out'
  | 'logo'
  | 'settle'
  | 'flight'
  | 'complete';

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface LogoFlightTransform {
  dx: number;
  dy: number;
  scale: number;
}

export interface EntranceDecisionInput {
  prefersReducedMotion: boolean;
  search: string;
}

export const ENTRANCE_TIMINGS_MS = {
  wordmarkWriteAt: 150,
  wordmarkVanishAt: 2800,
  markRevealAt: 3300,
  settleAt: 4150,
  landStartAt: 7150,
  landDuration: 2600,
  completeAt: 9800,
} as const;

export const ENTRANCE_PHASE_ORDER: readonly EntrancePhase[] = [
  'backdrop',
  'wordmark',
  'wordmark-out',
  'logo',
  'settle',
  'flight',
  'complete',
] as const;

export function hasAutostartParam(search: string): boolean {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  return params.get('autostart') === '1';
}

export function shouldPlayEntrance(input: EntranceDecisionInput): boolean {
  const params = new URLSearchParams(
    input.search.startsWith('?') ? input.search : `?${input.search}`,
  );
  if (params.has('nointro') || hasAutostartParam(input.search)) {
    return false;
  }
  if (params.has('intro')) {
    return true;
  }
  if (input.prefersReducedMotion) {
    return false;
  }
  return true;
}

/**
 * Calculates a uniform-scale FLIP transform from the centered intro logo rect
 * to the actual navbar logo anchor rect, ensuring exact alignment with zero
 * distortion.
 */
export function computeLogoFlightTransform(
  originRect: RectLike,
  targetRect: RectLike,
): LogoFlightTransform {
  if (
    originRect.width <= 0 ||
    originRect.height <= 0 ||
    targetRect.width <= 0 ||
    targetRect.height <= 0
  ) {
    return { dx: 0, dy: 0, scale: 1 };
  }

  const originCenterX = originRect.left + originRect.width / 2;
  const originCenterY = originRect.top + originRect.height / 2;
  const targetCenterX = targetRect.left + targetRect.width / 2;
  const targetCenterY = targetRect.top + targetRect.height / 2;

  const dx = targetCenterX - originCenterX;
  const dy = targetCenterY - originCenterY;

  // Use a single uniform scale derived from width so the mark never stretches.
  const scale = targetRect.width / originRect.width;

  return {
    dx: Math.round(dx * 100) / 100,
    dy: Math.round(dy * 100) / 100,
    scale: Math.round(scale * 10000) / 10000,
  };
}

export function isPhaseAtLeast(current: EntrancePhase, target: EntrancePhase): boolean {
  return ENTRANCE_PHASE_ORDER.indexOf(current) >= ENTRANCE_PHASE_ORDER.indexOf(target);
}
