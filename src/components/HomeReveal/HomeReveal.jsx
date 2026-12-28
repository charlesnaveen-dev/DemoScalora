import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
} from '../../utils/motion';
import './HomeReveal.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

let hasIntroPlayed = false;

export function hasHomeRevealPlayed() {
  return hasIntroPlayed;
}

export function markHomeRevealPlayed() {
  hasIntroPlayed = true;
}

export function shouldRunHomeReveal(pathname) {
  if (typeof window === 'undefined') return false;
  return pathname === '/' && !hasIntroPlayed && !prefersReducedMotion();
}

export function clearHomeRevealTargets() {
  if (typeof document === 'undefined') return;
  const header = document.querySelector('.site-header');
  if (header) {
    header.classList.remove('is-intro-animating');
    gsap.set(header, { clearProps: 'transform,opacity,visibility' });
  }
  const targets = [
    '[data-ch-eyebrow]',
    '[data-ch-line]',
    '[data-ch-sub]',
    '[data-ch-actions] > *',
    '[data-ch-visual]',
    '[data-ch-trust]',
    '[data-ch-strip]',
  ];
  targets.forEach((selector) => {
    const els = document.querySelectorAll(selector);
    if (els.length) {
      gsap.set(els, { clearProps: 'transform,opacity,visibility' });
    }
  });
}

export default function HomeReveal({ onComplete }) {
  const overlayRef = useRef(null);
  const canvasRef = useRef(null);
  const blackRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useLayoutEffect(() => {
    const overlayEl = overlayRef.current;
    const canvasEl = canvasRef.current;
    const blackEl = blackRef.current;

    if (!overlayEl || !canvasEl || !blackEl || prefersReducedMotion()) {
      hasIntroPlayed = true;
      clearHomeRevealTargets();
      onCompleteRef.current?.();
      return undefined;
    }

    let finished = false;
    let safetyTimer = null;
    let tl = null;

    const completeReveal = () => {
      if (finished) return;
      finished = true;
      if (safetyTimer) {
        clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      hasIntroPlayed = true;
      clearHomeRevealTargets();
      ScrollTrigger.update();
      scheduleScrollTriggerRefresh();
      onCompleteRef.current?.();
    };

    const header = document.querySelector('.site-header');

    let ctx;
    try {
      ctx = gsap.context(() => {
        const isMobile = window.matchMedia('(max-width: 767px)').matches;
        const isTablet =
          !isMobile && window.matchMedia('(max-width: 1023px)').matches;

        const rectInsetX = isMobile ? 16 : isTablet ? 26 : 34;
        const rectInsetY = isMobile ? 38 : isTablet ? 36 : 35;

        const clip = {
          top: 50,
          right: rectInsetX,
          bottom: 50,
          left: rectInsetX,
        };
        const applyClip = () => {
          blackEl.style.clipPath = `inset(${clip.top.toFixed(3)}% ${clip.right.toFixed(3)}% ${clip.bottom.toFixed(3)}% ${clip.left.toFixed(3)}%)`;
        };
        applyClip();

        const eyebrow = document.querySelector('[data-ch-eyebrow]');
        const lines = gsap.utils.toArray('[data-ch-line]');
        const sub = document.querySelector('[data-ch-sub]');
        const actions = gsap.utils.toArray('[data-ch-actions] > *');
        const visual = document.querySelector('[data-ch-visual]');
        const trust = document.querySelector('[data-ch-trust]');
        const strip = document.querySelector('[data-ch-strip]');

        if (header) {
          header.classList.add('is-intro-animating');
          gsap.set(header, { autoAlpha: 0, y: isMobile ? -10 : -14 });
        }
        if (eyebrow) {
          gsap.set(eyebrow, { autoAlpha: 0, y: isMobile ? 8 : 12 });
        }
        if (lines.length) {
          gsap.set(lines, { autoAlpha: 0, y: isMobile ? 14 : 22 });
        }
        if (sub) {
          gsap.set(sub, { autoAlpha: 0, y: isMobile ? 10 : 16 });
        }
        if (actions.length) {
          gsap.set(actions, { autoAlpha: 0, y: isMobile ? 10 : 14 });
        }
        if (visual) {
          gsap.set(visual, {
            autoAlpha: 0,
            y: isMobile ? 16 : 24,
            scale: isMobile ? 0.96 : 0.94,
          });
        }
        if (trust) {
          gsap.set(trust, { autoAlpha: 0, y: isMobile ? 8 : 10 });
        }
        if (strip) {
          gsap.set(strip, { autoAlpha: 0, y: isMobile ? 8 : 10 });
        }

        tl = gsap.timeline({
          onComplete: completeReveal,
        });

        // Stage 01 — Warm-white canvas beat
        tl.to({}, { duration: isMobile ? 0.1 : 0.16 });

        // Stage 02 — Solid black rectangle with square corners appears in the center
        tl.to(clip, {
          top: rectInsetY,
          bottom: rectInsetY,
          duration: isMobile ? 0.34 : 0.46,
          ease: 'power3.out',
          onUpdate: applyClip,
        });

        // Stage 03 — Black rectangle expands smoothly and symmetrically in all directions
        tl.to(
          clip,
          {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            duration: isMobile ? 0.44 : 0.58,
            ease: 'power3.inOut',
            onUpdate: applyClip,
          },
          isMobile ? '+=0.04' : '+=0.07'
        );

        // Stage 04 — Reveal the existing warm-white homepage underneath
        tl.set(canvasEl, { display: 'none' })
          .set(overlayEl, { pointerEvents: 'none' })
          .to(clip, {
            bottom: 100,
            duration: isMobile ? 0.44 : 0.58,
            ease: 'expo.inOut',
            onUpdate: applyClip,
          })
          .set(overlayEl, { display: 'none' });

        // Stage 05 — Ordered hero content entrance
        const stage5Overlap = isMobile ? '-=0.16' : '-=0.22';

        // 1. Navbar and new Scalarow logo appear
        if (header) {
          tl.to(
            header,
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.38 : 0.48,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            stage5Overlap
          );
        }

        // 2. Hero eyebrow text reveals
        if (eyebrow) {
          tl.to(
            eyebrow,
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.32 : 0.4,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            isMobile ? '-=0.24' : '-=0.32'
          );
        }

        // 3 & 4. Main headline reveals line by line (orange accents preserved)
        if (lines.length) {
          tl.to(
            lines,
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.42 : 0.54,
              stagger: isMobile ? 0.065 : 0.085,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            isMobile ? '-=0.2' : '-=0.26'
          );
        }

        // 5. Supporting paragraph enters with subtle upward movement
        if (sub) {
          tl.to(
            sub,
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.36 : 0.46,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            isMobile ? '-=0.24' : '-=0.34'
          );
        }

        // 6. CTA buttons appear
        if (actions.length) {
          tl.to(
            actions,
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.34 : 0.42,
              stagger: isMobile ? 0.05 : 0.065,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            isMobile ? '-=0.22' : '-=0.3'
          );
        }

        // 7. Existing hero illustration enters with subtle scale and position animation
        if (visual) {
          tl.to(
            visual,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: isMobile ? 0.48 : 0.66,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            isMobile ? '-=0.22' : '-=0.32'
          );
        }

        // 8. Booking/trust information appears last
        if (trust) {
          tl.to(
            trust,
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.32 : 0.4,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            isMobile ? '-=0.28' : '-=0.42'
          );
        }

        // 9. Bottom services strip & scroll indicator settle cleanly
        if (strip) {
          tl.to(
            strip,
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.34 : 0.44,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            isMobile ? '-=0.26' : '-=0.38'
          );
        }
      });
    } catch {
      completeReveal();
      return undefined;
    }

    // Safety fallback so the reveal can never block the page indefinitely
    safetyTimer = setTimeout(() => {
      if (tl && tl.isActive()) {
        tl.progress(1);
      } else {
        completeReveal();
      }
    }, 5500);

    // Immediately finish if user enables reduced motion mid-sequence
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onReduceMotionChange = (e) => {
      if (e.matches) {
        if (tl) tl.progress(1);
        else completeReveal();
      }
    };
    mq?.addEventListener('change', onReduceMotionChange);

    return () => {
      mq?.removeEventListener('change', onReduceMotionChange);
      if (safetyTimer) {
        clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      ctx?.revert();
      if (header) {
        header.classList.remove('is-intro-animating');
      }
    };
  }, []);

  return (
    <div ref={overlayRef} className="home-reveal" aria-hidden="true">
      <div ref={canvasRef} className="home-reveal__canvas" />
      <div ref={blackRef} className="home-reveal__black" />
    </div>
  );
}
