import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

let activeLenis = null;
let scrollTriggerRefreshFrame = null;

/**
 * Syncs Lenis cached document dimensions immediately after dynamic layout changes.
 */
export function syncLenisDimensions() {
  if (activeLenis?.resize) {
    activeLenis.resize();
  } else if (activeLenis?.dimensions?.resize) {
    activeLenis.dimensions.resize();
  }
}

/**
 * Stops active Lenis momentum when Lenis is easing downward so an immediate
 * upward scroll reversal responds cleanly instead of fighting stale inertia.
 */
export function stopDownwardLenisMomentum() {
  if (!activeLenis) return;
  const isMovingDown =
    (activeLenis.animate?.isRunning &&
      activeLenis.animate.to > activeLenis.animatedScroll) ||
    activeLenis.targetScroll > activeLenis.animatedScroll;

  if (isMovingDown) {
    activeLenis.reset();
  }
}

/**
 * Immediately moves the scroll position to `targetY` using the documented
 * Lenis API (or instant native window.scrollTo fallback) without triggering
 * smooth-scroll animation or stale inertia fights.
 *
 * @param {number} targetY - Target scrollY offset in pixels.
 * @param {object} [options] - Optional behavior overrides.
 * @param {boolean} [options.preserveDownwardMomentum=false] - Continues remaining downward smooth-scroll distance after the instant anchor shift.
 */
export function jumpScrollImmediate(targetY, options = {}) {
  if (typeof window === 'undefined' || !Number.isFinite(targetY)) return;
  const { preserveDownwardMomentum = false } = options;

  if (activeLenis) {
    const remainingDown =
      preserveDownwardMomentum && activeLenis.animate?.isRunning
        ? Math.max(0, activeLenis.targetScroll - activeLenis.animatedScroll)
        : 0;

    activeLenis.resize();
    const limit =
      typeof activeLenis.limit === 'number'
        ? activeLenis.limit
        : Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampedTarget = Math.max(0, Math.min(targetY, limit));

    // Always reset first so any running animation toward a pre-collapse scrollY
    // is stopped and Lenis syncs with browser scroll-anchoring adjustments even
    // when exactDelta === 0.
    activeLenis.reset();

    if (Math.abs(activeLenis.actualScroll - clampedTarget) > 0.5) {
      activeLenis.scrollTo(clampedTarget, { immediate: true, force: true });
    }

    if (remainingDown > 4) {
      const nextTarget = Math.max(
        0,
        Math.min(clampedTarget + remainingDown, limit)
      );
      if (nextTarget > clampedTarget + 2) {
        activeLenis.scrollTo(nextTarget, { duration: 0.42, force: true });
      }
    }
    return;
  }

  window.scrollTo({
    top: Math.max(0, targetY),
    behavior: 'instant',
  });
}

/**
 * Shifts the current scroll position by `delta` pixels without triggering a
 * visual jump when off-screen layout height is collapsed or expanded.
 *
 * @param {number} delta - Pixel offset to apply to the current scroll position.
 */
export function shiftScrollPosition(delta) {
  if (typeof window === 'undefined' || !delta) return;
  const baseY = activeLenis ? activeLenis.scroll : window.scrollY;
  jumpScrollImmediate(baseY + delta, { preserveDownwardMomentum: delta < 0 });
}

/**
 * Coalesces layout-driven ScrollTrigger refreshes scheduled in the same frame.
 */
export function scheduleScrollTriggerRefresh() {
  if (typeof window === 'undefined' || scrollTriggerRefreshFrame !== null) {
    return;
  }

  scrollTriggerRefreshFrame = window.requestAnimationFrame(() => {
    scrollTriggerRefreshFrame = null;
    ScrollTrigger.refresh();
    syncLenisDimensions();
  });
}

/**
 * Returns true when the user has enabled reduced motion at the OS/browser level.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Scrolls to the top of the page, syncing with Lenis when active.
 */
export function scrollToTop(immediate = false) {
  if (typeof window === 'undefined') return;
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: immediate || prefersReducedMotion(), force: true });
  } else {
    window.scrollTo({
      top: 0,
      behavior: immediate || prefersReducedMotion() ? 'instant' : 'smooth',
    });
  }
}

/**
 * Scrolls smoothly to a target element or pixel Y position, respecting Lenis and reduced motion.
 *
 * @param {HTMLElement | number} target - Target DOM element or numeric Y offset.
 * @param {object} [options] - Optional offset, duration, and immediacy overrides.
 */
export function scrollToTarget(target, options = {}) {
  if (typeof window === 'undefined' || target == null) return;
  const { offset = 0, immediate = false, duration } = options;
  const isImmediate = immediate || prefersReducedMotion();

  const rawTop =
    typeof target === 'number'
      ? target
      : target.getBoundingClientRect().top + window.scrollY;
  const destination = Math.max(0, Math.round(rawTop + offset));

  if (activeLenis) {
    activeLenis.scrollTo(destination, {
      immediate: isImmediate,
      ...(typeof duration === 'number' ? { duration } : {}),
    });
    return;
  }

  window.scrollTo({
    top: destination,
    behavior: isImmediate ? 'instant' : 'smooth',
  });
}

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 * Skips initialization and returns a no-op cleanup if prefers-reduced-motion is active.
 *
 * @param {object} [options] - Optional Lenis configuration overrides.
 * @returns {() => void} Cleanup function to destroy Lenis and detach ticker listeners.
 */
export function initLenis(options = {}) {
  if (typeof window === 'undefined' || prefersReducedMotion()) {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
    ...options,
  });

  activeLenis = lenis;

  const onLenisScroll = () => {
    ScrollTrigger.update();
  };

  lenis.on('scroll', onLenisScroll);

  const tick = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  let orientationTimer = null;
  let lastInnerWidth = window.innerWidth;
  let lastInnerHeight = window.innerHeight;
  const isCoarsePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;

  const onOrientationChange = () => {
    window.clearTimeout(orientationTimer);
    orientationTimer = window.setTimeout(() => {
      lastInnerWidth = window.innerWidth;
      lastInnerHeight = window.innerHeight;
      scheduleScrollTriggerRefresh();
    }, 220);
  };

  // Refresh ScrollTrigger when viewport width changes (foldables, split-screen,
  // desktop resize) or on non-URL-bar height changes, while leaving minor mobile
  // address-bar height shifts ignored.
  const onResize = () => {
    const nextWidth = window.innerWidth;
    const nextHeight = window.innerHeight;
    const widthChanged = nextWidth !== lastInnerWidth;
    const heightDelta = Math.abs(nextHeight - lastInnerHeight);
    const heightChanged = isCoarsePointer ? heightDelta >= 160 : heightDelta >= 40;
    if (!widthChanged && !heightChanged) return;
    lastInnerWidth = nextWidth;
    lastInnerHeight = nextHeight;
    window.clearTimeout(orientationTimer);
    orientationTimer = window.setTimeout(() => {
      scheduleScrollTriggerRefresh();
    }, 160);
  };

  window.addEventListener('orientationchange', onOrientationChange, {
    passive: true,
  });
  window.addEventListener('resize', onResize, { passive: true });

  return () => {
    if (activeLenis === lenis) {
      activeLenis = null;
    }
    window.clearTimeout(orientationTimer);
    window.removeEventListener('orientationchange', onOrientationChange);
    window.removeEventListener('resize', onResize);
    gsap.ticker.remove(tick);
    lenis.off('scroll', onLenisScroll);
    lenis.destroy();
  };
}

/**
 * Registers a fail-safe entrance reveal on an element (or array of elements)
 * backed by GSAP ScrollTrigger AND an IntersectionObserver / refresh safety net.
 *
 * Guarantees:
 * - Content is visible in CSS by default if JS fails.
 * - Elements already in or above the viewport reveal immediately without hiding.
 * - Resizing, viewport height shifts, or a missed ScrollTrigger can never leave
 *   elements stuck invisible.
 *
 * @param {HTMLElement | HTMLElement[]} targets - Single element or list of elements.
 * @param {object} [options] - Animation and trigger options.
 * @returns {() => void} Cleanup function.
 */
export function createSafeReveal(targets, options = {}) {
  if (typeof window === 'undefined') return () => {};

  const els = (Array.isArray(targets) ? targets : [targets]).filter(Boolean);
  if (els.length === 0) return () => {};

  const {
    trigger = els[0],
    start = 'top 90%',
    y = 18,
    duration = 0.5,
    stagger = 0,
    delay = 0,
    ease = 'power3.out',
    fromOpacity = 0,
    scale,
  } = options;

  const revealClean = (elements) => {
    gsap.killTweensOf(elements);
    gsap.set(elements, { clearProps: 'transform,opacity,visibility' });
  };

  if (prefersReducedMotion()) {
    revealClean(els);
    return () => {};
  }

  let hasPlayed = false;
  let observer = null;
  let st = null;

  const isAboveRevealLine = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const rect = trigger.getBoundingClientRect();
    return rect.top <= vh * 0.94;
  };

  if (isAboveRevealLine()) {
    revealClean(els);
    return () => {};
  }

  const fromVars = {
    opacity: fromOpacity,
    y,
    ...(typeof scale === 'number' ? { scale } : {}),
  };

  const toVars = {
    opacity: 1,
    y: 0,
    ...(typeof scale === 'number' ? { scale: 1 } : {}),
    duration,
    delay,
    stagger,
    ease,
    overwrite: 'auto',
    onComplete: () => revealClean(els),
  };

  const playReveal = () => {
    if (hasPlayed) return;
    hasPlayed = true;
    observer?.disconnect();
    observer = null;
    st?.kill();
    st = null;
    gsap.fromTo(els, fromVars, toVars);
  };

  gsap.set(els, fromVars);

  try {
    st = ScrollTrigger.create({
      trigger,
      start,
      once: true,
      invalidateOnRefresh: true,
      onEnter: playReveal,
      onEnterBack: () => {
        if (!hasPlayed) {
          hasPlayed = true;
          observer?.disconnect();
          revealClean(els);
        }
      },
      onRefresh: (self) => {
        if (hasPlayed) return;
        if (self.progress > 0 || isAboveRevealLine()) {
          playReveal();
        }
      },
    });
  } catch {
    revealClean(els);
    return () => {};
  }

  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        if (hasPlayed) return;
        if (entries.some((entry) => entry.isIntersecting)) {
          playReveal();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -4% 0px' }
    );
    observer.observe(trigger);
  }

  return () => {
    hasPlayed = true;
    observer?.disconnect();
    observer = null;
    st?.kill();
    st = null;
    revealClean(els);
  };
}

/**
 * Registers GSAP + ScrollTrigger reveal animations within a root element.
 * Guarantees content is never stuck at opacity: 0 before hydration, on JS failure,
 * or when prefers-reduced-motion is active.
 *
 * @param {HTMLElement | null} rootEl - Container element to scope animations.
 * @param {object} [options] - Animation configuration overrides.
 * @returns {() => void} Cleanup function that reverts the GSAP context.
 */
export function registerScrollAnimations(rootEl, options = {}) {
  if (typeof window === 'undefined' || !rootEl) {
    return () => {};
  }

  const {
    selector = '[data-reveal]',
    groupSelector = '[data-reveal-group]',
    itemSelector = '[data-reveal-item]',
    y = 24,
    duration = 0.72,
    stagger = 0.08,
    start = 'top 90%',
  } = options;

  const reduced = prefersReducedMotion();

  const ctx = gsap.context(() => {
    const singleTargets = gsap.utils.toArray(selector, rootEl);
    const groups = gsap.utils.toArray(groupSelector, rootEl);

    if (reduced) {
      // Strictly skip spatial movement and ensure full visibility
      if (singleTargets.length > 0) {
        gsap.set(singleTargets, { clearProps: 'all', opacity: 1 });
      }
      groups.forEach((group) => {
        const items = gsap.utils.toArray(itemSelector, group);
        if (items.length > 0) {
          gsap.set(items, { clearProps: 'all', opacity: 1 });
        }
      });
      return;
    }

    singleTargets.forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y,
        duration,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'all',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    });

    groups.forEach((group) => {
      const items = gsap.utils.toArray(itemSelector, group);
      if (items.length === 0) return;

      gsap.from(items, {
        opacity: 0,
        y,
        duration,
        stagger,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'all',
        scrollTrigger: {
          trigger: group,
          start,
          once: true,
        },
      });
    });
  }, rootEl);

  return () => {
    ctx.revert();
  };
}

/**
 * React hook for declarative GSAP + ScrollTrigger reveal animations inside a container ref.
 *
 * @param {React.RefObject<HTMLElement>} containerRef - Ref to the section/page root element.
 * @param {object} [options] - Optional configuration passed to registerScrollAnimations.
 */
export function useGsapReveal(containerRef, options = {}) {
  const {
    selector,
    groupSelector,
    itemSelector,
    y,
    duration,
    stagger,
    start,
  } = options;

  useEffect(() => {
    const rootEl = containerRef?.current;
    if (!rootEl) return undefined;

    return registerScrollAnimations(rootEl, {
      selector,
      groupSelector,
      itemSelector,
      y,
      duration,
      stagger,
      start,
    });
  }, [containerRef, selector, groupSelector, itemSelector, y, duration, stagger, start]);
}
