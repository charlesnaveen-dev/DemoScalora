import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  Eye,
  EyeOff,
  Monitor,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import { whatWeDoSectionContent } from '../pages/Home/homeSectionsData';
import SelectedWorkSection from '../pages/Home/sections/SelectedWorkSection';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
  scrollToTarget,
  scrollToTop,
} from '../utils/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const HEADLINE_VARIANTS = {
  'web-development': {
    shortLabel: 'Web Development',
    sentence: 'websites that bring in more customers.',
  },
  'application-development': {
    shortLabel: 'Application Development',
    sentence: 'apps that make everyday work easier.',
  },
  'software-development': {
    shortLabel: 'Software Development',
    sentence: 'software around the way your business works.',
  },
  'business-automation': {
    shortLabel: 'Business Automation',
    sentence: 'automated workflows that save your team time.',
  },
  'ai-solutions': {
    shortLabel: 'AI Solutions',
    sentence: 'AI tools that help your team work smarter.',
  },
  'digital-growth': {
    shortLabel: 'Digital Growth',
    sentence: 'your online presence to reach more customers.',
  },
};

const SERVICES = whatWeDoSectionContent.services.map((service) => ({
  ...service,
  shortLabel: HEADLINE_VARIANTS[service.id]?.shortLabel ?? service.title,
  headlineSentence: HEADLINE_VARIANTS[service.id]?.sentence ?? service.title,
}));

export default function WhatWeBuildPreview() {
  const isFramed =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('mode') === 'frame';

  const [viewportMode, setViewportMode] = useState('desktop');
  const [cleanView, setCleanView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const rootRef = useRef(null);
  const entryRef = useRef(null);
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const serviceRefs = useRef([]);
  const sentenceRefs = useRef([]);
  const progressBarRef = useRef(null);
  const headlineTlRef = useRef(null);
  const displayedIndexRef = useRef(0);

  const headingId = useId();
  const activeService = SERVICES[activeIndex] || SERVICES[0];

  const activateService = useCallback((nextIdx, { immediate = false } = {}) => {
    const clamped = Math.max(0, Math.min(SERVICES.length - 1, nextIdx));
    const prevIdx = displayedIndexRef.current;
    const reduced = prefersReducedMotion();

    if (immediate) {
      headlineTlRef.current?.kill();
      displayedIndexRef.current = clamped;
      setActiveIndex(clamped);

      sentenceRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (idx === clamped) {
          gsap.set(el, { yPercent: 0, autoAlpha: 1 });
        } else {
          gsap.set(el, {
            yPercent: idx < clamped ? -106 : 106,
            autoAlpha: 0,
          });
        }
      });

      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, {
          scaleX: (clamped + 1) / SERVICES.length,
        });
      }
      return;
    }

    if (clamped === prevIdx) return;

    displayedIndexRef.current = clamped;
    setActiveIndex(clamped);

    const prevEl = sentenceRefs.current[prevIdx];
    const nextEl = sentenceRefs.current[clamped];

    if (reduced) {
      sentenceRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          yPercent: 0,
          autoAlpha: idx === clamped ? 1 : 0,
        });
      });
      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, {
          scaleX: (clamped + 1) / SERVICES.length,
        });
      }
      return;
    }

    headlineTlRef.current?.kill();

    const dir = clamped > prevIdx ? 1 : -1;

    // Immediately park any non-participating sentences so rapid scrolling never overlaps
    sentenceRefs.current.forEach((el, idx) => {
      if (!el || idx === prevIdx || idx === clamped) return;
      gsap.set(el, {
        autoAlpha: 0,
        yPercent: idx < clamped ? -106 : 106,
      });
    });

    const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });
    headlineTlRef.current = tl;

    if (prevEl) {
      tl.to(
        prevEl,
        {
          yPercent: dir > 0 ? -106 : 106,
          autoAlpha: 0,
          duration: 0.28,
          ease: 'power3.in',
        },
        0
      );
    }

    if (nextEl) {
      tl.fromTo(
        nextEl,
        {
          yPercent: dir > 0 ? 106 : -106,
          autoAlpha: 0,
        },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.48,
          ease: 'power3.out',
        },
        0.14
      );
    }

    if (progressBarRef.current) {
      tl.to(
        progressBarRef.current,
        {
          scaleX: (clamped + 1) / SERVICES.length,
          duration: 0.46,
          ease: 'power3.out',
        },
        0.06
      );
    }
  }, []);

  useEffect(() => {
    if (viewportMode !== 'desktop' && !isFramed) return undefined;

    const root = rootRef.current;
    const section = sectionRef.current;
    const list = listRef.current;
    if (!root || !section || !list) return undefined;

    const computeIndexFromViewport = () => {
      const items = serviceRefs.current;
      if (!items.length) return 0;

      const isDesktop = window.matchMedia('(min-width: 960px)').matches;
      const focalY = window.innerHeight * (isDesktop ? 0.44 : 0.46);

      let candidate = 0;
      for (let i = 0; i < items.length; i += 1) {
        const el = items[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalY) {
          candidate = i;
        }
      }
      return candidate;
    };

    const syncFromScroll = (immediate = false) => {
      activateService(computeIndexFromViewport(), { immediate });
    };

    // Set initial non-overlapping state immediately before paint
    syncFromScroll(true);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        invalidateOnRefresh: true,
        onEnter: () => syncFromScroll(false),
        onEnterBack: () => syncFromScroll(false),
        onUpdate: () => syncFromScroll(false),
        onLeave: () => activateService(SERVICES.length - 1, { immediate: false }),
        onLeaveBack: () => activateService(0, { immediate: false }),
        onRefresh: () => syncFromScroll(true),
      });
    }, root);

    scheduleScrollTriggerRefresh();
    let alive = true;
    document.fonts?.ready?.then(() => {
      if (alive) scheduleScrollTriggerRefresh();
    });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (alive) scheduleScrollTriggerRefresh();
          })
        : null;
    resizeObserver?.observe(list);

    return () => {
      alive = false;
      headlineTlRef.current?.kill();
      resizeObserver?.disconnect();
      ctx.revert();
    };
  }, [activateService, isFramed, viewportMode]);

  const scrollToService = (index) => {
    const target = serviceRefs.current[index];
    if (!target) return;
    const isDesktop = window.matchMedia('(min-width: 960px)').matches;
    const offset = -Math.round(window.innerHeight * (isDesktop ? 0.3 : 0.34));
    scrollToTarget(target, { offset });
  };

  const scrollToSection = (key) => {
    if (key === 'top') {
      scrollToTop();
      return;
    }
    if (key === 'what-we-build' && sectionRef.current) {
      scrollToTarget(sectionRef.current, { offset: 0 });
      return;
    }
    if (key === 'selected-work') {
      const el = document.getElementById('selected-work');
      if (el) scrollToTarget(el, { offset: 0 });
    }
  };

  if (viewportMode === 'mobile' && !isFramed) {
    const iframeUrl =
      typeof window !== 'undefined'
        ? `${window.location.pathname}?mode=frame`
        : '/what-we-build-preview.html?mode=frame';

    return (
      <div className="wwbp-mobile-shell">
        <div className="wwbp-mobile-device">
          <div className="wwbp-mobile-device__bar">
            <span>390 × 844 · Mobile Preview</span>
            <span className="wwbp-mobile-device__notch" aria-hidden="true" />
            <span>Scroll Inside</span>
          </div>
          <iframe
            title="What We Build Mobile Preview"
            src={iframeUrl}
            className="wwbp-mobile-device__iframe"
          />
        </div>

        <aside className="wwbp-hud" aria-label="Preview controls">
          <div className="wwbp-hud__panel">
            <span className="wwbp-hud__phase">
              <span className="wwbp-hud__phase-dot" aria-hidden="true" />
              <span>Mobile Frame (390px)</span>
            </span>
            <span className="wwbp-hud__divider" aria-hidden="true" />
            <button
              type="button"
              className="wwbp-hud__btn"
              onClick={() => setViewportMode('desktop')}
            >
              <Monitor size={14} aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              className="wwbp-hud__btn is-active"
              onClick={() => setViewportMode('mobile')}
            >
              <Smartphone size={14} aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>
        </aside>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="wwbp-shell">
      <main className="wwbp-main">
        {/* ==============================================================
            1. ENTRY CONTEXT BAND (So the section enters & sticks naturally)
            ============================================================== */}
        <header ref={entryRef} className="wwbp-entry">
          <div className="container wwbp-entry__inner">
            <div className="wwbp-entry__meta">
              <span className="wwbp-entry__badge">
                <span className="wwbp-entry__dot" aria-hidden="true" />
                <span>ISOLATED PREVIEW · WHAT WE BUILD</span>
              </span>
              <span className="wwbp-entry__tag">Dual Scroll-Driven Choreography</span>
            </div>

            <div className="wwbp-entry__copy">
              <p className="wwbp-entry__kicker">02 / WHY SCALAROW → 03 / WHAT WE BUILD</p>
              <h1 className="wwbp-entry__title">
                Scroll down to experience the{' '}
                <span className="wwbp-entry__accent">synchronised</span> services
                narrative.
              </h1>
              <p className="wwbp-entry__sub">
                The right-side service list drives the sticky left headline through
                all six capabilities, then releases naturally into Selected Work.
              </p>
            </div>

            <button
              type="button"
              className="wwbp-entry__cue"
              onClick={() => scrollToSection('what-we-build')}
            >
              <span>Enter 03 / WHAT WE BUILD</span>
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* ==============================================================
            2. WHAT WE BUILD — DUAL SCROLL-DRIVEN SECTION
            ============================================================== */}
        <section
          id="what-we-build"
          ref={sectionRef}
          className="wwbp-section"
          aria-labelledby={headingId}
        >
          <div className="container wwbp-layout">
            {/* LEFT COLUMN: STICKY DYNAMIC HEADLINE */}
            <header className="wwbp-heading">
              <div className="wwbp-eyebrow-row">
                <span className="wwbp-eyebrow">
                  <span className="wwbp-eyebrow__dot" aria-hidden="true" />
                  <span>03 / WHAT WE BUILD</span>
                </span>
                <span className="tabular-num wwbp-counter" aria-hidden="true">
                  <span className="wwbp-counter__active">{activeService.num}</span>
                  <span className="wwbp-counter__sep">/</span>
                  <span>0{SERVICES.length}</span>
                </span>
              </div>

              <h2 id={headingId} className="wwbp-headline">
                <span className="wwbp-headline__lead">We build</span>
                <span className="wwbp-headline__stage">
                  {SERVICES.map((service, idx) => (
                    <span
                      key={service.id}
                      ref={(el) => {
                        sentenceRefs.current[idx] = el;
                      }}
                      className="wwbp-headline__sentence"
                      aria-hidden={idx !== activeIndex}
                    >
                      {service.headlineSentence}
                    </span>
                  ))}
                </span>
              </h2>

              <span className="visually-hidden" aria-live="polite">
                {`We build ${activeService.headlineSentence}`}
              </span>

              <div className="wwbp-progress" aria-hidden="true">
                <span ref={progressBarRef} className="wwbp-progress__bar" />
              </div>
            </header>

            {/* RIGHT COLUMN: SCROLL-DRIVEN SERVICE LIST */}
            <div className="wwbp-content">
              <p className="wwbp-intro">{whatWeDoSectionContent.subtext}</p>

              <ol ref={listRef} className="wwbp-services">
                {SERVICES.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li
                      key={service.id}
                      ref={(el) => {
                        serviceRefs.current[idx] = el;
                      }}
                      className={`wwbp-service${isActive ? ' is-active' : ''}`}
                      data-service-index={idx}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <span
                        className="wwbp-service__active-rule"
                        aria-hidden="true"
                      />
                      <article>
                        <div className="wwbp-service__meta">
                          <span className="wwbp-service__num">{service.num}</span>
                          <span>{service.category}</span>
                          {service.badge && (
                            <span className="wwbp-service__badge">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="wwbp-service__title">{service.title}</h3>

                        <p className="wwbp-service__description">
                          {service.description}
                        </p>

                        {service.tags?.length > 0 && (
                          <ul
                            className="wwbp-service__tags"
                            aria-label={`${service.title} capabilities`}
                          >
                            {service.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        )}

                        <a
                          href={`#${service.id}`}
                          className="wwbp-service__link"
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToService(idx);
                          }}
                          aria-label={`${whatWeDoSectionContent.ctaLabel}: ${service.title}`}
                        >
                          {whatWeDoSectionContent.ctaLabel}
                        </a>
                      </article>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* ==============================================================
            3. NEXT HOMEPAGE SECTION CONTINUATION (Natural release check)
            ============================================================== */}
        <SelectedWorkSection id="selected-work" />
      </main>

      {/* ==============================================================
          4. SUBTLE FLOATING PREVIEW CONTROLS (Hidden in iframe mode)
          ============================================================== */}
      {!isFramed && (
        <aside className="wwbp-hud" aria-label="What We Build preview controls">
          {cleanView ? (
            <button
              type="button"
              className="wwbp-hud__show-btn"
              onClick={() => setCleanView(false)}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Preview Controls</span>
            </button>
          ) : (
            <div className="wwbp-hud__panel">
              <span className="wwbp-hud__phase" aria-live="polite">
                <span className="wwbp-hud__phase-dot" aria-hidden="true" />
                <span>
                  {activeService.num} · {activeService.shortLabel}
                </span>
              </span>

              <span className="wwbp-hud__divider" aria-hidden="true" />

              <div
                className="wwbp-hud__jumps"
                role="group"
                aria-label="Jump to service state"
              >
                {SERVICES.map((service, idx) => (
                  <button
                    key={service.id}
                    type="button"
                    className={`wwbp-hud__btn wwbp-hud__btn--num${
                      idx === activeIndex ? ' is-active' : ''
                    }`}
                    onClick={() => scrollToService(idx)}
                    aria-label={`Jump to ${service.num} ${service.shortLabel}`}
                  >
                    {service.num}
                  </button>
                ))}
                <button
                  type="button"
                  className="wwbp-hud__btn"
                  onClick={() => scrollToSection('selected-work')}
                >
                  Next
                </button>
              </div>

              <span
                className="wwbp-hud__divider wwbp-hud__jumps"
                aria-hidden="true"
              />

              <button
                type="button"
                className={`wwbp-hud__btn ${
                  viewportMode === 'desktop' ? 'is-active' : ''
                }`}
                onClick={() => setViewportMode('desktop')}
              >
                <Monitor size={14} aria-hidden="true" />
                <span>Desktop</span>
              </button>

              <button
                type="button"
                className={`wwbp-hud__btn ${
                  viewportMode === 'mobile' ? 'is-active' : ''
                }`}
                onClick={() => setViewportMode('mobile')}
              >
                <Smartphone size={14} aria-hidden="true" />
                <span>Mobile</span>
              </button>

              <button
                type="button"
                className="wwbp-hud__btn wwbp-hud__btn--ghost"
                onClick={() => scrollToSection('top')}
                title="Replay from top"
                aria-label="Replay from top"
              >
                <RotateCcw size={13} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="wwbp-hud__btn wwbp-hud__btn--ghost"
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
