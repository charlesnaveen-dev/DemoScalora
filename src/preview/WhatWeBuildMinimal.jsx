import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Monitor, Smartphone } from 'lucide-react';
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

const SERVICES = [
  {
    id: 'web-development',
    num: '01',
    category: 'Build',
    title: 'Web Development',
    editorialLead: 'websites',
    editorialItalic: 'that bring in',
    editorialTail: 'more customers.',
    description:
      'Purposeful, fast-loading websites crafted around your audience to turn online visits into measurable business inquiries.',
    proportion: 'wide',
    expTone: 'light',
  },
  {
    id: 'application-development',
    num: '02',
    category: 'Build',
    title: 'Application Development',
    editorialLead: 'apps built',
    editorialItalic: 'for everyday',
    editorialTail: 'clarity.',
    description:
      'Customer portals and internal applications engineered for smooth interaction, reliability, and intuitive daily use.',
    proportion: 'tall',
    expTone: 'dark',
  },
  {
    id: 'software-development',
    num: '03',
    category: 'Build',
    title: 'Software Development',
    editorialLead: 'software',
    editorialItalic: 'shaped around',
    editorialTail: 'your operations.',
    description:
      'Custom software architectures and internal systems tailored to the way your business runs and structured to scale.',
    proportion: 'wide',
    expTone: 'light',
  },
  {
    id: 'business-automation',
    num: '04',
    category: 'Automate',
    title: 'Business Automation',
    editorialLead: 'connected',
    editorialItalic: 'workflows',
    editorialTail: 'that save time.',
    description:
      'Seamless tool integrations and automated pipelines that remove repetitive manual work across CRM and daily operations.',
    proportion: 'tall',
    expTone: 'aqua',
  },
  {
    id: 'ai-solutions',
    num: '05',
    category: 'Automate',
    title: 'AI Solutions',
    editorialLead: 'practical',
    editorialItalic: 'AI tools',
    editorialTail: 'for faster teams.',
    description:
      'Grounded AI assistants, knowledge search, and intelligent workflows designed to help teams respond faster and work smarter.',
    proportion: 'wide',
    expTone: 'dark',
  },
  {
    id: 'digital-growth',
    num: '06',
    category: 'Grow',
    title: 'Digital Growth',
    editorialLead: 'digital reach',
    editorialItalic: 'structured',
    editorialTail: 'to compound.',
    description:
      'Technical SEO, Core Web Vitals performance, and conversion refinement that help your digital presence deliver lasting value.',
    proportion: 'tall',
    expTone: 'light',
  },
];

const DIRECTIONS = {
  A: {
    id: 'A',
    label: 'A · Typography-Led',
    name: 'Typography-Led Editorial',
    summary:
      'Unified warm-white cards, large Satoshi + Playfair italic titles, generous whitespace, and sharp 2px corners.',
  },
  B: {
    id: 'B',
    label: 'B · Structured Minimalist',
    name: 'Structured Minimalist',
    summary:
      'Clean Swiss alignment of index, category, title, description, and arrow across soft tonal Scalarow surfaces.',
  },
  C: {
    id: 'C',
    label: 'C · Experimental Editorial',
    name: 'Experimental Editorial',
    summary:
      'Alternating light, obsidian, and soft-aqua surfaces with asymmetric positioning and varied card proportions.',
  },
};

function getInitialDirection() {
  if (typeof window === 'undefined') return 'A';
  const param = new URLSearchParams(window.location.search)
    .get('dir')
    ?.toUpperCase();
  return param && DIRECTIONS[param] ? param : 'A';
}

export default function WhatWeBuildMinimal() {
  const isFramed =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('mode') === 'frame';

  const [direction, setDirection] = useState(getInitialDirection);
  const [viewportMode, setViewportMode] = useState('desktop');
  const [activeIndex, setActiveIndex] = useState(0);

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const pinRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const headingId = useId();
  const activeDirection = DIRECTIONS[direction];

  const handleSelectDirection = (nextDir) => {
    if (nextDir === direction) return;
    setDirection(nextDir);
    setActiveIndex(0);

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('dir', nextDir);
      window.history.replaceState({}, '', url.toString());
    }

    scrollToTop(true);
  };

  useEffect(() => {
    if (viewportMode !== 'desktop' && !isFramed) return undefined;

    const root = rootRef.current;
    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!root || !pin || !viewport || !track) return undefined;

    const cardEls = cardRefs.current.filter(Boolean);
    if (cardEls.length === 0) return undefined;

    const reduced = prefersReducedMotion();

    const resetInlineCardStyles = () => {
      gsap.set(track, { clearProps: 'transform' });
      cardEls.forEach((el) => {
        el.style.opacity = '';
        el.style.filter = '';
      });
    };

    if (reduced) {
      resetInlineCardStyles();
      return undefined;
    }

    const mm = gsap.matchMedia(root);

    // DESKTOP: ScrollTrigger vertical-to-horizontal choreography
    mm.add('(min-width: 960px)', () => {
      let cachedCenters = [];
      let focalX = 0;
      let startX = 0;
      let endX = 0;
      let travel = 0;
      let avgStep = 500;
      let lastIdx = -1;

      const measureTrack = () => {
        cachedCenters = cardEls.map(
          (el) => el.offsetLeft + el.offsetWidth / 2
        );
        const vpWidth = viewport.clientWidth || window.innerWidth;
        focalX = vpWidth * 0.45;
        startX = focalX - cachedCenters[0];
        endX = focalX - cachedCenters[cachedCenters.length - 1];
        travel = endX - startX;

        const span = cachedCenters[cachedCenters.length - 1] - cachedCenters[0];
        avgStep = Math.max(280, span / Math.max(1, cardEls.length - 1));
      };

      const updateFocus = (progress) => {
        const currentX = startX + travel * progress;
        let closestIdx = 0;
        let closestAbs = Infinity;

        cardEls.forEach((el, idx) => {
          const cardX = currentX + cachedCenters[idx];
          const normDist = (cardX - focalX) / avgStep;
          const absDist = Math.abs(normDist);

          if (absDist < closestAbs) {
            closestAbs = absDist;
            closestIdx = idx;
          }

          let opacity = 1;
          let blurPx = 0;

          if (normDist < 0) {
            // Passed cards on the left: subtle fade + light editorial blur
            const d = Math.min(1.25, absDist);
            opacity = 1 - d * 0.56;
            blurPx = d * 2.1;
          } else {
            // Upcoming cards on the right: gently de-emphasised, crisp
            const d = Math.min(1.25, normDist);
            opacity = 1 - d * 0.44;
            blurPx = Math.max(0, (d - 0.25) * 0.9);
          }

          el.style.opacity = opacity.toFixed(3);
          el.style.filter =
            blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        });

        if (closestIdx !== lastIdx) {
          lastIdx = closestIdx;
          setActiveIndex(closestIdx);
        }
      };

      measureTrack();
      gsap.set(track, { x: startX });
      updateFocus(0);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () =>
            `+=${Math.max(
              Math.round(window.innerHeight * 2.0),
              Math.round(Math.abs(travel) * 1.05)
            )}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            gsap.set(track, { x: 0 });
            measureTrack();
          },
          onRefresh: (self) => {
            updateFocus(self.progress);
          },
          onUpdate: (self) => {
            updateFocus(self.progress);
          },
        },
      });

      tl.fromTo(
        track,
        { x: () => startX },
        { x: () => endX, ease: 'none' }
      );

      return () => {
        resetInlineCardStyles();
      };
    });

    // MOBILE (< 960px): Natural horizontal swipe scroll without pinning
    mm.add('(max-width: 959px)', () => {
      resetInlineCardStyles();
      viewport.scrollLeft = 0;

      const onMobileScroll = () => {
        const vpRect = viewport.getBoundingClientRect();
        const centerX = vpRect.left + vpRect.width / 2;
        let closest = 0;
        let minDist = Infinity;

        cardEls.forEach((el, idx) => {
          const rect = el.getBoundingClientRect();
          const dist = Math.abs(rect.left + rect.width / 2 - centerX);
          if (dist < minDist) {
            minDist = dist;
            closest = idx;
          }
        });

        setActiveIndex(closest);
      };

      viewport.addEventListener('scroll', onMobileScroll, { passive: true });
      onMobileScroll();

      return () => {
        viewport.removeEventListener('scroll', onMobileScroll);
      };
    });

    scheduleScrollTriggerRefresh();
    let alive = true;
    document.fonts?.ready?.then(() => {
      if (alive) scheduleScrollTriggerRefresh();
    });

    return () => {
      alive = false;
      mm.revert();
    };
  }, [direction, isFramed, viewportMode]);

  if (viewportMode === 'mobile' && !isFramed) {
    const iframeUrl =
      typeof window !== 'undefined'
        ? `${window.location.pathname}?mode=frame&dir=${direction}`
        : `/what-we-build-minimal.html?mode=frame&dir=${direction}`;

    return (
      <div className="wwbm-mobile-shell">
        <div className="wwbm-mobile-device">
          <div className="wwbm-mobile-device__bar">
            <span>390 × 844 · Direction {direction}</span>
            <span className="wwbm-mobile-device__notch" aria-hidden="true" />
            <span>Swipe Cards</span>
          </div>
          <iframe
            key={direction}
            title={`What We Build Minimalist Mobile Preview — Direction ${direction}`}
            src={iframeUrl}
            className="wwbm-mobile-device__iframe"
          />
        </div>

        <aside className="wwbm-floating-bar" aria-label="Exploration controls">
          <div className="wwbm-floating-bar__group">
            {Object.values(DIRECTIONS).map((item) => (
              <button
                key={item.id}
                type="button"
                className={`wwbm-floating-bar__btn${
                  direction === item.id ? ' is-active' : ''
                }`}
                onClick={() => handleSelectDirection(item.id)}
              >
                {item.id}
              </button>
            ))}
          </div>
          <span className="wwbm-floating-bar__sep" aria-hidden="true" />
          <div className="wwbm-floating-bar__group">
            <button
              type="button"
              className="wwbm-floating-bar__btn"
              onClick={() => setViewportMode('desktop')}
            >
              <Monitor size={14} aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              className="wwbm-floating-bar__btn is-active"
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
    <div ref={rootRef} className={`wwbm-shell wwbm-dir-${direction}`}>
      {/* ==============================================================
          ISOLATED EXPLORATION SWITCHER BAR (Top Preview Control)
          ============================================================== */}
      {!isFramed && (
        <header className="wwbm-switcher" aria-label="Design direction switcher">
          <div className="container wwbm-switcher__inner">
            <div className="wwbm-switcher__meta">
              <span className="wwbm-switcher__brand">
                <span className="wwbm-switcher__dot" aria-hidden="true" />
                <span>SCALAROW · MINIMALIST EXPLORATION</span>
              </span>
              <p className="wwbm-switcher__summary">{activeDirection.summary}</p>
            </div>

            <div className="wwbm-switcher__controls">
              <nav
                className="wwbm-switcher__tabs"
                aria-label="Choose design direction"
              >
                {Object.values(DIRECTIONS).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`wwbm-switcher__tab${
                      direction === item.id ? ' is-active' : ''
                    }`}
                    aria-pressed={direction === item.id}
                    onClick={() => handleSelectDirection(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div
                className="wwbm-switcher__viewports"
                role="group"
                aria-label="Viewport mode"
              >
                <button
                  type="button"
                  className={`wwbm-switcher__vp-btn${
                    viewportMode === 'desktop' ? ' is-active' : ''
                  }`}
                  onClick={() => setViewportMode('desktop')}
                >
                  <Monitor size={14} aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  className={`wwbm-switcher__vp-btn${
                    viewportMode === 'mobile' ? ' is-active' : ''
                  }`}
                  onClick={() => setViewportMode('mobile')}
                >
                  <Smartphone size={14} aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* In iframe mobile mode, provide a tiny compact A/B/C bar */}
      {isFramed && (
        <div className="wwbm-framed-tabs" role="navigation" aria-label="Directions">
          {Object.values(DIRECTIONS).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`wwbm-framed-tabs__btn${
                direction === item.id ? ' is-active' : ''
              }`}
              onClick={() => handleSelectDirection(item.id)}
            >
              Dir {item.id}
            </button>
          ))}
        </div>
      )}

      <main className="wwbm-main">
        {/* ==============================================================
            PRECEDING HOMEPAGE SECTION TAIL (Context before What We Build)
            ============================================================== */}
        <section className="wwbm-context" aria-label="Preceding section context">
          <div className="container wwbm-context__inner">
            <span className="home-eyebrow">
              <span className="home-eyebrow__dot" aria-hidden="true" />
              <span>02 / why scalarow</span>
            </span>
            <p className="wwbm-context__lead">
              Built to hold up under real-world use — moving smoothly into{' '}
              <button
                type="button"
                className="wwbm-context__jump"
                onClick={() => {
                  if (stageRef.current) {
                    scrollToTarget(stageRef.current, { offset: 0 });
                  }
                }}
              >
                03 / what we build
              </button>
              .
            </p>
          </div>
        </section>

        {/* ==============================================================
            WHAT WE BUILD — HORIZONTAL SCROLLING CARDS (PINNED ON DESKTOP)
            ============================================================== */}
        <section
          id="what-we-build"
          ref={stageRef}
          className="wwbm-stage"
          aria-labelledby={headingId}
        >
          <div ref={pinRef} className="wwbm-pin">
            <div className="container wwbm-header">
              <div className="wwbm-header__left">
                <span className="home-eyebrow">
                  <span className="home-eyebrow__dot" aria-hidden="true" />
                  <span>03 / what we build</span>
                </span>
                <h2 id={headingId} className="wwbm-header__title">
                  {direction === 'A' && (
                    <>
                      digital craft{' '}
                      <span className="wwbm-header__italic">built to scale.</span>
                    </>
                  )}
                  {direction === 'B' && (
                    <>
                      technology that builds{' '}
                      <span className="wwbm-header__orange">
                        your next advantage.
                      </span>
                    </>
                  )}
                  {direction === 'C' && (
                    <>
                      six disciplines,{' '}
                      <span className="wwbm-header__italic">one studio.</span>
                    </>
                  )}
                </h2>
              </div>

              <div className="wwbm-header__right">
                <p className="wwbm-header__sub">
                  Websites, applications, software, automation, AI, and digital
                  growth — crafted as one connected system.
                </p>
                <span className="wwbm-scroll-hint" aria-hidden="true">
                  <span className="wwbm-scroll-hint__desktop">
                    Scroll to move across services →
                  </span>
                  <span className="wwbm-scroll-hint__mobile">
                    Swipe across services →
                  </span>
                </span>
              </div>
            </div>

            <div ref={viewportRef} className="wwbm-viewport">
              <ol ref={trackRef} className="wwbm-track">
                {SERVICES.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  const toneClass =
                    direction === 'C'
                      ? ` wwbm-card--tone-${service.expTone} wwbm-card--prop-${service.proportion}`
                      : direction === 'B'
                        ? ` wwbm-card--struct-${idx % 3}`
                        : '';

                  return (
                    <li
                      key={`${direction}-${service.id}`}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className={`wwbm-card wwbm-card--${direction}${toneClass}${
                        isActive ? ' is-active' : ''
                      }`}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      {direction === 'A' && (
                        <article className="wwbm-card-a">
                          <span
                            className="wwbm-card-a__rule"
                            aria-hidden="true"
                          />
                          <div className="wwbm-card-a__top">
                            <span className="tabular-num wwbm-card-a__num">
                              {service.num}
                            </span>
                            <span className="wwbm-card-a__cat">
                              {service.category}
                            </span>
                          </div>

                          <h3 className="wwbm-card-a__title">
                            <span>{service.editorialLead}</span>{' '}
                            <span className="wwbm-card-a__italic">
                              {service.editorialItalic}
                            </span>{' '}
                            <span>{service.editorialTail}</span>
                          </h3>

                          <div className="wwbm-card-a__bottom">
                            <div className="wwbm-card-a__copy">
                              <span className="wwbm-card-a__service-name">
                                {service.title}
                              </span>
                              <p className="wwbm-card-a__desc">
                                {service.description}
                              </p>
                            </div>
                            <a
                              href={`#${service.id}`}
                              className="wwbm-arrow-link"
                              onClick={(e) => e.preventDefault()}
                              aria-label={`Explore ${service.title}`}
                            >
                              <ArrowRight size={18} aria-hidden="true" />
                            </a>
                          </div>
                        </article>
                      )}

                      {direction === 'B' && (
                        <article className="wwbm-card-b">
                          <div className="wwbm-card-b__head">
                            <span className="tabular-num wwbm-card-b__num">
                              {service.num}
                            </span>
                            <span className="wwbm-card-b__cat">
                              {service.category}
                            </span>
                          </div>

                          <div className="wwbm-card-b__body">
                            <h3 className="wwbm-card-b__title">
                              {service.title}
                            </h3>
                            <span
                              className="wwbm-card-b__divider"
                              aria-hidden="true"
                            />
                            <p className="wwbm-card-b__desc">
                              {service.description}
                            </p>
                          </div>

                          <div className="wwbm-card-b__foot">
                            <a
                              href={`#${service.id}`}
                              className="wwbm-card-b__link"
                              onClick={(e) => e.preventDefault()}
                            >
                              <span>Explore service</span>
                              <ArrowRight size={15} aria-hidden="true" />
                            </a>
                          </div>
                        </article>
                      )}

                      {direction === 'C' && (
                        <article className="wwbm-card-c">
                          <div className="wwbm-card-c__top">
                            <span
                              className="tabular-num wwbm-card-c__giant-num"
                              aria-hidden="true"
                            >
                              {service.num}
                            </span>
                            <span className="wwbm-card-c__cat">
                              {service.num} · {service.category}
                            </span>
                          </div>

                          <div className="wwbm-card-c__main">
                            <h3 className="wwbm-card-c__title">
                              {service.title}
                            </h3>
                          </div>

                          <div className="wwbm-card-c__footer">
                            <p className="wwbm-card-c__desc">
                              {service.description}
                            </p>
                            <a
                              href={`#${service.id}`}
                              className="wwbm-card-c__arrow"
                              onClick={(e) => e.preventDefault()}
                              aria-label={`Explore ${service.title}`}
                            >
                              <ArrowRight size={17} aria-hidden="true" />
                            </a>
                          </div>
                        </article>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* ==============================================================
            NEXT HOMEPAGE SECTION (Natural release after Card 06)
            ============================================================== */}
        <SelectedWorkSection id="selected-work" />
      </main>
    </div>
  );
}
