import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  jumpScrollImmediate,
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
  stopDownwardLenisMomentum,
  syncLenisDimensions,
} from '../../../utils/motion';
import './WhyToBuildTransition.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll-driven architectural colour-field transition and typographic bridge
 * connecting WhyChooseUsSection ("WHY SCALAROW?") into WhatWeDoSection.
 *
 * Direction-aware lifecycle:
 * - Downward ("armed"): plays the full pinned colour-field aperture and
 *   typographic bridge into What We Build (desktop, tablet & mobile adapted).
 * - Upward ("bypassed"): collapses invisibly once What We Build covers the
 *   viewport so returning upward never replays the cinematic transition in
 *   reverse. Instead, Why Scalarow reappears with a subtle fade and restrained
 *   upward drift. Once off-screen below the viewport, the cinematic downward
 *   transition re-arms silently for the next downward pass.
 */
export default function WhyToBuildTransition() {
  const stageRef = useRef(null);
  const pinRef = useRef(null);
  const orangePlaneRef = useRef(null);
  const axisLineRef = useRef(null);
  const bridgeOutRef = useRef(null);
  const whyWordRef = useRef(null);
  const portalRef = useRef(null);
  const bridgeInRef = useRef(null);
  const bridgeInHeadlineRef = useRef(null);
  const buildLine1Ref = useRef(null);
  const buildLine2Ref = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const pin = pinRef.current;
    const portal = portalRef.current;
    const orangePlane = orangePlaneRef.current;
    const axisLine = axisLineRef.current;
    const bridgeOut = bridgeOutRef.current;
    const whyWord = whyWordRef.current;
    const bridgeIn = bridgeInRef.current;
    const bridgeInHeadline = bridgeInHeadlineRef.current;
    const buildLine1 = buildLine1Ref.current;
    const buildLine2 = buildLine2Ref.current;

    if (
      !stage ||
      !pin ||
      !portal ||
      !orangePlane ||
      !axisLine ||
      !bridgeOut ||
      !whyWord ||
      !bridgeIn ||
      !bridgeInHeadline ||
      !buildLine1 ||
      !buildLine2 ||
      prefersReducedMotion()
    ) {
      return undefined;
    }

    let alive = true;

    const parentEl = stage.closest('.home-why-to-build');
    const getWhySection = () => document.getElementById('why-scalarow');
    const getWwdSection = () => document.getElementById('what-we-do');
    const getBento = () =>
      document.querySelector('#why-scalarow .why-u__bento');

    const applyClip = (top, right, bottom, left, radius) => {
      portal.style.clipPath = `inset(${top.toFixed(2)}% ${right.toFixed(
        2
      )}% ${bottom.toFixed(2)}% ${left.toFixed(2)}% round ${radius.toFixed(
        1
      )}px)`;
    };

    const clearStageVisuals = () => {
      portal.style.clipPath = '';
      gsap.set(
        [
          orangePlane,
          axisLine,
          bridgeOut,
          whyWord,
          bridgeIn,
          bridgeInHeadline,
          buildLine1,
          buildLine2,
        ],
        { clearProps: 'transform,opacity,visibility' }
      );
    };

    const mm = gsap.matchMedia(stage);

    const setupDirectionAwareTransition = (isMobile) => {
      let mode = 'armed'; // 'armed' | 'bypassed'
      let hasPassedEnd = false;
      let isAdjusting = false;
      let transitionCtx = null;
      let lastScrollY = window.scrollY;
      let scrollDirection = 0;

      // Subtle upward re-entry state for Why Scalarow elements
      const upwardState = new Map(); // el -> 'hidden' | 'animating' | 'done'
      let upwardArmed = false;

      const getUpwardTargets = () => {
        const whySection = getWhySection();
        if (!whySection) return [];
        const cards = gsap.utils.toArray('[data-wcu-card]', whySection);
        const opening = whySection.querySelector('[data-wcu-opening-copy]');
        const targets = [...cards];
        if (opening) targets.push(opening);
        return targets;
      };

      const clearUpwardReveal = () => {
        if (!upwardArmed && upwardState.size === 0) return;
        const targets = getUpwardTargets();
        if (targets.length > 0) {
          gsap.killTweensOf(targets);
          gsap.set(targets, { clearProps: 'transform,opacity,visibility' });
        }
        upwardState.clear();
        upwardArmed = false;
      };

      const prepareUpwardReveal = () => {
        if (upwardArmed) return;
        const whySection = getWhySection();
        if (!whySection) return;
        // Only pre-hide when Why Scalarow is completely off-screen above the viewport
        const whyRect = whySection.getBoundingClientRect();
        if (whyRect.bottom > 0) return;

        const targets = getUpwardTargets();
        if (targets.length === 0) return;

        targets.forEach((el) => {
          const isOpening = el.hasAttribute('data-wcu-opening-copy');
          const yOffset = isMobile
            ? isOpening
              ? 12
              : 16
            : isOpening
              ? 16
              : 22;
          gsap.killTweensOf(el);
          gsap.set(el, { opacity: 0, y: yOffset, visibility: 'visible' });
          upwardState.set(el, 'hidden');
        });
        upwardArmed = true;
      };

      const settleUpwardImmediately = () => {
        if (!upwardArmed) return;
        upwardState.forEach((status, el) => {
          if (status !== 'done') {
            gsap.killTweensOf(el);
            gsap.set(el, { clearProps: 'transform,opacity,visibility' });
            upwardState.set(el, 'done');
          }
        });
      };

      const updateUpwardReveal = () => {
        if (mode !== 'bypassed') return;
        const whySection = getWhySection();
        if (!whySection) return;
        const whyRect = whySection.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;

        // If Why Scalarow is completely above the viewport, arm/keep armed
        if (whyRect.bottom <= 0) {
          if (!upwardArmed) prepareUpwardReveal();
          return;
        }

        // If fast scroll jumped all the way past Why Scalarow below the viewport
        if (whyRect.top >= vh) {
          settleUpwardImmediately();
          return;
        }

        if (!upwardArmed) return;

        let staggerIndex = 0;
        let pendingCount = 0;

        upwardState.forEach((status, el) => {
          if (status === 'done') return;
          if (status === 'animating') {
            pendingCount += 1;
            return;
          }

          const rect = el.getBoundingClientRect();
          if (rect.bottom > 12 && rect.top < vh) {
            const isOpening = el.hasAttribute('data-wcu-opening-copy');
            const delay = Math.min(staggerIndex * 0.045, 0.14);
            staggerIndex += 1;
            upwardState.set(el, 'animating');
            pendingCount += 1;

            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: isMobile
                ? isOpening
                  ? 0.48
                  : 0.54
                : isOpening
                  ? 0.56
                  : 0.62,
              delay,
              ease: 'power2.out',
              overwrite: 'auto',
              onComplete: () => {
                gsap.set(el, { clearProps: 'transform,opacity,visibility' });
                upwardState.set(el, 'done');
              },
            });
          } else if (rect.top >= vh) {
            gsap.killTweensOf(el);
            gsap.set(el, { clearProps: 'transform,opacity,visibility' });
            upwardState.set(el, 'done');
          } else {
            pendingCount += 1;
          }
        });

        if (pendingCount === 0 && upwardState.size > 0) {
          upwardArmed = false;
        }
      };

      const mountArmedTimelines = () => {
        transitionCtx?.revert();
        hasPassedEnd = false;
        clearStageVisuals();

        transitionCtx = gsap.context(() => {
          if (!isMobile) {
            // DESKTOP & TABLET CHOREOGRAPHY (>= 768px)
            // Symmetrical 22px-rounded off-white architectural aperture expanding
            // outward from the Why Scalarow orange field into full-bleed #F7FAFA.
            const bento = getBento();
            const portalState = { top: 48.5, side: 36, bottom: 48.5, radius: 22 };
            applyClip(
              portalState.top,
              portalState.side,
              portalState.bottom,
              portalState.side,
              portalState.radius
            );

            gsap.set(bridgeIn, { y: 42, opacity: 1 });
            gsap.set(bridgeInHeadline, { scale: 1.07 });
            gsap.set(buildLine1, { yPercent: 112 });
            gsap.set(buildLine2, { yPercent: 112 });

            // Phase A: Cards breathe & "Why?" enters smoothly as transition approaches
            const approachTl = gsap.timeline({
              scrollTrigger: {
                trigger: stage,
                start: 'top 92%',
                end: 'top top',
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            });

            if (bento) {
              approachTl.to(bento, { y: -20, ease: 'none' }, 0);
            }

            approachTl.fromTo(
              axisLine,
              { scaleX: 0.06, opacity: 0.3 },
              { scaleX: 1, opacity: 1, ease: 'power2.out' },
              0
            );

            approachTl.fromTo(
              whyWord,
              { yPercent: 108 },
              { yPercent: 0, ease: 'power3.out' },
              0.08
            );

            // Phase B + C: Pinned Colour-Field Aperture + Typographic Bridge
            const pinTl = gsap.timeline({
              scrollTrigger: {
                trigger: stage,
                start: 'top top',
                end: '+=115%',
                pin,
                scrub: 0.5,
                anticipatePin: 1,
                refreshPriority: 1,
                invalidateOnRefresh: true,
                onLeave: () => {
                  hasPassedEnd = true;
                },
                onEnterBack: () => {
                  if (hasPassedEnd && mode === 'armed' && !isAdjusting) {
                    const wwd = getWwdSection();
                    const wwdTop = wwd ? wwd.getBoundingClientRect().top : -1;
                    if (wwdTop <= 140) {
                      queueMicrotask(() => {
                        if (!alive || mode !== 'armed' || isAdjusting) return;
                        collapseToBypassed({ preserveDownwardMomentum: false });
                      });
                    }
                  }
                },
              },
            });

            // 0.00 -> 0.24: Aperture cracks open while WHY? lifts cleanly clear
            pinTl.to(
              bridgeOut,
              {
                y: -155,
                scale: 0.94,
                opacity: 0,
                duration: 0.24,
                ease: 'power2.in',
              },
              0.08
            );

            pinTl.to(
              portalState,
              {
                top: 34,
                side: 25,
                bottom: 34,
                radius: 22,
                duration: 0.24,
                ease: 'power2.inOut',
                onUpdate: () =>
                  applyClip(
                    portalState.top,
                    portalState.side,
                    portalState.bottom,
                    portalState.side,
                    portalState.radius
                  ),
              },
              0.04
            );

            // 0.28 -> 0.68: Full colour-field transformation
            pinTl.to(
              portalState,
              {
                top: 0,
                side: 0,
                bottom: 0,
                radius: 0,
                duration: 0.4,
                ease: 'power2.inOut',
                onUpdate: () =>
                  applyClip(
                    portalState.top,
                    portalState.side,
                    portalState.bottom,
                    portalState.side,
                    portalState.radius
                  ),
              },
              0.28
            );

            pinTl.to(
              orangePlane,
              { scale: 1.05, duration: 0.44, ease: 'none' },
              0.24
            );

            pinTl.to(
              orangePlane,
              { autoAlpha: 0, duration: 0.1, ease: 'none' },
              0.66
            );

            // Reveal WHAT WE BUILD once portal has widened cleanly
            pinTl.to(
              bridgeIn,
              { y: 0, duration: 0.32, ease: 'power2.out' },
              0.46
            );
            pinTl.to(
              bridgeInHeadline,
              { scale: 1, duration: 0.32, ease: 'power2.out' },
              0.46
            );

            pinTl.to(
              buildLine1,
              { yPercent: 0, duration: 0.26, ease: 'power3.out' },
              0.48
            );

            pinTl.to(
              buildLine2,
              { yPercent: 0, duration: 0.26, ease: 'power3.out' },
              0.54
            );

            // 0.82 -> 1.00: Brief editorial hold, then lift smoothly as What We Build enters
            pinTl.to(
              bridgeIn,
              { y: -52, opacity: 0, duration: 0.18, ease: 'power2.in' },
              0.82
            );
          } else {
            // MOBILE CHOREOGRAPHY (< 768px)
            // Rising full-width curved architectural sheet sweeping vertically
            // to match natural thumb momentum, with tighter scroll budget.
            const portalState = { top: 88, side: 4, bottom: 0, radius: 26 };
            applyClip(
              portalState.top,
              portalState.side,
              portalState.bottom,
              portalState.side,
              portalState.radius
            );

            gsap.set(bridgeIn, { y: 36, opacity: 1 });
            gsap.set(bridgeInHeadline, { scale: 1.04 });
            gsap.set(buildLine1, { yPercent: 108 });
            gsap.set(buildLine2, { yPercent: 108 });

            const approachTl = gsap.timeline({
              scrollTrigger: {
                trigger: stage,
                start: 'top 92%',
                end: 'top top',
                scrub: 0.35,
                invalidateOnRefresh: true,
              },
            });

            approachTl.fromTo(
              axisLine,
              { scaleX: 0.08, opacity: 0.35 },
              { scaleX: 1, opacity: 1, ease: 'power2.out' },
              0
            );

            approachTl.fromTo(
              whyWord,
              { yPercent: 104 },
              { yPercent: 0, ease: 'power3.out' },
              0.08
            );

            const pinTl = gsap.timeline({
              scrollTrigger: {
                trigger: stage,
                start: 'top top',
                end: '+=68%',
                pin,
                scrub: 0.4,
                anticipatePin: 1,
                refreshPriority: 1,
                invalidateOnRefresh: true,
                onLeave: () => {
                  hasPassedEnd = true;
                },
                onEnterBack: () => {
                  if (hasPassedEnd && mode === 'armed' && !isAdjusting) {
                    const wwd = getWwdSection();
                    const wwdTop = wwd ? wwd.getBoundingClientRect().top : -1;
                    if (wwdTop <= 160) {
                      queueMicrotask(() => {
                        if (!alive || mode !== 'armed' || isAdjusting) return;
                        collapseToBypassed({ preserveDownwardMomentum: false });
                      });
                    }
                  }
                },
              },
            });

            pinTl.to(
              portalState,
              {
                top: 0,
                side: 0,
                bottom: 0,
                radius: 0,
                duration: 0.62,
                ease: 'power2.inOut',
                onUpdate: () =>
                  applyClip(
                    portalState.top,
                    portalState.side,
                    portalState.bottom,
                    portalState.side,
                    portalState.radius
                  ),
              },
              0.04
            );

            pinTl.to(
              orangePlane,
              { autoAlpha: 0, duration: 0.08, ease: 'none' },
              0.64
            );

            pinTl.to(
              bridgeOut,
              { y: -78, scale: 0.92, opacity: 0, duration: 0.44, ease: 'power2.in' },
              0.04
            );

            pinTl.to(
              bridgeIn,
              { y: 0, duration: 0.46, ease: 'power2.out' },
              0.24
            );
            pinTl.to(
              bridgeInHeadline,
              { scale: 1, duration: 0.46, ease: 'power2.out' },
              0.24
            );

            pinTl.to(
              buildLine1,
              { yPercent: 0, duration: 0.34, ease: 'power3.out' },
              0.26
            );

            pinTl.to(
              buildLine2,
              { yPercent: 0, duration: 0.34, ease: 'power3.out' },
              0.33
            );

            pinTl.to(
              bridgeIn,
              { y: -56, opacity: 0.14, duration: 0.14, ease: 'power2.in' },
              0.86
            );
          }
        }, stage);
      };

      const collapseToBypassed = ({ preserveDownwardMomentum = true } = {}) => {
        if (isAdjusting || mode !== 'armed') return;
        const wwdSection = getWwdSection();
        if (!wwdSection) return;

        isAdjusting = true;
        mode = 'bypassed';
        hasPassedEnd = false;

        if (!preserveDownwardMomentum) {
          stopDownwardLenisMomentum();
        }

        const anchorBeforeTop = wwdSection.getBoundingClientRect().top;

        transitionCtx?.revert();
        transitionCtx = null;

        const bento = getBento();
        if (bento) {
          gsap.set(bento, { clearProps: 'transform' });
        }

        stage.classList.add('is-bypassed');
        parentEl?.classList.add('is-wtb-bypassed');
        clearStageVisuals();

        const anchorAfterTop = wwdSection.getBoundingClientRect().top;
        const exactDelta = anchorAfterTop - anchorBeforeTop;

        jumpScrollImmediate(window.scrollY + exactDelta, {
          preserveDownwardMomentum,
        });
        lastScrollY = window.scrollY;

        ScrollTrigger.refresh();
        syncLenisDimensions();

        // Pre-arm subtle upward re-entry fade on Why Scalarow if it's above viewport
        prepareUpwardReveal();
        isAdjusting = false;
      };

      const rearmFromBelow = () => {
        if (isAdjusting || mode !== 'bypassed') return;
        isAdjusting = true;
        mode = 'armed';
        hasPassedEnd = false;

        clearUpwardReveal();
        stage.classList.remove('is-bypassed');
        parentEl?.classList.remove('is-wtb-bypassed');
        mountArmedTimelines();

        lastScrollY = window.scrollY;
        ScrollTrigger.refresh();
        syncLenisDimensions();
        isAdjusting = false;
      };

      const onWindowScroll = () => {
        if (!alive || isAdjusting) return;

        const currentY = window.scrollY;
        const delta = currentY - lastScrollY;
        if (delta !== 0) {
          scrollDirection = delta > 0 ? 1 : -1;
          lastScrollY = currentY;
        }

        const wwdSection = getWwdSection();
        if (!wwdSection) return;

        if (mode === 'armed') {
          const wwdRect = wwdSection.getBoundingClientRect();
          // Collapse invisibly once What We Build fills the viewport downward
          if (wwdRect.top <= 0) {
            collapseToBypassed({ preserveDownwardMomentum: scrollDirection >= 0 });
            return;
          }
          // If the user finished the transition and reverses upward while What We Build
          // is already in view near the top, bypass so the aperture never plays in reverse.
          const peekLimit = isMobile ? 160 : 140;
          if (
            hasPassedEnd &&
            scrollDirection === -1 &&
            wwdRect.top <= peekLimit
          ) {
            collapseToBypassed({ preserveDownwardMomentum: false });
          }
          return;
        }

        // Bypassed mode: drive subtle upward reveal on Why Scalarow
        updateUpwardReveal();

        // Once the transition anchor is completely off-screen below the viewport,
        // silently re-arm the cinematic downward transition for the next pass.
        const boundaryTop = (parentEl || stage).getBoundingClientRect().top;
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (boundaryTop >= vh + 2) {
          rearmFromBelow();
        }
      };

      // Initial mount state (supports reloading while scrolled below the transition)
      const initialWwd = getWwdSection();
      if (initialWwd && initialWwd.getBoundingClientRect().top <= 0) {
        mode = 'bypassed';
        stage.classList.add('is-bypassed');
        parentEl?.classList.add('is-wtb-bypassed');
        clearStageVisuals();
        prepareUpwardReveal();
      } else {
        mode = 'armed';
        stage.classList.remove('is-bypassed');
        parentEl?.classList.remove('is-wtb-bypassed');
        mountArmedTimelines();
      }

      window.addEventListener('scroll', onWindowScroll, { passive: true });
      window.addEventListener('resize', updateUpwardReveal, { passive: true });

      return () => {
        window.removeEventListener('scroll', onWindowScroll);
        window.removeEventListener('resize', updateUpwardReveal);
        clearUpwardReveal();
        transitionCtx?.revert();
        transitionCtx = null;
        stage.classList.remove('is-bypassed');
        parentEl?.classList.remove('is-wtb-bypassed');
        const bento = getBento();
        if (bento) {
          gsap.set(bento, { clearProps: 'transform' });
        }
        clearStageVisuals();
      };
    };

    // MOBILE (< 768px) & COMPACT VIEWPORT HEIGHT (< 520px):
    // Non-pinning, non-collapsing natural scroll transition that preserves the
    // expanding axis line, "Why?" typography, and rising curved #F7FAFA portal
    // handing straight off to the real #what-we-do heading (no duplicate text,
    // no blank gap, no scroll locking, no downward collapse jump).
    const setupMobileFlowTransition = () => {
      stage.classList.remove('is-bypassed');
      parentEl?.classList.remove('is-wtb-bypassed');
      clearStageVisuals();

      const portalState = { top: 90, side: 4, bottom: 0, radius: 24 };
      applyClip(
        portalState.top,
        portalState.side,
        portalState.bottom,
        portalState.side,
        portalState.radius
      );

      const mobileCtx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top 92%',
            end: 'bottom 28%',
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        });

        // 0.00 -> 0.38: Hairline axis draws out and "Why?" rises into orange field
        tl.fromTo(
          axisLine,
          { scaleX: 0.08, opacity: 0.35 },
          { scaleX: 1, opacity: 1, duration: 0.38, ease: 'power2.out' },
          0
        );

        tl.fromTo(
          whyWord,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.36, ease: 'power3.out' },
          0.02
        );

        // 0.34 -> 0.90: Curved #F7FAFA architectural sheet sweeps upward cleanly
        // into the real #what-we-do section heading right beneath.
        tl.to(
          bridgeOut,
          { y: -44, scale: 0.94, opacity: 0, duration: 0.34, ease: 'power2.in' },
          0.34
        );

        tl.to(
          portalState,
          {
            top: 0,
            side: 0,
            bottom: 0,
            radius: 0,
            duration: 0.56,
            ease: 'power2.inOut',
            onUpdate: () =>
              applyClip(
                portalState.top,
                portalState.side,
                portalState.bottom,
                portalState.side,
                portalState.radius
              ),
          },
          0.34
        );

        tl.to(
          orangePlane,
          { opacity: 0, duration: 0.14, ease: 'none' },
          0.84
        );
      }, stage);

      return () => {
        mobileCtx.revert();
        stage.classList.remove('is-bypassed');
        parentEl?.classList.remove('is-wtb-bypassed');
        clearStageVisuals();
      };
    };

    mm.add('(min-width: 768px) and (min-height: 520px)', () =>
      setupDirectionAwareTransition(false)
    );
    mm.add('(max-width: 767px), (max-height: 519px)', () =>
      setupMobileFlowTransition()
    );

    scheduleScrollTriggerRefresh();
    document.fonts?.ready?.then(() => {
      if (alive) scheduleScrollTriggerRefresh();
    });

    return () => {
      alive = false;
      mm.revert();
      stage.classList.remove('is-bypassed');
      parentEl?.classList.remove('is-wtb-bypassed');
      clearStageVisuals();
    };
  }, []);

  return (
    <section
      ref={stageRef}
      className="wtb-stage"
      aria-label="Transition from Why Scalarow to What We Build"
    >
      <div ref={pinRef} className="wtb-stage__pin">
        {/* Layer 1: Orange Environment Curtain */}
        <div ref={orangePlaneRef} className="wtb-orange-plane">
          <div className="wtb-orange-grid" aria-hidden="true">
            <span ref={axisLineRef} className="wtb-axis-line" />
          </div>

          <div ref={bridgeOutRef} className="container wtb-bridge-out">
            <div className="wtb-bridge-word-mask">
              <span ref={whyWordRef} className="wtb-bridge-word--why">
                Why<span className="wtb-bridge-q">?</span>
              </span>
            </div>
          </div>
        </div>

        {/* Layer 2: Expanding Off-White Architectural Portal (#F7FAFA) */}
        <div ref={portalRef} className="wtb-portal">
          <div ref={bridgeInRef} className="container wtb-bridge-in">
            <div
              ref={bridgeInHeadlineRef}
              className="wtb-bridge-in__headline"
              aria-hidden="true"
            >
              <div className="wtb-line-mask">
                <span ref={buildLine1Ref} className="wtb-line">
                  What we
                </span>
              </div>
              <div className="wtb-line-mask">
                <span ref={buildLine2Ref} className="wtb-line wtb-line--accent">
                  build
                  <span className="wtb-line__badge">
                    <ArrowRight strokeWidth={2.3} />
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
