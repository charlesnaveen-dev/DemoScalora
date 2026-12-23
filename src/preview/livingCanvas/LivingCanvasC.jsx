import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WEB_OFFERINGS } from './livingCanvasData';
import PreviewSwitcher from './PreviewSwitcher';

/**
 * Expressive layered paper & aperture compositions crafted per offering.
 * Uses Scalarow warm stone tones with selective teal/orange focal accents.
 */
function LayeredArtwork({ offeringId, accent }) {
  const accentHex = accent === 'orange' ? '#FF9F1C' : '#2EC4B6';
  const accentSoft =
    accent === 'orange' ? 'rgba(255, 159, 28, 0.22)' : 'rgba(46, 196, 182, 0.22)';

  switch (offeringId) {
    case 'business-websites':
      return (
        <svg viewBox="0 0 600 460" className="lcc-art__svg" aria-hidden="true">
          <defs>
            <linearGradient id="lcc-bw-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#DFDBD2" stopOpacity="0.78" />
            </linearGradient>
          </defs>
          <rect x="64" y="64" width="380" height="310" rx="2" fill="url(#lcc-bw-1)" />
          <rect x="190" y="120" width="340" height="270" rx="2" fill="#E3E0D7" fillOpacity="0.72" />
          <circle cx="430" cy="175" r="96" fill={accentSoft} />
          <rect x="250" y="178" width="210" height="162" fill="#0E1116" fillOpacity="0.06" />
          <line x1="64" y1="210" x2="530" y2="210" stroke="rgba(14,17,22,0.16)" strokeWidth="1" />
          <rect x="190" y="120" width="340" height="3" fill={accentHex} />
          <circle cx="190" cy="210" r="5" fill={accentHex} />
        </svg>
      );
    case 'landing-pages':
      return (
        <svg viewBox="0 0 600 460" className="lcc-art__svg" aria-hidden="true">
          <polygon points="40,44 560,44 410,410 190,410" fill="#FFFFFF" fillOpacity="0.65" />
          <polygon points="120,76 480,76 376,380 224,380" fill="#E4DFD6" fillOpacity="0.7" />
          <circle cx="300" cy="222" r="118" fill={accentSoft} />
          <circle cx="300" cy="222" r="58" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="300" cy="222" r="14" fill={accentHex} />
          <line x1="300" y1="30" x2="300" y2="430" stroke="rgba(14,17,22,0.15)" strokeWidth="1" />
        </svg>
      );
    case 'online-stores':
      return (
        <svg viewBox="0 0 600 460" className="lcc-art__svg" aria-hidden="true">
          <rect x="52" y="126" width="152" height="252" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="224" y="68" width="152" height="310" fill="#E2E6E2" fillOpacity="0.9" />
          <rect x="396" y="158" width="152" height="220" fill="#FFFFFF" fillOpacity="0.78" />
          <rect x="224" y="68" width="152" height="5" fill={accentHex} />
          <circle cx="300" cy="212" r="56" fill={accentSoft} />
          <path d="M52 378 L548 378" stroke="rgba(14,17,22,0.24)" strokeWidth="1.2" />
          <rect x="116" y="290" width="368" height="44" fill="#0E1116" fillOpacity="0.05" />
        </svg>
      );
    case 'service-product-catalogues':
      return (
        <svg viewBox="0 0 600 460" className="lcc-art__svg" aria-hidden="true">
          <rect x="70" y="72" width="420" height="296" fill="#FFFFFF" fillOpacity="0.45" />
          <rect x="108" y="96" width="420" height="296" fill="#E8E4DC" fillOpacity="0.75" />
          <rect x="146" y="120" width="400" height="284" fill="#FFFFFF" fillOpacity="0.9" />
          {[0, 1, 2, 3].map((row) => (
            <line
              key={row}
              x1="176"
              y1={178 + row * 52}
              x2="516"
              y2={178 + row * 52}
              stroke="rgba(14,17,22,0.12)"
              strokeWidth="1"
            />
          ))}
          <rect x="146" y="120" width="7" height="284" fill={accentHex} />
          <rect x="176" y="190" width="160" height="26" fill={accentSoft} />
        </svg>
      );
    case 'website-redesigns':
      return (
        <svg viewBox="0 0 600 460" className="lcc-art__svg" aria-hidden="true">
          <rect
            x="88"
            y="84"
            width="320"
            height="276"
            fill="none"
            stroke="rgba(14,17,22,0.22)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            transform="rotate(-8 248 222)"
          />
          <rect x="200" y="78" width="320" height="296" fill="#E3E8E7" fillOpacity="0.88" />
          <rect x="234" y="112" width="252" height="228" fill="#FFFFFF" fillOpacity="0.82" />
          <circle cx="200" cy="226" r="68" fill={accentSoft} />
          <line x1="200" y1="78" x2="520" y2="78" stroke={accentHex} strokeWidth="4" />
          <line x1="88" y1="226" x2="546" y2="226" stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 600 460" className="lcc-art__svg" aria-hidden="true">
          <circle cx="330" cy="228" r="168" fill="#FFFFFF" fillOpacity="0.58" />
          <circle cx="330" cy="228" r="126" fill="none" stroke="rgba(14,17,22,0.16)" strokeWidth="1" />
          <circle cx="330" cy="228" r="82" fill={accentSoft} />
          <path d="M330 60 A168 168 0 0 1 498 228" fill="none" stroke={accentHex} strokeWidth="3.5" />
          <path d="M162 228 A168 168 0 0 1 330 60" fill="none" stroke="rgba(14,17,22,0.12)" strokeWidth="1" />
          <line x1="80" y1="228" x2="560" y2="228" stroke="rgba(14,17,22,0.14)" strokeWidth="1" />
          <circle cx="330" cy="228" r="11" fill={accentHex} />
        </svg>
      );
  }
}

export default function LivingCanvasC() {
  const headingId = useId();
  const rootRef = useRef(null);
  const frameRef = useRef(null);
  const tabRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const active = WEB_OFFERINGS[activeIndex];
  const accentHex = active.tone.accent === 'orange' ? '#FF9F1C' : '#2EC4B6';
  const accentTextHex = active.tone.accent === 'orange' ? '#A85500' : '#0B6E65';

  // Restrained desktop-only fine-pointer depth (±10px max)
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;
    const finePointer =
      window.matchMedia?.('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer) return undefined;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = null;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      frame.style.setProperty('--lcc-px', cx.toFixed(4));
      frame.style.setProperty('--lcc-py', cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onMove = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      tx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      ty = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    frame.addEventListener('pointermove', onMove, { passive: true });
    frame.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      frame.removeEventListener('pointermove', onMove);
      frame.removeEventListener('pointerleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-lcc-intro]', {
        y: 28,
        opacity: 0,
        duration: 0.82,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-lcc-num]',
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        '[data-lcc-art]',
        { scale: 0.94, opacity: 0, y: 18 },
        { scale: 1, opacity: 1, y: 0, duration: 0.78, ease: 'power3.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        '[data-lcc-title]',
        { yPercent: 108 },
        { yPercent: 0, duration: 0.64, ease: 'power3.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        '[data-lcc-copy]',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.54, stagger: 0.06, ease: 'power2.out', overwrite: 'auto' }
      );
    }, frame);

    return () => ctx.revert();
  }, [activeIndex]);

  useEffect(() => {
    tabRefs.current[activeIndex]?.scrollIntoView?.({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  }, [activeIndex]);

  const step = (delta) => {
    setActiveIndex((prev) => (prev + delta + WEB_OFFERINGS.length) % WEB_OFFERINGS.length);
  };

  const handleKeyDown = (event, idx) => {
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
      className="lcc-page"
      style={{
        '--lcc-surface': active.tone.surface,
        '--lcc-wash': active.tone.lightWash,
        '--lcc-accent': accentHex,
        '--lcc-accent-text': accentTextHex,
      }}
    >
      <PreviewSwitcher active="C" />
      <section className="lcc-section" aria-labelledby={headingId}>
        {/* 1. Theatrical Asymmetric Opening */}
        <header className="container lcc-opening">
          <div className="lcc-opening__meta" data-lcc-intro>
            <span className="eyebrow">01 / what we offer</span>
            <span className="lcc-variation-note">Variation C · Cinematic layered</span>
          </div>

          <h1 id={headingId} className="lcc-hero-type" data-lcc-intro>
            <span className="lcc-hero-type__left">A living</span>
            <span className="lcc-hero-type__right">
              canvas<span className="lcc-hero-type__dot">.</span>
            </span>
          </h1>

          <p className="lcc-opening__lead" data-lcc-intro>
            Six ways we shape the web around your business—staged as one continuous
            layered studio where structure, clarity, and craft adapt to every goal.
          </p>
        </header>

        {/* 2. Layered Studio Frame */}
        <div ref={frameRef} className="lcc-frame">
          {/* Layer 0: Soft Environmental Spotlight */}
          <div className="lcc-layer-light" aria-hidden="true" />
          <div className="lcc-layer-axis" aria-hidden="true" />

          {/* Layer 1: Giant Cropped Background Numeral */}
          <div className="lcc-layer-num" aria-hidden="true">
            <span key={active.id} data-lcc-num className="tabular-num lcc-big-num">
              {active.index}
            </span>
          </div>

          <div className="container lcc-frame__grid">
            {/* Layer 3: Foreground Editorial Anchor */}
            <div
              role="tabpanel"
              id={`lcc-panel-${active.id}`}
              aria-labelledby={`lcc-tab-${active.id}`}
              className="lcc-editorial"
            >
              <span className="lcc-editorial__kicker" data-lcc-copy>
                {active.bestFor}
              </span>

              <div className="lcc-mask">
                <h2 key={active.id} data-lcc-title className="lcc-editorial__title">
                  {active.title}
                </h2>
              </div>

              <p className="lcc-editorial__angle" data-lcc-copy>
                {active.angle}
              </p>

              <p className="lcc-editorial__desc" data-lcc-copy>
                {active.summary}
              </p>

              <div className="lcc-progress-row" data-lcc-copy>
                <span className="tabular-num lcc-progress-label">
                  {active.index} of {String(WEB_OFFERINGS.length).padStart(2, '0')}
                </span>
                <div className="lcc-progress-bar" aria-hidden="true">
                  <span
                    className="lcc-progress-fill"
                    style={{
                      transform: `scaleX(${(activeIndex + 1) / WEB_OFFERINGS.length})`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Layer 2: Expressive Layered Art Composition */}
            <div key={`art-${active.id}`} data-lcc-art className="lcc-art">
              <LayeredArtwork offeringId={active.id} accent={active.tone.accent} />
            </div>
          </div>

          {/* 3. Tactile Bottom Selector Rail */}
          <div className="container lcc-dock-wrap">
            <div className="lcc-dock">
              <button
                type="button"
                className="lcc-dock__step"
                onClick={() => step(-1)}
                aria-label="Previous offering"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>

              <div
                className="lcc-dock__tabs"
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
                      id={`lcc-tab-${item.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`lcc-panel-${item.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      className={`lcc-dock__tab${isSelected ? ' is-active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                    >
                      <span className="tabular-num lcc-dock__num">{item.index}</span>
                      <span>{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className="lcc-dock__step"
                onClick={() => step(1)}
                aria-label="Next offering"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
