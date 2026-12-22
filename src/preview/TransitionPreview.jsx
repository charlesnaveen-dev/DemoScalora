import { Fragment, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Monitor,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import { whyChooseUsContent } from '../pages/Home/sections/whyChooseUsData';
import { whatWeDoSectionContent } from '../pages/Home/homeSectionsData';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
  scrollToTarget,
  scrollToTop,
} from '../utils/motion';
import thinkingPersonWebp from '../assets/why-scalarow-thinking.webp';
import thinkingPersonPng from '../assets/why-scalarow-thinking.png';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function MaskedWords({ text, className = '' }) {
  const words = text.split(' ');
  return words.map((word, idx) => (
    <Fragment key={`${word}-${idx}`}>
      <span className="ct-word-mask">
        <span className={`ct-word ${className}`.trim()} data-wwd-word>
          {word}
        </span>
      </span>
      {idx < words.length - 1 ? ' ' : null}
    </Fragment>
  ));
}

const PHASE_LABELS = {
  why: 'Why Scalarow',
  A: 'Phase A · Conclusion',
  B: 'Phase B · Colour Field',
  C: 'Phase C · Bridge',
  D: 'Phase D · What We Build',
};

export default function TransitionPreview() {
  const isFramed =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('mode') === 'frame';

  const [viewportMode, setViewportMode] = useState('desktop');
  const [cleanView, setCleanView] = useState(false);
  const [activePhase, setActivePhase] = useState('why');

  const rootRef = useRef(null);
  const whySectionRef = useRef(null);
  const qmarkRef = useRef(null);
  const stageRef = useRef(null);
  const pinRef = useRef(null);
  const orangePlaneRef = useRef(null);
  const axisLineRef = useRef(null);
  const bridgeOutRef = useRef(null);
  const kickerRef = useRef(null);
  const whyWordRef = useRef(null);
  const portalRef = useRef(null);
  const bridgeInRef = useRef(null);
  const bridgeInMetaRef = useRef(null);
  const buildLine1Ref = useRef(null);
  const buildLine2Ref = useRef(null);
  const wwdSectionRef = useRef(null);

  const whyHeadingId = useId();
  const wwdHeadingId = useId();

  const { eyebrow, heading, intro, principles } = whyChooseUsContent;
  const leftPrinciples = principles.slice(0, 3);
  const tallPrinciple = principles[3];

  useEffect(() => {
    if (viewportMode !== 'desktop' && !isFramed) return undefined;

    const root = rootRef.current;
    const whySection = whySectionRef.current;
    const stage = stageRef.current;
    const pin = pinRef.current;
    const portal = portalRef.current;
    const wwdSection = wwdSectionRef.current;

    if (!root || !whySection || !stage || !pin || !portal || !wwdSection) {
      return undefined;
    }

    if (prefersReducedMotion()) {
      setActivePhase('D');
      return undefined;
    }

    const mm = gsap.matchMedia(root);

    const applyClip = (top, right, bottom, left, radius) => {
      portal.style.clipPath = `inset(${top.toFixed(2)}% ${right.toFixed(
        2
      )}% ${bottom.toFixed(2)}% ${left.toFixed(2)}% round ${radius.toFixed(
        1
      )}px)`;
    };

    const registerSharedSectionChoreography = () => {
      // Gentle thinking-person parallax inside Why Scalarow
      const visualPicture = qmarkRef.current?.querySelector(
        '.why-u__visual-picture'
      );
      if (visualPicture) {
        gsap.to(visualPicture, {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: whySection,
            start: 'top top',
            end: 'bottom 35%',
            scrub: 0.65,
          },
        });
      }

      // Progressive principle cards reveal (preserves existing card entrance feel)
      const cards = whySection.querySelectorAll('[data-wcu-card]');
      cards.forEach((card, idx) => {
        gsap.from(card, {
          y: 30,
          scale: 0.975,
          autoAlpha: 0,
          duration: 0.65,
          delay: idx * 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // Phase tracking triggers for the preview HUD
      ScrollTrigger.create({
        trigger: whySection,
        start: 'top 60%',
        end: 'bottom 55%',
        onEnter: () => setActivePhase('why'),
        onEnterBack: () => setActivePhase('why'),
      });

      ScrollTrigger.create({
        trigger: wwdSection,
        start: 'top 58%',
        end: 'bottom bottom',
        refreshPriority: -1,
        onEnter: () => setActivePhase('D'),
        onEnterBack: () => setActivePhase('D'),
        onLeaveBack: () => setActivePhase('C'),
      });

      // PHASE D: Masked headline + intro + progressive service list reveal
      const wwdEyebrow = wwdSection.querySelector('[data-wwd-eyebrow]');
      const wwdWords = wwdSection.querySelectorAll('[data-wwd-word]');
      const wwdIntro = wwdSection.querySelector('[data-wwd-intro]');
      const wwdTopRule = wwdSection.querySelector('[data-wwd-top-rule]');

      if (wwdEyebrow) {
        gsap.fromTo(
          wwdEyebrow,
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wwdSection,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (wwdWords.length > 0) {
        gsap.fromTo(
          wwdWords,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.72,
            stagger: 0.045,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wwdSection,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (wwdIntro) {
        gsap.fromTo(
          wwdIntro,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.68,
            delay: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wwdSection,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (wwdTopRule) {
        gsap.fromTo(
          wwdTopRule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wwdTopRule,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      wwdSection.querySelectorAll('[data-wwd-service]').forEach((service) => {
        const rule = service.querySelector('[data-wwd-service-rule]');
        gsap.fromTo(
          service,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: service,
              start: 'top 90%',
              end: 'top 66%',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: service,
                start: 'top 84%',
                end: 'top 62%',
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    };

    // DESKTOP CHOREOGRAPHY (>= 960px)
    // Symmetrical 22px-rounded off-white architectural aperture expanding
    // outward from the Why Scalarow orange field into full-bleed #F7FAFA.
    mm.add('(min-width: 960px)', () => {
      registerSharedSectionChoreography();

      const bento = whySection.querySelector('.why-u__bento');
      const portalState = { top: 48.5, side: 36, bottom: 48.5, radius: 22 };
      applyClip(
        portalState.top,
        portalState.side,
        portalState.bottom,
        portalState.side,
        portalState.radius
      );

      gsap.set(bridgeInEl(), { scale: 1.07, y: 42, opacity: 1 });
      gsap.set(bridgeInMetaRef.current, { y: 16, opacity: 0 });
      gsap.set(buildLine1Ref.current, { yPercent: 112 });
      gsap.set(buildLine2Ref.current, { yPercent: 112 });

      // Phase A: Cards breathe & "WHY?" enters smoothly as transition approaches
      const approachTl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 92%',
          end: 'top top',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress > 0.15 && self.progress < 1) {
              setActivePhase('A');
            }
          },
        },
      });

      if (bento) {
        approachTl.to(bento, { y: -20, ease: 'none' }, 0);
      }

      approachTl.fromTo(
        axisLineRef.current,
        { scaleX: 0.06, opacity: 0.3 },
        { scaleX: 1, opacity: 1, ease: 'power2.out' },
        0
      );

      approachTl.fromTo(
        kickerRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      approachTl.fromTo(
        whyWordRef.current,
        { yPercent: 108 },
        { yPercent: 0, ease: 'power3.out' },
        0.08
      );

      // Phase B + C: Pinned Colour-Field Aperture + Typographic Bridge
      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=145%',
          pin,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!self.isActive) return;
            const p = self.progress;
            if (p < 0.2) setActivePhase('A');
            else if (p < 0.56) setActivePhase('B');
            else setActivePhase('C');
          },
        },
      });

      // 0.00 -> 0.22: Aperture cracks open while WHY? & kicker lift cleanly clear
      pinTl.to(
        kickerRef.current,
        { y: -30, opacity: 0, duration: 0.14, ease: 'power2.in' },
        0.02
      );

      pinTl.to(
        bridgeOutRef.current,
        { y: -155, scale: 0.94, opacity: 0, duration: 0.24, ease: 'power2.in' },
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

      // 0.26 -> 0.68: Full colour-field transformation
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
        orangePlaneRef.current,
        { scale: 1.05, duration: 0.44, ease: 'none' },
        0.24
      );

      pinTl.to(
        orangePlaneRef.current,
        { autoAlpha: 0, duration: 0.1, ease: 'none' },
        0.66
      );

      // Reveal WHAT WE BUILD once portal has widened cleanly
      pinTl.to(
        bridgeInEl(),
        { scale: 1, y: 0, duration: 0.32, ease: 'power2.out' },
        0.46
      );

      pinTl.to(
        bridgeInMetaRef.current,
        { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' },
        0.5
      );

      pinTl.to(
        buildLine1Ref.current,
        { yPercent: 0, duration: 0.26, ease: 'power3.out' },
        0.48
      );

      pinTl.to(
        buildLine2Ref.current,
        { yPercent: 0, duration: 0.26, ease: 'power3.out' },
        0.54
      );

      // 0.82 -> 1.00: Brief editorial hold, then lift smoothly as What We Build enters
      pinTl.to(
        bridgeInEl(),
        { y: -52, opacity: 0, duration: 0.18, ease: 'power2.in' },
        0.82
      );
    });

    // MOBILE CHOREOGRAPHY (< 960px)
    // Rising full-width curved architectural sheet sweeping vertically
    // to match natural mobile thumb momentum, with tighter scroll budget.
    mm.add('(max-width: 959px)', () => {
      registerSharedSectionChoreography();

      const portalState = { top: 88, side: 4, bottom: 0, radius: 26 };
      applyClip(
        portalState.top,
        portalState.side,
        portalState.bottom,
        portalState.side,
        portalState.radius
      );

      gsap.set(bridgeInEl(), { scale: 1.04, y: 36, opacity: 1 });
      gsap.set(bridgeInMetaRef.current, { y: 14, opacity: 0 });
      gsap.set(buildLine1Ref.current, { yPercent: 108 });
      gsap.set(buildLine2Ref.current, { yPercent: 108 });

      const approachTl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 92%',
          end: 'top top',
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress > 0.15 && self.progress < 1) {
              setActivePhase('A');
            }
          },
        },
      });

      approachTl.fromTo(
        axisLineRef.current,
        { scaleX: 0.08, opacity: 0.35 },
        { scaleX: 1, opacity: 1, ease: 'power2.out' },
        0
      );

      approachTl.fromTo(
        kickerRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      approachTl.fromTo(
        whyWordRef.current,
        { yPercent: 104 },
        { yPercent: 0, ease: 'power3.out' },
        0.08
      );

      const pinTl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=105%',
          pin,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!self.isActive) return;
            const p = self.progress;
            if (p < 0.18) setActivePhase('A');
            else if (p < 0.56) setActivePhase('B');
            else setActivePhase('C');
          },
        },
      });

      // Rising architectural off-white sheet sweeps up from bottom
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
        orangePlaneRef.current,
        { autoAlpha: 0, duration: 0.08, ease: 'none' },
        0.64
      );

      pinTl.to(
        bridgeOutRef.current,
        { y: -78, scale: 0.92, opacity: 0, duration: 0.44, ease: 'power2.in' },
        0.04
      );

      pinTl.to(
        bridgeInEl(),
        { scale: 1, y: 0, duration: 0.46, ease: 'power2.out' },
        0.24
      );

      pinTl.to(
        bridgeInMetaRef.current,
        { y: 0, opacity: 1, duration: 0.24, ease: 'power2.out' },
        0.34
      );

      pinTl.to(
        buildLine1Ref.current,
        { yPercent: 0, duration: 0.34, ease: 'power3.out' },
        0.26
      );

      pinTl.to(
        buildLine2Ref.current,
        { yPercent: 0, duration: 0.34, ease: 'power3.out' },
        0.33
      );

      // Brief hold, then hand off into What We Build
      pinTl.to(
        bridgeInEl(),
        { y: -42, opacity: 0, duration: 0.18, ease: 'power2.in' },
        0.82
      );
    });

    function bridgeInEl() {
      return bridgeInRef.current;
    }

    scheduleScrollTriggerRefresh();
    let alive = true;
    document.fonts?.ready?.then(() => {
      if (alive) scheduleScrollTriggerRefresh();
    });

    return () => {
      alive = false;
      mm.revert();
    };
  }, [viewportMode, isFramed]);

  const jumpTo = (target) => {
    if (target === 'top') {
      scrollToTop(false);
      return;
    }
    if (target === 'cards') {
      const bento = whySectionRef.current?.querySelector('.why-u__bento');
      if (bento) scrollToTarget(bento, { offset: -64 });
      return;
    }
    if (target === 'transition') {
      if (stageRef.current) scrollToTarget(stageRef.current, { offset: 0 });
      return;
    }
    if (target === 'wwd') {
      if (wwdSectionRef.current) {
        scrollToTarget(wwdSectionRef.current, { offset: 0 });
      }
    }
  };

  if (!isFramed && viewportMode === 'mobile') {
    return (
      <div className="ct-mobile-shell">
        <div className="ct-mobile-device" aria-label="Mobile preview frame (390px)">
          <div className="ct-mobile-device__bar">
            <span>390 × 844 · Mobile Choreography</span>
            <span className="ct-mobile-device__notch" aria-hidden="true" />
            <span>Scroll Inside</span>
          </div>
          <iframe
            title="Scalarow Transition Mobile Preview"
            src="/transition-preview.html?mode=frame"
            className="ct-mobile-device__iframe"
          />
        </div>

        <aside className="ct-hud" aria-label="Preview controls">
          <div className="ct-hud__panel">
            <button
              type="button"
              className="ct-hud__btn"
              onClick={() => setViewportMode('desktop')}
            >
              <Monitor size={14} aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              className="ct-hud__btn is-active"
              onClick={() => setViewportMode('mobile')}
            >
              <Smartphone size={14} aria-hidden="true" />
              <span>Mobile 390px</span>
            </button>
          </div>
        </aside>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="ct-preview">
      <main>
        {/* ==============================================================
            1. EXISTING WHY SCALAROW SECTION (Preserved Visual Identity)
            ============================================================== */}
        <section
          id="why-scalarow"
          ref={whySectionRef}
          className="why-u"
          aria-labelledby={whyHeadingId}
        >
          <div className="why-u__horizon" aria-hidden="true">
            <div className="why-u__horizon-line" />
            <div className="why-u__horizon-accent" />
          </div>

          <div className="container why-u__inner">
            <header className="why-u__opening">
              <div className="why-u__qmark-col" aria-hidden="true">
                <div ref={qmarkRef} className="why-u__visual-stage">
                  <picture className="why-u__visual-picture">
                    <source srcSet={thinkingPersonWebp} type="image/webp" />
                    <img
                      src={thinkingPersonPng}
                      alt=""
                      width={297}
                      height={472}
                      decoding="async"
                      className="why-u__visual-img"
                    />
                  </picture>
                </div>
              </div>

              <div className="why-u__copy-col">
                <span className="why-u__eyebrow">
                  <span className="why-u__eyebrow-dot" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </span>

                <h2 id={whyHeadingId} className="why-u__title">
                  <span className="why-u__title-lead">{heading.lineOne}</span>
                  <span className="why-u__title-row">
                    <span className="why-u__title-arrow" aria-hidden="true">
                      <ArrowRight size={26} strokeWidth={2.4} />
                    </span>
                    <span className="why-u__title-highlight">
                      {heading.lineTwo}
                    </span>
                    <span className="why-u__title-q" aria-hidden="true">
                      {heading.punctuation}
                    </span>
                  </span>
                </h2>

                <p className="why-u__intro">{intro}</p>
              </div>
            </header>

            <div className="why-u__bento">
              <div className="why-u__bento-left">
                {leftPrinciples.map((item) => (
                  <article
                    key={item.id}
                    data-wcu-card
                    className={`why-u__card why-u__card--${item.slot} why-u__card--${item.accent}`}
                  >
                    <div className="why-u__card-top">
                      <span className="tabular-num why-u__card-num">
                        {item.num}
                      </span>
                      <span className="why-u__card-tag">{item.tag}</span>
                    </div>
                    <h3 className="why-u__card-title">{item.title}</h3>
                    <p className="why-u__card-desc">{item.description}</p>
                  </article>
                ))}
              </div>

              {tallPrinciple && (
                <article
                  data-wcu-card
                  className={`why-u__card why-u__card--tall why-u__card--${tallPrinciple.accent}`}
                >
                  <div className="why-u__card-top">
                    <span className="tabular-num why-u__card-num">
                      {tallPrinciple.num}
                    </span>
                    <span className="why-u__card-tag">{tallPrinciple.tag}</span>
                  </div>

                  <div className="why-u__card-tall-body">
                    <h3 className="why-u__card-title why-u__card-title--tall">
                      {tallPrinciple.title}
                    </h3>
                    <p className="why-u__card-desc">
                      {tallPrinciple.description}
                    </p>
                  </div>

                  <div className="why-u__card-tall-accent" aria-hidden="true">
                    <span className="why-u__tall-line" />
                    <span className="why-u__tall-pill">
                      Continuous Partnership
                    </span>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* ==============================================================
            2. CINEMATIC COLOUR TRANSFORMATION + TYPOGRAPHIC BRIDGE
            ============================================================== */}
        <section
          ref={stageRef}
          className="ct-stage"
          aria-label="Transition from Why Scalarow to What We Build"
        >
          <div ref={pinRef} className="ct-stage__pin">
            {/* Layer 1: Orange Environment Curtain */}
            <div ref={orangePlaneRef} className="ct-orange-plane">
              <div className="ct-orange-grid" aria-hidden="true">
                <div className="ct-axis-tick">
                  <span>02 / why scalarow</span>
                  <span>03 / what we build</span>
                </div>
                <span ref={axisLineRef} className="ct-axis-line" />
              </div>

              <div ref={bridgeOutRef} className="container ct-bridge-out">
                <span ref={kickerRef} className="ct-bridge-kicker">
                  <span className="ct-bridge-kicker__dot" aria-hidden="true" />
                  <span>02 → 03</span>
                </span>
                <div className="ct-bridge-word-mask">
                  <span ref={whyWordRef} className="ct-bridge-word--why">
                    WHY<span className="ct-bridge-q">?</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Layer 2: Expanding Off-White Architectural Portal (#F7FAFA) */}
            <div ref={portalRef} className="ct-portal">
              <div ref={bridgeInRef} className="container ct-bridge-in">
                <div ref={bridgeInMetaRef} className="ct-bridge-in__meta">
                  <span className="ct-bridge-in__dot" aria-hidden="true" />
                  <span>03 / what we build</span>
                </div>

                <div className="ct-bridge-in__headline" aria-hidden="true">
                  <div className="ct-line-mask">
                    <span ref={buildLine1Ref} className="ct-line">
                      what we
                    </span>
                  </div>
                  <div className="ct-line-mask">
                    <span
                      ref={buildLine2Ref}
                      className="ct-line ct-line--accent"
                    >
                      build
                      <span className="ct-line__badge">
                        <ArrowRight strokeWidth={2.3} />
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            3. EXISTING WHAT WE BUILD SECTION (Preserved Layout & Content)
            ============================================================== */}
        <section
          id="what-we-do"
          ref={wwdSectionRef}
          className="wwd-section"
          aria-labelledby={wwdHeadingId}
        >
          <div className="container wwd-layout">
            <header className="wwd-heading">
              <span
                className="home-eyebrow wwd-heading__eyebrow"
                data-wwd-eyebrow
              >
                {whatWeDoSectionContent.eyebrow}
              </span>
              <h2 id={wwdHeadingId} className="wwd-heading__title">
                <span>
                  <MaskedWords text={whatWeDoSectionContent.headingLead} />
                </span>
                <span className="wwd-heading__highlight">
                  <MaskedWords text={whatWeDoSectionContent.headingHighlight} />
                </span>
              </h2>
            </header>

            <div className="wwd-content">
              <p className="wwd-intro" data-wwd-intro>
                {whatWeDoSectionContent.subtext}
              </p>

              <ol className="wwd-services">
                <span
                  className="ct-wwd-top-rule"
                  data-wwd-top-rule
                  aria-hidden="true"
                />
                {whatWeDoSectionContent.services.map((service) => (
                  <li key={service.id} className="wwd-service" data-wwd-service>
                    <article>
                      <div className="wwd-service__meta">
                        <span className="wwd-service__num">{service.num}</span>
                        <span>{service.category}</span>
                        {service.badge && (
                          <span className="wwd-service__badge">
                            {service.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="wwd-service__title">{service.title}</h3>
                      <p className="wwd-service__description">
                        {service.description}
                      </p>
                      {service.tags?.length > 0 && (
                        <ul
                          className="wwd-service__tags"
                          aria-label={`${service.title} capabilities`}
                        >
                          {service.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                          ))}
                        </ul>
                      )}
                      <a
                        href={`#${service.id}`}
                        className="wwd-service__link"
                        onClick={(e) => e.preventDefault()}
                        aria-label={`${whatWeDoSectionContent.ctaLabel}: ${service.title}`}
                      >
                        {whatWeDoSectionContent.ctaLabel}
                      </a>
                    </article>
                    <span
                      className="ct-service-rule"
                      data-wwd-service-rule
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      {/* Subtle Floating Preview Controls (hidden in iframe mobile mode) */}
      {!isFramed && (
        <aside className="ct-hud" aria-label="Transition preview controls">
          {cleanView ? (
            <button
              type="button"
              className="ct-hud__show-btn"
              onClick={() => setCleanView(false)}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Preview Controls</span>
            </button>
          ) : (
            <div className="ct-hud__panel">
              <span className="ct-hud__phase" aria-live="polite">
                <span className="ct-hud__phase-dot" aria-hidden="true" />
                <span>{PHASE_LABELS[activePhase]}</span>
              </span>

              <span className="ct-hud__divider" aria-hidden="true" />

              <div className="ct-hud__jumps" role="group" aria-label="Jump to section">
                <button
                  type="button"
                  className="ct-hud__btn"
                  onClick={() => jumpTo('top')}
                >
                  Why
                </button>
                <button
                  type="button"
                  className="ct-hud__btn"
                  onClick={() => jumpTo('cards')}
                >
                  Cards
                </button>
                <button
                  type="button"
                  className="ct-hud__btn"
                  onClick={() => jumpTo('transition')}
                >
                  Transition
                </button>
                <button
                  type="button"
                  className="ct-hud__btn"
                  onClick={() => jumpTo('wwd')}
                >
                  What We Build
                </button>
              </div>

              <span className="ct-hud__divider ct-hud__jumps" aria-hidden="true" />

              <button
                type="button"
                className={`ct-hud__btn ${viewportMode === 'desktop' ? 'is-active' : ''}`}
                onClick={() => setViewportMode('desktop')}
              >
                <Monitor size={14} aria-hidden="true" />
                <span>Desktop</span>
              </button>

              <button
                type="button"
                className={`ct-hud__btn ${viewportMode === 'mobile' ? 'is-active' : ''}`}
                onClick={() => setViewportMode('mobile')}
              >
                <Smartphone size={14} aria-hidden="true" />
                <span>Mobile</span>
              </button>

              <button
                type="button"
                className="ct-hud__btn ct-hud__btn--ghost"
                onClick={() => jumpTo('top')}
                title="Replay from top"
                aria-label="Replay from top"
              >
                <RotateCcw size={13} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="ct-hud__btn ct-hud__btn--ghost"
                onClick={() => setCleanView(true)}
                title="Hide controls"
                aria-label="Hide controls"
              >
                <EyeOff size={13} aria-hidden="true" />
              </button>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
