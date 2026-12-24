import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';
import { homeContent } from '../data/siteData';

const BACKGROUND_MODES = [
  { id: 'ambient', label: 'Warm Light' },
  { id: 'grid', label: 'Quiet Grid' },
  { id: 'paper', label: 'Pure Paper' },
];

const ACCENT_MODES = [
  { id: 'period', label: 'Obsidian + dot' },
  { id: 'teal-word', label: 'Teal accent' },
  { id: 'orange-word', label: 'Orange accent' },
];

const RHYTHM_MODES = [
  { id: 'staircase', label: 'Balanced 3-line' },
  { id: 'classic', label: 'Original break' },
];

const VIEWPORT_MODES = [
  { id: 'full', label: 'Full' },
  { id: 'tablet', label: '768px' },
  { id: 'mobile', label: '390px' },
];

export default function HeroTypographyPreview() {
  const [bgMode, setBgMode] = useState('ambient');
  const [accentMode, setAccentMode] = useState('period');
  const [rhythmMode, setRhythmMode] = useState('staircase');
  const [viewportMode, setViewportMode] = useState('full');
  const [showStrip, setShowStrip] = useState(true);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [isFramed, setIsFramed] = useState(false);

  const nextSectionRef = useRef(null);

  useEffect(() => {
    setIsFramed(viewportMode !== 'full');
  }, [viewportMode]);

  // Allow URL query params for deterministic preview comparisons/captures
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const bg = params.get('bg');
    const accent = params.get('accent');
    const rhythm = params.get('rhythm');
    const strip = params.get('strip');
    const panel = params.get('panel');
    if (bg && BACKGROUND_MODES.some((m) => m.id === bg)) setBgMode(bg);
    if (accent && ACCENT_MODES.some((m) => m.id === accent)) setAccentMode(accent);
    if (rhythm && RHYTHM_MODES.some((m) => m.id === rhythm)) setRhythmMode(rhythm);
    if (strip === '0') setShowStrip(false);
    if (panel === '1') setControlsOpen(true);
  }, []);

  const replayEntrance = useCallback(() => {
    setAnimKey((prev) => prev + 1);
  }, []);

  const handleScrollDown = (event) => {
    event.preventDefault();
    nextSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const servicesStrip = homeContent.hero.servicesStrip;

  const renderHeadline = () => {
    if (rhythmMode === 'classic') {
      return (
        <>
          <span className="tp-hero__line-mask">
            <span className="tp-hero__line" style={{ '--line-idx': 0 }}>
              Building{' '}
              <span
                className={
                  accentMode === 'orange-word'
                    ? 'tp-hero__accent--orange'
                    : accentMode === 'teal-word'
                      ? 'tp-hero__accent--teal'
                      : ''
                }
              >
                solutions
              </span>
            </span>
          </span>
          <span className="tp-hero__line-mask">
            <span className="tp-hero__line" style={{ '--line-idx': 1 }}>
              that move
            </span>
          </span>
          <span className="tp-hero__line-mask">
            <span className="tp-hero__line" style={{ '--line-idx': 2 }}>
              business forward
              <span className="tp-hero__period">.</span>
            </span>
          </span>
        </>
      );
    }

    return (
      <>
        <span className="tp-hero__line-mask">
          <span className="tp-hero__line" style={{ '--line-idx': 0 }}>
            Building solutions
          </span>
        </span>
        <span className="tp-hero__line-mask">
          <span className="tp-hero__line" style={{ '--line-idx': 1 }}>
            that move business
          </span>
        </span>
        <span className="tp-hero__line-mask">
          <span className="tp-hero__line" style={{ '--line-idx': 2 }}>
            <span
              className={
                accentMode === 'teal-word'
                  ? 'tp-hero__accent--teal'
                  : accentMode === 'orange-word'
                    ? 'tp-hero__accent--orange'
                    : ''
              }
            >
              forward
            </span>
            <span className="tp-hero__period">.</span>
          </span>
        </span>
      </>
    );
  };

  const heroContent = (
    <div
      className={`tp-stage${isFramed ? ' is-framed' : ''} tp-stage--${viewportMode}`}
    >
      <div className="tp-viewport">
        {viewportMode === 'full' ? (
          <Navbar />
        ) : (
          <header className="tp-mock-nav" aria-label="Scalarow navbar preview">
            <span className="navbar-wordmark">SCALAROW</span>
            {viewportMode === 'tablet' ? (
              <div className="tp-mock-nav__mobile-btn">Menu</div>
            ) : (
              <div className="tp-mock-nav__mobile-btn">Menu</div>
            )}
          </header>
        )}

        <main className="tp-main">
          <section
            key={animKey}
            className={`tp-hero tp-hero--bg-${bgMode}${
              viewportMode !== 'full' ? ` tp-hero--sim-${viewportMode}` : ''
            }`}
            aria-labelledby="tp-hero-heading"
          >
            {/* Quiet atmospheric layers */}
            <div className="tp-hero__atmosphere" aria-hidden="true" />
            {bgMode === 'grid' && (
              <div className="tp-hero__grid" aria-hidden="true" />
            )}
            <div className="tp-hero__grain" aria-hidden="true" />

            {/* Left-aligned editorial content */}
            <div className="tp-hero__container">
              <div className="tp-hero__content">
                <h1 id="tp-hero-heading" className="tp-hero__title">
                  {renderHeadline()}
                </h1>

                <p className="tp-hero__sub">
                  {homeContent.hero.subheadline}
                </p>

                <div className="tp-hero__actions">
                  <a
                    href="#selected-work-preview"
                    className="tp-hero__cta-primary"
                    onClick={handleScrollDown}
                  >
                    <span>{homeContent.hero.primaryCta.label}</span>
                    <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <a
                    href="#contact-preview"
                    className="tp-hero__cta-secondary"
                    onClick={(e) => e.preventDefault()}
                  >
                    <span>{homeContent.hero.secondaryCta.label}</span>
                  </a>
                </div>
              </div>

              {/* Deliberate negative space on the right (no illustration, no mockup, no clutter) */}
              <div className="tp-hero__spacer" aria-hidden="true" />
            </div>

            {/* Restrained bottom capability anchor */}
            {showStrip && (
              <div className="tp-hero__bottom">
                <span className="tp-hero__services-label">
                  <span className="tp-hero__services-dot" aria-hidden="true" />
                  <span>{servicesStrip.label}</span>
                </span>

                <ul
                  className="tp-hero__services-list"
                  aria-label={servicesStrip.label}
                >
                  {servicesStrip.items.map((item, idx) => (
                    <li key={item.href} className="tp-hero__services-item">
                      <a
                        href="#selected-work-preview"
                        className="tp-hero__services-link"
                        onClick={handleScrollDown}
                      >
                        {item.label}
                      </a>
                      {idx < servicesStrip.items.length - 1 && (
                        <span className="tp-hero__services-sep" aria-hidden="true">
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ul>

                <a
                  href="#selected-work-preview"
                  className="tp-hero__scroll"
                  aria-label="Scroll to next section"
                  onClick={handleScrollDown}
                >
                  <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            )}
          </section>

          {/* Subtle transition peek into existing Selected Work section (unchanged) */}
          <section
            id="selected-work-preview"
            ref={nextSectionRef}
            className="tp-next-section"
            aria-label="Selected work transition preview"
          >
            <div className="tp-next-section__inner">
              <p className="tp-next-section__label">
                Transition preview — existing sections below remain unchanged
              </p>
              <h2 className="tp-next-section__heading">Selected work</h2>
              <p className="tp-next-section__copy">
                The warm off-white hero meets the crisp white canvas below via a
                single hairline rule, preserving Scalarow&apos;s existing section
                rhythm and navbar.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );

  return (
    <div className="tp-shell">
      {heroContent}

      {/* Discreet, collapsible preview controls (dev only — hidden in production) */}
      {import.meta.env.DEV && (
        <aside className="tp-controls" aria-label="Hero preview controls">
          {controlsOpen ? (
            <div className="tp-controls__panel">
              <div className="tp-controls__header">
                <span className="tp-controls__title">Hero preview</span>
                <div className="tp-controls__header-actions">
                  <button
                    type="button"
                    className="tp-controls__icon-btn"
                    onClick={replayEntrance}
                    title="Replay entrance animation"
                    aria-label="Replay entrance animation"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="tp-controls__icon-btn"
                    onClick={() => setControlsOpen(false)}
                    aria-label="Close preview controls"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="tp-controls__group">
                <span className="tp-controls__label">Background</span>
                <div className="tp-controls__seg">
                  {BACKGROUND_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`tp-controls__btn${bgMode === mode.id ? ' is-active' : ''}`}
                      onClick={() => setBgMode(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tp-controls__group">
                <span className="tp-controls__label">Accent restraint</span>
                <div className="tp-controls__seg">
                  {ACCENT_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`tp-controls__btn${accentMode === mode.id ? ' is-active' : ''}`}
                      onClick={() => setAccentMode(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tp-controls__group">
                <span className="tp-controls__label">Line break</span>
                <div className="tp-controls__seg">
                  {RHYTHM_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`tp-controls__btn${rhythmMode === mode.id ? ' is-active' : ''}`}
                      onClick={() => setRhythmMode(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tp-controls__group">
                <span className="tp-controls__label">Viewport</span>
                <div className="tp-controls__seg">
                  {VIEWPORT_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`tp-controls__btn${viewportMode === mode.id ? ' is-active' : ''}`}
                      onClick={() => setViewportMode(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="tp-controls__toggle">
                <input
                  type="checkbox"
                  checked={showStrip}
                  onChange={(e) => setShowStrip(e.target.checked)}
                />
                <span>Show bottom services strip</span>
              </label>
            </div>
          ) : (
            <button
              type="button"
              className="tp-controls__fab"
              onClick={() => setControlsOpen(true)}
              aria-label="Open preview options"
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
