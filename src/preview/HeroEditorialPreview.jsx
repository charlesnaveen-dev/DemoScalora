import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';

const HERO_SERVICES = [
  { num: '01', label: 'Web Development', href: '/services/web-development' },
  { num: '02', label: 'Application Development', href: '/services/application-development' },
  { num: '03', label: 'Software Development', href: '/services/software-development' },
  { num: '04', label: 'Business Automation', href: '/services/business-automation' },
  { num: '05', label: 'AI Solutions', href: '/services/ai-solutions' },
  { num: '06', label: 'Digital Growth', href: '/services/digital-growth' },
];

const BREAK_MODES = [
  { id: 'poster', label: '2-line poster' },
  { id: 'block', label: '3-line block' },
];

const GRID_MODES = [
  { id: 'whisper', label: 'Whisper' },
  { id: 'subtle', label: 'Subtle' },
  { id: 'crisp', label: 'Crisper' },
];

const VIEWPORT_MODES = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'mobile', label: 'Mobile' },
];

function HeavyDownArrow() {
  return (
    <svg
      className="he-scroll__arrow-svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 6V50"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="butt"
      />
      <path
        d="M13 33L32 52L51 33"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export default function HeroEditorialPreview() {
  const [breakMode, setBreakMode] = useState('poster');
  const [gridMode, setGridMode] = useState('subtle');
  const [viewportMode, setViewportMode] = useState('desktop');
  const [activeService, setActiveService] = useState(null);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const heroRef = useRef(null);
  const nextSectionRef = useRef(null);
  const scrollContainerRef = useRef(null);

  // Support URL query params for deterministic inspection & sharing
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const br = params.get('break');
    const grid = params.get('grid');
    const view = params.get('view');
    const panel = params.get('panel');
    if (br && BREAK_MODES.some((m) => m.id === br)) setBreakMode(br);
    if (grid && GRID_MODES.some((m) => m.id === grid)) setGridMode(grid);
    if (view && VIEWPORT_MODES.some((m) => m.id === view)) setViewportMode(view);
    if (panel === '1') setControlsOpen(true);
  }, []);

  // Subtle scroll-linked architectural grid movement (respects reduced motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const scroller = viewportMode === 'desktop' ? window : scrollContainerRef.current;
    if (!scroller) return undefined;

    let rafId = null;

    const updateShift = () => {
      rafId = null;
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const scrollY =
        viewportMode === 'desktop'
          ? window.scrollY
          : scrollContainerRef.current?.scrollTop || 0;
      const clamped = Math.max(0, Math.min(scrollY, 900));
      const shiftY = (clamped / 900) * -28;
      heroEl.style.setProperty('--he-grid-shift', `${shiftY.toFixed(2)}px`);
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(updateShift);
    };

    updateShift();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [viewportMode]);

  const replayEntrance = useCallback(() => {
    setAnimKey((prev) => prev + 1);
  }, []);

  const handleScrollDown = (event) => {
    event.preventDefault();
    nextSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleServiceSelect = (event, service) => {
    event.preventDefault();
    setActiveService(service.num);
  };

  const isFramed = viewportMode !== 'desktop';

  return (
    <div className="he-shell">
      <div
        className={`he-stage${isFramed ? ' is-framed' : ''} he-stage--${viewportMode}`}
      >
        <div ref={scrollContainerRef} className="he-viewport">
          {/* Existing Scalarow Navbar — preserved structure, links, logo & CTA */}
          {isFramed ? (
            <header className="he-mock-nav" aria-label="Scalarow navbar preview">
              <span className="navbar-wordmark">SCALAROW</span>
              <span className="he-mock-nav__btn">Menu</span>
            </header>
          ) : (
            <Navbar />
          )}

          <main className="he-main">
            <section
              ref={heroRef}
              key={animKey}
              className={[
                'he-hero',
                `he-hero--break-${breakMode}`,
                `he-hero--grid-${gridMode}`,
                isFramed ? `he-hero--sim-${viewportMode}` : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-labelledby="he-hero-heading"
            >
              {/* Top Architectural Field (ruled grid terminates cleanly at the service datum) */}
              <div className="he-hero__upper">
                <div className="he-hero__grid" aria-hidden="true" />

                <div className="he-hero__stage">
                  <h1 id="he-hero-heading" className="he-hero__title">
                    {/* Desktop 2-line poster composition */}
                    <span className="he-lines he-lines--poster">
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 0 }}>
                          WE BUILD DIGITAL SOLUTIONS
                        </span>
                      </span>
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 1 }}>
                          THAT MOVE BUSINESS FORWARD.
                        </span>
                      </span>
                    </span>

                    {/* Desktop 3-line block / Tablet composition */}
                    <span className="he-lines he-lines--block">
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 0 }}>
                          WE BUILD DIGITAL
                        </span>
                      </span>
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 1 }}>
                          SOLUTIONS THAT MOVE
                        </span>
                      </span>
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 2 }}>
                          BUSINESS FORWARD.
                        </span>
                      </span>
                    </span>

                    {/* Mobile intentional 4-line poster composition */}
                    <span className="he-lines he-lines--mobile">
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 0 }}>
                          WE BUILD
                        </span>
                      </span>
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 1 }}>
                          DIGITAL SOLUTIONS
                        </span>
                      </span>
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 2 }}>
                          THAT MOVE
                        </span>
                      </span>
                      <span className="he-line-mask">
                        <span className="he-line" style={{ '--idx': 3 }}>
                          BUSINESS FORWARD.
                        </span>
                      </span>
                    </span>
                  </h1>

                  <div className="he-hero__meta">
                    <p className="he-hero__sub">
                      Websites, software and automation built around the way your
                      business works.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dedicated Horizontal Six-Service Strip (ONLY the 6 Scalarow services) */}
              <nav
                className="he-services"
                aria-label="What we do services"
              >
                <div className="he-services__rule he-services__rule--top" aria-hidden="true" />

                <ul className="he-services__list">
                  {HERO_SERVICES.map((service, idx) => {
                    const isSelected = activeService === service.num;
                    return (
                      <li
                        key={service.num}
                        className="he-services__item"
                        style={{ '--svc-idx': idx }}
                      >
                        <a
                          href={service.href}
                          className={`he-services__link${isSelected ? ' is-selected' : ''}`}
                          onClick={(e) => handleServiceSelect(e, service)}
                          aria-current={isSelected ? 'true' : undefined}
                        >
                          <span className="he-services__top">
                            <span className="he-services__num-wrap">
                              <span
                                className="he-services__marker"
                                aria-hidden="true"
                              />
                              <span className="he-services__num">{service.num}</span>
                            </span>
                            <ArrowUpRight
                              size={13}
                              strokeWidth={2}
                              aria-hidden="true"
                              className="he-services__arrow"
                            />
                          </span>
                          <span className="he-services__label">
                            {service.label}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="he-services__rule he-services__rule--bottom" aria-hidden="true" />
              </nav>

              {/* Solid Burnt-Orange Lower Plinth — Scroll Indicator & Monumental Arrow */}
              <div className="he-plinth">
                <a
                  href="#next-section-preview"
                  className="he-scroll"
                  onClick={handleScrollDown}
                  aria-label="Scroll to explore"
                >
                  <span className="he-scroll__text">
                    <span className="he-scroll__bracket" aria-hidden="true">[</span>
                    <span>SCROLL TO EXPLORE</span>
                    <span className="he-scroll__bracket" aria-hidden="true">]</span>
                  </span>

                  <span className="he-scroll__arrow">
                    <HeavyDownArrow />
                  </span>
                </a>
              </div>
            </section>

            {/* Minimal handoff preview proving clean scroll into existing white homepage canvas */}
            <section
              id="next-section-preview"
              ref={nextSectionRef}
              className="he-next"
              aria-label="Existing sections handoff preview"
            >
              <div className="he-next__inner">
                <p className="he-next__meta">
                  Transition handoff — all existing homepage sections remain unchanged
                </p>
                <h2 className="he-next__heading">Selected work</h2>
                <p className="he-next__copy">
                  The muted burnt-orange hero plinth steps cleanly into Scalarow&apos;s
                  existing white sections below. The six-service strip inside the hero
                  does not replace the existing What We Do section.
                </p>
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* Discreet, collapsible preview controls (dev only — hidden in production) */}
      {import.meta.env.DEV && (
        <aside className="he-controls" aria-label="Editorial hero preview controls">
          {controlsOpen ? (
            <div className="he-controls__panel">
              <div className="he-controls__header">
                <span className="he-controls__title">Editorial hero preview</span>
                <div className="he-controls__header-actions">
                  <button
                    type="button"
                    className="he-controls__icon-btn"
                    onClick={replayEntrance}
                    title="Replay cinematic entrance"
                    aria-label="Replay cinematic entrance"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="he-controls__icon-btn"
                    onClick={() => setControlsOpen(false)}
                    aria-label="Close preview controls"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="he-controls__swatches" aria-label="Scalarow editorial hero colors">
                <span className="he-swatch" title="Hero background">
                  <span className="he-swatch__chip" style={{ background: '#E8A05C' }} />
                  #E8A05C
                </span>
                <span className="he-swatch" title="Primary typography">
                  <span className="he-swatch__chip" style={{ background: '#111111' }} />
                  #111111
                </span>
                <span className="he-swatch" title="Teal accent">
                  <span className="he-swatch__chip" style={{ background: '#3CC4B8' }} />
                  #3CC4B8
                </span>
              </div>

              <div className="he-controls__group">
                <span className="he-controls__label">Desktop headline break</span>
                <div className="he-controls__seg">
                  {BREAK_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`he-controls__btn${breakMode === mode.id ? ' is-active' : ''}`}
                      onClick={() => setBreakMode(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="he-controls__group">
                <span className="he-controls__label">Architectural grid</span>
                <div className="he-controls__seg">
                  {GRID_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`he-controls__btn${gridMode === mode.id ? ' is-active' : ''}`}
                      onClick={() => setGridMode(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="he-controls__group">
                <span className="he-controls__label">Viewport preview</span>
                <div className="he-controls__seg">
                  {VIEWPORT_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`he-controls__btn${viewportMode === mode.id ? ' is-active' : ''}`}
                      onClick={() => setViewportMode(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="he-controls__fab"
              onClick={() => setControlsOpen(true)}
              aria-label="Open editorial hero preview controls"
            >
              <SlidersHorizontal size={14} strokeWidth={2} aria-hidden="true" />
              <span>Preview options</span>
            </button>
          )}
        </aside>
      )}
    </div>
  );
}
