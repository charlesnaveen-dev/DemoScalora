import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WEB_OFFERINGS } from './livingCanvasData';
import PreviewSwitcher from './PreviewSwitcher';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Minimal architectural line grammar unique to each offering.
 * Pure geometric lines and translucent stone planes — no browser chrome or devices.
 */
function TypeStageGeometry({ offeringId, accentColor }) {
  switch (offeringId) {
    case 'business-websites':
      return (
        <svg viewBox="0 0 360 280" className="lca-geo__svg" aria-hidden="true">
          <rect x="28" y="28" width="304" height="224" fill="none" stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
          <line x1="28" y1="86" x2="332" y2="86" stroke="rgba(14,17,22,0.1)" strokeWidth="1" />
          <line x1="138" y1="86" x2="138" y2="252" stroke="rgba(14,17,22,0.12)" strokeWidth="1" />
          <rect x="158" y="106" width="154" height="84" fill="#ECE9E2" opacity="0.85" />
          <rect x="48" y="106" width="70" height="8" fill="#0E1116" opacity="0.16" />
          <rect x="48" y="126" width="54" height="5" fill="#0E1116" opacity="0.1" />
          <rect x="48" y="140" width="62" height="5" fill="#0E1116" opacity="0.1" />
          <rect x="48" y="216" width="70" height="2.5" fill={accentColor} />
          <line x1="158" y1="216" x2="312" y2="216" stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
          <line x1="158" y1="228" x2="256" y2="228" stroke="rgba(14,17,22,0.1)" strokeWidth="1" />
        </svg>
      );
    case 'landing-pages':
      return (
        <svg viewBox="0 0 360 280" className="lca-geo__svg" aria-hidden="true">
          <line x1="40" y1="28" x2="134" y2="252" stroke="rgba(14,17,22,0.12)" strokeWidth="1" />
          <line x1="320" y1="28" x2="226" y2="252" stroke="rgba(14,17,22,0.12)" strokeWidth="1" />
          <rect x="108" y="42" width="144" height="196" fill="#F0ECE4" opacity="0.72" />
          <rect x="128" y="68" width="104" height="6" fill="#0E1116" opacity="0.2" />
          <rect x="144" y="84" width="72" height="4" fill="#0E1116" opacity="0.1" />
          <circle cx="180" cy="154" r="34" fill="none" stroke={accentColor} strokeWidth="1.5" />
          <circle cx="180" cy="154" r="6" fill={accentColor} />
          <line x1="150" y1="212" x2="210" y2="212" stroke="#0E1116" strokeWidth="1.5" opacity="0.55" />
        </svg>
      );
    case 'online-stores':
      return (
        <svg viewBox="0 0 360 280" className="lca-geo__svg" aria-hidden="true">
          <rect x="28" y="34" width="90" height="118" fill="#EAECE9" />
          <rect x="135" y="34" width="90" height="118" fill="#E3E6E2" />
          <rect x="242" y="34" width="90" height="118" fill="#EAECE9" />
          <rect x="28" y="168" width="90" height="6" fill="#0E1116" opacity="0.16" />
          <rect x="135" y="168" width="74" height="6" fill="#0E1116" opacity="0.16" />
          <rect x="242" y="168" width="84" height="6" fill="#0E1116" opacity="0.16" />
          <line x1="28" y1="208" x2="332" y2="208" stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
          <rect x="28" y="226" width="132" height="22" fill="#0E1116" opacity="0.06" />
          <rect x="228" y="226" width="104" height="22" fill={accentColor} opacity="0.92" />
          <rect x="135" y="34" width="90" height="2.5" fill={accentColor} />
        </svg>
      );
    case 'service-product-catalogues':
      return (
        <svg viewBox="0 0 360 280" className="lca-geo__svg" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((row) => {
            const y = 42 + row * 44;
            const isHighlighted = row === 1;
            return (
              <g key={row}>
                <line x1="28" y1={y} x2="332" y2={y} stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
                <rect
                  x="28"
                  y={y + 12}
                  width="26"
                  height="18"
                  fill={isHighlighted ? accentColor : '#E5E1D9'}
                  opacity={isHighlighted ? 0.9 : 0.8}
                />
                <rect x="70" y={y + 16} width={120 + (row % 2) * 38} height="6" fill="#0E1116" opacity={isHighlighted ? 0.3 : 0.14} />
                <rect x="278" y={y + 17} width="54" height="4" fill="#0E1116" opacity="0.12" />
              </g>
            );
          })}
          <line x1="28" y1="262" x2="332" y2="262" stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
        </svg>
      );
    case 'website-redesigns':
      return (
        <svg viewBox="0 0 360 280" className="lca-geo__svg" aria-hidden="true">
          <rect
            x="40"
            y="48"
            width="196"
            height="174"
            fill="none"
            stroke="rgba(14,17,22,0.18)"
            strokeWidth="1"
            strokeDasharray="4 4"
            transform="rotate(-4 138 135)"
          />
          <rect x="116" y="40" width="208" height="196" fill="#EAECEB" opacity="0.9" />
          <line x1="116" y1="40" x2="324" y2="40" stroke={accentColor} strokeWidth="2.5" />
          <line x1="142" y1="96" x2="298" y2="96" stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
          <line x1="142" y1="144" x2="274" y2="144" stroke="rgba(14,17,22,0.1)" strokeWidth="1" />
          <line x1="142" y1="192" x2="298" y2="192" stroke="rgba(14,17,22,0.1)" strokeWidth="1" />
          <circle cx="96" cy="140" r="18" fill="#FAFAF8" stroke={accentColor} strokeWidth="1.5" />
          <path d="M90 140 L102 140 M97 135 L102 140 L97 145" fill="none" stroke={accentColor} strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 360 280" className="lca-geo__svg" aria-hidden="true">
          <circle cx="180" cy="140" r="98" fill="none" stroke="rgba(14,17,22,0.1)" strokeWidth="1" />
          <circle cx="180" cy="140" r="68" fill="none" stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
          <circle cx="180" cy="140" r="38" fill="#EFEBE4" opacity="0.85" />
          <path d="M180 42 A98 98 0 0 1 278 140" fill="none" stroke={accentColor} strokeWidth="2.2" />
          <line x1="56" y1="140" x2="304" y2="140" stroke="rgba(14,17,22,0.12)" strokeWidth="1" />
          <line x1="180" y1="22" x2="180" y2="258" stroke="rgba(14,17,22,0.12)" strokeWidth="1" />
          <circle cx="180" cy="140" r="5" fill={accentColor} />
        </svg>
      );
  }
}

export default function LivingCanvasA() {
  const headingId = useId();
  const rootRef = useRef(null);
  const introRef = useRef(null);
  const stageRef = useRef(null);
  const tabRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const active = WEB_OFFERINGS[activeIndex];
  const accentHex = active.tone.accent === 'orange' ? '#FF9F1C' : '#2EC4B6';
  const accentTextHex = active.tone.accent === 'orange' ? '#A85500' : '#0B6E65';

  // Subtle scroll-triggered entrance for the opening composition
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-lca-intro]', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, introRef);

    return () => ctx.revert();
  }, []);

  // Choreographed transition whenever the active offering changes
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-lca-watermark]',
        { x: 32, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.72, ease: 'power3.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        '[data-lca-title-mask]',
        { yPercent: 105 },
        { yPercent: 0, duration: 0.62, ease: 'power3.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        '[data-lca-fade]',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.52, stagger: 0.06, ease: 'power2.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        '[data-lca-geo]',
        { scale: 0.96, opacity: 0, x: 16 },
        { scale: 1, opacity: 1, x: 0, duration: 0.66, ease: 'power3.out', overwrite: 'auto' }
      );
    }, stage);

    return () => ctx.revert();
  }, [activeIndex]);

  // Keep active tab comfortably visible on narrow touch screens
  useEffect(() => {
    tabRefs.current[activeIndex]?.scrollIntoView?.({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  }, [activeIndex]);

  const handleStep = (delta) => {
    setActiveIndex((prev) => (prev + delta + WEB_OFFERINGS.length) % WEB_OFFERINGS.length);
  };

  const handleTabKeyDown = (event, idx) => {
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (idx + 1) % WEB_OFFERINGS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (idx - 1 + WEB_OFFERINGS.length) % WEB_OFFERINGS.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = WEB_OFFERINGS.length - 1;
    }
    if (next !== null) {
      event.preventDefault();
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <main
      ref={rootRef}
      className="lca-page"
      style={{
        '--lca-canvas': active.tone.canvas,
        '--lca-wash': active.tone.lightWash,
        '--lca-accent': accentHex,
        '--lca-accent-text': accentTextHex,
      }}
    >
      <PreviewSwitcher active="A" />
      <section className="lca-section" aria-labelledby={headingId}>
        {/* 1. Opening Composition */}
        <header ref={introRef} className="container lca-intro">
          <div className="lca-intro__eyebrow-row" data-lca-intro>
            <span className="eyebrow">01 / what we offer</span>
            <span className="lca-intro__variation">Variation A · Typography-led</span>
          </div>

          <div className="lca-intro__grid">
            <h1 id={headingId} className="lca-intro__headline" data-lca-intro>
              <span className="lca-intro__line">More than a website.</span>
              <span className="lca-intro__line lca-intro__line--muted">
                Built for what comes next<span className="lca-intro__dot">.</span>
              </span>
            </h1>

            <p className="lca-intro__sub" data-lca-intro>
              Every business asks something different of its website. Select a capability
              below to explore how we shape digital experiences around real goals, clear
              messaging, and everyday reliability.
            </p>
          </div>
        </header>

        {/* 2. Living Typographic Stage */}
        <div ref={stageRef} className="lca-stage">
          <div className="lca-stage__wash" aria-hidden="true" />

          {/* Edge-cropped architectural wordmark responding to active offering */}
          <div className="lca-watermark-wrap" aria-hidden="true">
            <span key={active.id} data-lca-watermark className="lca-watermark">
              {active.watermark}
            </span>
          </div>

          <div className="container lca-stage__inner">
            <div
              className="lca-stage__content"
              role="tabpanel"
              id={`lca-panel-${active.id}`}
              aria-labelledby={`lca-tab-${active.id}`}
            >
              <div className="lca-stage__meta" data-lca-fade>
                <span className="tabular-num lca-stage__count">
                  {active.index} / {String(WEB_OFFERINGS.length).padStart(2, '0')}
                </span>
                <span className="lca-stage__meta-rule" aria-hidden="true" />
                <span className="lca-stage__bestfor">{active.bestFor}</span>
              </div>

              <div className="lca-title-clip">
                <h2 key={active.id} data-lca-title-mask className="lca-stage__title">
                  {active.title}
                </h2>
              </div>

              <p className="lca-stage__angle" data-lca-fade>
                {active.angle}
              </p>

              <p className="lca-stage__desc" data-lca-fade>
                {active.summary}
              </p>

              <div className="lca-stage__controls" data-lca-fade>
                <button
                  type="button"
                  className="lca-arrow-btn"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous offering"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lca-arrow-btn"
                  onClick={() => handleStep(1)}
                  aria-label="Next offering"
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="lca-controls-hint">
                  Use arrows or select an offering below
                </span>
              </div>
            </div>

            <div key={`geo-${active.id}`} data-lca-geo className="lca-geo">
              <TypeStageGeometry offeringId={active.id} accentColor={accentHex} />
            </div>
          </div>
        </div>

        {/* 3. Compact Editorial Navigation Rail */}
        <div className="lca-nav-band">
          <div className="container">
            <div
              className="lca-tablist"
              role="tablist"
              aria-label="Web development offerings"
            >
              {WEB_OFFERINGS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`lca-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`lca-panel-${item.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className={`lca-tab${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    <span className="tabular-num lca-tab__num">{item.index}</span>
                    <span className="lca-tab__label">{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
