import {
  ENTRANCE_TIMINGS_MS,
  computeLogoFlightTransform,
} from './utils/entranceAnimation';

declare global {
  interface Window {
    __PRANA_INTRO_FAILSAFE__?: number;
    __PRANA_INTRO_SKIPPED__?: boolean;
    __PRANA_EARLY_SKIP_HANDLER__?: (event: Event) => void;
    __PRANA_EARLY_KEY_HANDLER__?: (event: KeyboardEvent) => void;
  }
}

function detachEarlyHeadListeners() {
  if (window.__PRANA_EARLY_SKIP_HANDLER__) {
    document.removeEventListener('click', window.__PRANA_EARLY_SKIP_HANDLER__);
    window.__PRANA_EARLY_SKIP_HANDLER__ = undefined;
  }
  if (window.__PRANA_EARLY_KEY_HANDLER__) {
    window.removeEventListener('keydown', window.__PRANA_EARLY_KEY_HANDLER__);
    window.__PRANA_EARLY_KEY_HANDLER__ = undefined;
  }
}

/**
 * Drives the pre-painted #intro overlay:
 * 1. Reveals the original PRANA lotus mark and framing ring in the center.
 * 2. Plays the SVG wordmark writing reveal beneath the lotus mark.
 * 3. Allows both to settle briefly.
 * 4. Smoothly glides #introMark onto the actual top-left navbar logo anchor
 *    while revealing the homepage beneath.
 * 5. Hands off atomically to the navbar logo on completion or skip.
 */
export function initIntro(navbarLogoEl: HTMLElement | null): () => void {
  const root = document.documentElement;
  const introEl = document.getElementById('intro');
  const introMark = document.getElementById('introMark');
  const introSkip = document.getElementById('introSkip');

  detachEarlyHeadListeners();

  if (
    !introEl ||
    window.__PRANA_INTRO_SKIPPED__ ||
    !root.classList.contains('intro-active')
  ) {
    root.classList.remove('intro-active', 'intro-revealing');
    if (introEl) {
      introEl.hidden = true;
    }
    document.body.dataset.entranceState = 'complete';
    window.dispatchEvent(new CustomEvent('prana:intro-complete'));
    return () => {};
  }

  let finished = false;
  const timers: number[] = [];

  const clearTimers = () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers.length = 0;
    if (window.__PRANA_INTRO_FAILSAFE__) {
      window.clearTimeout(window.__PRANA_INTRO_FAILSAFE__);
      window.__PRANA_INTRO_FAILSAFE__ = undefined;
    }
  };

  let landingStarted = false;

  const handleMarkTransitionEnd = (event: TransitionEvent) => {
    if (
      !landingStarted ||
      event.target !== introMark ||
      event.propertyName !== 'transform'
    ) {
      return;
    }
    finishIntro();
  };

  const finishIntro = () => {
    if (finished) {
      return;
    }
    finished = true;
    clearTimers();
    detachEarlyHeadListeners();
    introMark?.removeEventListener('transitionend', handleMarkTransitionEnd);

    if (navbarLogoEl) {
      navbarLogoEl.style.opacity = '1';
    }
    root.classList.remove('intro-active', 'intro-revealing');
    introEl.classList.remove(
      'intro--writing',
      'intro--wordmark-out',
      'intro--mark',
      'intro--settled',
      'intro--landing',
    );
    introEl.hidden = true;
    document.body.dataset.entranceState = 'complete';
    window.dispatchEvent(new CustomEvent('prana:intro-arriving'));
    window.dispatchEvent(new CustomEvent('prana:intro-complete'));
  };

  const handleSkip = () => {
    finishIntro();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      finishIntro();
    }
  };

  introSkip?.addEventListener('click', handleSkip);
  window.addEventListener('keydown', handleKeyDown);
  introMark?.addEventListener('transitionend', handleMarkTransitionEnd);

  document.body.dataset.entranceState = 'backdrop';

  timers.push(
    window.setTimeout(() => {
      if (finished) return;
      introEl.classList.add('intro--writing');
      document.body.dataset.entranceState = 'wordmark';
    }, ENTRANCE_TIMINGS_MS.wordmarkWriteAt),
  );

  timers.push(
    window.setTimeout(() => {
      if (finished) return;
      introEl.classList.add('intro--wordmark-out');
      document.body.dataset.entranceState = 'wordmark-out';
    }, ENTRANCE_TIMINGS_MS.wordmarkVanishAt),
  );

  timers.push(
    window.setTimeout(() => {
      if (finished) return;
      introEl.classList.add('intro--mark');
      document.body.dataset.entranceState = 'logo';
    }, ENTRANCE_TIMINGS_MS.markRevealAt),
  );

  timers.push(
    window.setTimeout(() => {
      if (finished) return;
      introEl.classList.add('intro--settled');
      document.body.dataset.entranceState = 'settle';
    }, ENTRANCE_TIMINGS_MS.settleAt),
  );

  timers.push(
    window.setTimeout(() => {
      if (finished) return;

      if (introMark && navbarLogoEl) {
        const originRect = introMark.getBoundingClientRect();
        const targetRect = navbarLogoEl.getBoundingClientRect();
        const { dx, dy, scale } = computeLogoFlightTransform(
          originRect,
          targetRect,
        );
        introMark.style.setProperty('--intro-dx', `${dx}px`);
        introMark.style.setProperty('--intro-dy', `${dy}px`);
        introMark.style.setProperty('--intro-scale', `${scale}`);
      }

      landingStarted = true;
      root.classList.add('intro-revealing');
      introEl.classList.add('intro--landing');
      document.body.dataset.entranceState = 'flight';
      window.dispatchEvent(new CustomEvent('prana:intro-revealing'));
    }, ENTRANCE_TIMINGS_MS.landStartAt),
  );

  timers.push(
    window.setTimeout(() => {
      finishIntro();
    }, ENTRANCE_TIMINGS_MS.completeAt + 120),
  );

  return () => {
    clearTimers();
    introMark?.removeEventListener('transitionend', handleMarkTransitionEnd);
    introSkip?.removeEventListener('click', handleSkip);
    window.removeEventListener('keydown', handleKeyDown);
  };
}
