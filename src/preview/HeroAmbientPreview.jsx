import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import Navbar from '../components/Navbar/Navbar';
import { homeContent } from '../data/siteData';

const GLOW_LEVELS = [
  { id: 'balanced', label: '22% / 14%' },
  { id: 'soft', label: '16% / 10%' },
  { id: 'rich', label: '27% / 18%' },
];

const ACCENT_MODES = [
  { id: 'obsidian', label: 'Obsidian + dot' },
  { id: 'orange-word', label: 'Orange cue' },
  { id: 'teal-word', label: 'Teal cue' },
];

const VIEWPORT_MODES = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'mobile', label: 'Mobile' },
];

export default function HeroAmbientPreview() {
  const [glowLevel, setGlowLevel] = useState('balanced');
  const [accentMode, setAccentMode] = useState('obsidian');
  const [viewportMode, setViewportMode] = useState('desktop');
  const [controlsOpen, setControlsOpen] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const nextSectionRef = useRef(null);

  // Support query params for deterministic inspection/links
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const glow = params.get('glow');
    const accent = params.get('accent');
    const view = params.get('view');
    const panel = params.get('panel');
    if (glow && GLOW_LEVELS.some((g) => g.id === glow)) setGlowLevel(glow);
    if (accent && ACCENT_MODES.some((a) => a.id === accent)) setAccentMode(accent);
    if (view && VIEWPORT_MODES.some((v) => v.id === view)) setViewportMode(view);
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
  const isFramed = viewportMode !== 'desktop';

  const renderHeadline = () => (
    <>
      <span className="ah-hero__line-mask">
        <span className="ah-hero__line" style={{ '--line-idx': 0 }}>
          Building{' '}
          <span
            className={
              accentMode === 'teal-word'
                ? 'ah-hero__accent--teal'
                : accentMode === 'orange-word'
                  ? 'ah-hero__accent--orange-text'
                  : ''
            }
          >
            solutions
          </span>
        </span>
      </span>
      <span className="ah-hero__line-mask">
        <span className="ah-hero__line" style={{ '--line-idx': 1 }}>
          that move
        </span>
      </span>
      <span className="ah-hero__line-mask">
        <span className="ah-hero__line" style={{ '--line-idx': 2 }}>
          business forward
          <span className="ah-hero__period">.</span>
        </span>
      </span>
    </>
  );

  return (
    <div className="ah-shell">
      <div
        className={`ah-stage${isFramed ? ' is-framed' : ''} ah-stage--${viewportMode}`}
      >
        <div className="ah-viewport">
          {isFramed ? (
            <header className="ah-mock-nav" aria-label="Scalarow navbar preview">
              <span className="navbar-wordmark">SCALAROW</span>
              <span className="ah-mock-nav__btn">Menu</span>
            </header>
          ) : (
            <Navbar />
          )}

          <main className="ah-main">
            <section
              key={animKey}
              className={`ah-hero ah-hero--glow-${glowLevel}${
                isFramed ? ` ah-hero--sim-${viewportMode}` : ''
              }`}
              aria-labelledby="ah-hero-heading"
            >
              {/* Multi-stop ambient gradient canvas: #FAF9F5 base, #FFA52C top-right, #3CC4B8 bottom */}
              <div className="ah-hero__gradient" aria-hidden="true" />
              {/* Whisper monochrome grain purely to prevent 8-bit gradient banding */}
              <div className="ah-hero__dither" aria-hidden="true" />

              <div className="ah-hero__container">
                <div className="ah-hero__content">
                  <h1 id="ah-hero-heading" className="ah-hero__title">
                    {renderHeadline()}
                  </h1>

                  <p className="ah-hero__sub">
                    {homeContent.hero.subheadline}
                  </p>

                  <div className="ah-hero__actions">
                    <a
                      href="#selected-work-peek"
                      className="ah-hero__cta-primary"
                      onClick={handleScrollDown}
                    >
                      <span>{homeContent.hero.primaryCta.label}</span>
                      <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
                    </a>
                    <a
                      href="#contact-peek"
                      className="ah-hero__cta-secondary"
                      onClick={(e) => e.preventDefault()}
                    >
                      <span>{homeContent.hero.secondaryCta.label}</span>
                    </a>
                  </div>
                </div>

                {/* Intentional open atmosphere on the right so the #FFA52C glow breathes naturally */}
                <div className="ah-hero__space" aria-hidden="true" />
              </div>

              {/* Existing Scalarow bottom capability strip anchored cleanly over the soft #3CC4B8 glow */}
              <div className="ah-hero__bottom">
                <span className="ah-hero__services-label">
                  <span className="ah-hero__services-dot" aria-hidden="true" />
                  <span>{servicesStrip.label}</span>
                </span>

                <ul
                  className="ah-hero__services-list"
                  aria-label={servicesStrip.label}
                >
                  {servicesStrip.items.map((item, idx) => (
                    <li key={item.href} className="ah-hero__services-item">
                      <a
                        href="#selected-work-peek"
                        className="ah-hero__services-link"
                        onClick={handleScrollDown}
                      >
                        {item.label}
                      </a>
                      {idx < servicesStrip.items.length - 1 && (
                        <span className="ah-hero__services-sep" aria-hidden="true">
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ul>

                <a
                  href="#selected-work-peek"
                  className="ah-hero__scroll"
                  aria-label="Scroll to next section"
                  onClick={handleScrollDown}
                >
                  <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </section>

            {/* Minimal transition hint showing the handoff to Scalarow's crisp white sections below */}
            <section
              id="selected-work-peek"
              ref={nextSectionRef}
              className="ah-next"
              aria-label="Next section transition preview"
            >
              <div className="ah-next__inner">
                <p className="ah-next__meta">
                  Preview handoff — existing homepage sections below are unchanged
                </p>
                <h2 className="ah-next__heading">Selected work</h2>
                <p className="ah-next__copy">
                  The bottom teal wash blends seamlessly out toward the hairline
                  border, stepping naturally into the crisp white canvas below.
                </p>
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* Discreet, collapsible preview controls (dev only — hidden in production) */}
      {import.meta.env.DEV && (
        <aside className="ah-controls" aria-label="Ambient gradient preview controls">
          {controlsOpen ? (
            <div className="ah-controls__panel">
              <div className="ah-controls__header">
                <span className="ah-controls__title">Ambient hero preview</span>
                <div className="ah-controls__header-actions">
                  <button
                    type="button"
                    className="ah-controls__icon-btn"
                    onClick={replayEntrance}
                    title="Replay entrance animation"
                    aria-label="Replay entrance animation"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="ah-controls__icon-btn"
                    onClick={() => setControlsOpen(false)}
                    aria-label="Close preview controls"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="ah-controls__swatches" aria-label="Exact gradient colors">
                <span className="ah-swatch">
                  <span className="ah-swatch__chip" style={{ background: '#FAF9F5' }} />
                  #FAF9F5
                </span>
                <span className="ah-swatch">
                  <span className="ah-swatch__chip" style={{ background: '#FFA52C' }} />
                  #FFA52C
                </span>
                <span className="ah-swatch">
                  <span className="ah-swatch__chip" style={{ background: '#3CC4B8' }} />
                  #3CC4B8
                </span>
              </div>

              <div className="ah-controls__group">
                <span className="ah-controls__label">Glow opacity (Orange / Teal)</span>
                <div className="ah-controls__seg">
                  {GLOW_LEVELS.map((level) => (
                    <button
                      key={level.id}
                      type="button"
                      className={`ah-controls__btn${glowLevel === level.id ? ' is-active' : ''}`}
                      onClick={() => setGlowLevel(level.id)}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ah-controls__group">
                <span className="ah-controls__label">Headline accent</span>
                <div className="ah-controls__seg">
                  {ACCENT_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`ah-controls__btn${accentMode === mode.id ? ' is-active' : ''}`}
                      onClick={() => setAccentMode(mode.id)}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ah-controls__group">
                <span className="ah-controls__label">Viewport preview</span>
                <div className="ah-controls__seg">
                  {VIEWPORT_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={`ah-controls__btn${viewportMode === mode.id ? ' is-active' : ''}`}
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
              className="ah-controls__fab"
              onClick={() => setControlsOpen(true)}
              aria-label="Open ambient hero preview controls"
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
