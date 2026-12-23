import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
} from '../../../utils/motion';
import './WhyToBuildTransition.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll-driven architectural colour-field transition and typographic bridge
 * connecting WhyChooseUsSection ("WHY SCALAROW?") into WhatWeDoSection.
 *
 * Uses a single stable pinned timeline (no runtime DOM collapsing or scroll
 * hijacking) so document height never shifts mid-scroll and rapid/reverse
 * scrolling always renders reliably.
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

    const applyClip = (top, right, bottom, left, radius) => {
      portal.style.clipPath = `inset(${top.toFixed(2)}% ${right.toFixed(
        2
      )}% ${bottom.toFixed(2)}% ${left.toFixed(2)}% round ${radius.toFixed(
        1
      )}px)`;
    };

    const getBento = () =>
      document.querySelector('#why-scalarow .why-u__bento');

    const mm = gsap.matchMedia(stage);

    // DESKTOP CHOREOGRAPHY (>= 960px)
    // Symmetrical 22px-rounded off-white architectural aperture expanding
    // outward from the Why Scalarow orange field into full-bleed #F7FAFA.
    mm.add('(min-width: 960px)', () => {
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

      // Phase A: Cards breathe & "WHY?" enters smoothly as transition approaches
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

      return () => {
        if (bento) {
          gsap.set(bento, { clearProps: 'transform' });
        }
      };
    });

    // TABLET & MOBILE CHOREOGRAPHY (< 960px)
    // Rising full-width curved architectural sheet sweeping vertically
    // to match natural thumb momentum, with tighter scroll budget.
    mm.add('(max-width: 959px)', () => {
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
          end: '+=90%',
          pin,
          scrub: 0.45,
          anticipatePin: 1,
          refreshPriority: 1,
          invalidateOnRefresh: true,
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
        { y: -42, opacity: 0, duration: 0.18, ease: 'power2.in' },
        0.82
      );
    });

    scheduleScrollTriggerRefresh();
    document.fonts?.ready?.then(() => {
      if (alive) scheduleScrollTriggerRefresh();
    });

    return () => {
      alive = false;
      mm.revert();
      portal.style.clipPath = '';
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
                WHY<span className="wtb-bridge-q">?</span>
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
                  what we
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
