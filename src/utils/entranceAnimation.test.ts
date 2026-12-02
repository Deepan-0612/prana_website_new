import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENTRANCE_TIMINGS_MS,
  computeLogoFlightTransform,
  hasAutostartParam,
  isPhaseAtLeast,
  shouldPlayEntrance,
} from './entranceAnimation';

test('ENTRANCE_TIMINGS_MS sequences wordmark write, vanish, logo bloom, 3s hold, and slow landing', () => {
  assert.ok(ENTRANCE_TIMINGS_MS.wordmarkWriteAt < ENTRANCE_TIMINGS_MS.wordmarkVanishAt);
  assert.ok(ENTRANCE_TIMINGS_MS.wordmarkVanishAt < ENTRANCE_TIMINGS_MS.markRevealAt);
  assert.ok(ENTRANCE_TIMINGS_MS.markRevealAt < ENTRANCE_TIMINGS_MS.settleAt);
  assert.equal(ENTRANCE_TIMINGS_MS.landStartAt - ENTRANCE_TIMINGS_MS.settleAt, 3000);
  assert.ok(
    ENTRANCE_TIMINGS_MS.landStartAt + ENTRANCE_TIMINGS_MS.landDuration <=
      ENTRANCE_TIMINGS_MS.completeAt,
  );
});

test('shouldPlayEntrance skips when prefers-reduced-motion is active unless ?intro is set', () => {
  assert.equal(
    shouldPlayEntrance({
      prefersReducedMotion: true,
      search: '',
    }),
    false,
  );
  assert.equal(
    shouldPlayEntrance({
      prefersReducedMotion: true,
      search: '?intro',
    }),
    true,
  );
});

test('shouldPlayEntrance skips when ?nointro or ?autostart=1 query param is present', () => {
  assert.equal(hasAutostartParam('?autostart=1'), true);
  assert.equal(hasAutostartParam('?foo=bar&autostart=1'), true);
  assert.equal(hasAutostartParam('?autostart=0'), false);
  assert.equal(
    shouldPlayEntrance({
      prefersReducedMotion: false,
      search: '?autostart=1',
    }),
    false,
  );
  assert.equal(
    shouldPlayEntrance({
      prefersReducedMotion: false,
      search: '?nointro',
    }),
    false,
  );
});

test('shouldPlayEntrance plays on page load when motion is allowed', () => {
  assert.equal(
    shouldPlayEntrance({
      prefersReducedMotion: false,
      search: '',
    }),
    true,
  );
});

test('computeLogoFlightTransform calculates exact center-to-center delta and uniform scale', () => {
  const origin = { left: 660, top: 360, width: 120, height: 120 };
  const target = { left: 48, top: 20, width: 40, height: 40 };

  const transform = computeLogoFlightTransform(origin, target);

  // Origin center: (720, 420), Target center: (68, 40)
  assert.equal(transform.dx, -652);
  assert.equal(transform.dy, -380);
  assert.equal(transform.scale, 0.3333);
});

test('computeLogoFlightTransform handles zero-sized rects safely', () => {
  const transform = computeLogoFlightTransform(
    { left: 0, top: 0, width: 0, height: 0 },
    { left: 20, top: 20, width: 40, height: 40 },
  );
  assert.deepEqual(transform, { dx: 0, dy: 0, scale: 1 });
});

test('isPhaseAtLeast tracks phase order accurately', () => {
  assert.equal(isPhaseAtLeast('backdrop', 'logo'), false);
  assert.equal(isPhaseAtLeast('logo', 'logo'), true);
  assert.equal(isPhaseAtLeast('flight', 'wordmark'), true);
  assert.equal(isPhaseAtLeast('complete', 'flight'), true);
});
