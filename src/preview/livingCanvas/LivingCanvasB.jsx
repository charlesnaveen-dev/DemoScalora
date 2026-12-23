import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { WEB_OFFERINGS } from './livingCanvasData';
import PreviewSwitcher from './PreviewSwitcher';

/**
 * Bespoke architectural spatial models rendered inside the daylight gallery
 * chamber — layered stone planes, soft directional shadows, and selective
 * Scalarow teal/orange accent datums. Zero browser mockups or devices.
 */
function ArchitecturalSculpture({ offeringId, accent }) {
  const accentHex = accent === 'orange' ? '#FF9F1C' : '#2EC4B6';

  switch (offeringId) {
    case 'business-websites':
      return (
        <div className="lcb-model lcb-model--business" aria-hidden="true">
          <div className="lcb-shadow lcb-shadow--wide" />
          <div className="lcb-slab lcb-slab--base" data-lcb-piece />
          <div className="lcb-slab lcb-slab--wall" data-lcb-piece />
          <div className="lcb-slab lcb-slab--canopy" data-lcb-piece />
          <div
            className="lcb-beam lcb-beam--horizontal"
            data-lcb-piece
            style={{ backgroundColor: accentHex }}
          />
          <div className="lcb-plinth lcb-plinth--pillar" data-lcb-piece />
        </div>
      );
    case 'landing-pages':
      return (
        <div className="lcb-model lcb-model--landing" aria-hidden="true">
          <div className="lcb-shadow lcb-shadow--focus" />
          <div className="lcb-wing lcb-wing--left" data-lcb-piece />
          <div className="lcb-wing lcb-wing--right" data-lcb-piece />
          <div className="lcb-beacon" data-lcb-piece>
            <span
              className="lcb-beacon__core"
              style={{ backgroundColor: accentHex }}
            />
          </div>
          <div className="lcb-datum-ring" data-lcb-piece style={{ borderColor: accentHex }} />
        </div>
      );
    case 'online-stores':
      return (
        <div className="lcb-model lcb-model--stores" aria-hidden="true">
          <div className="lcb-shadow lcb-shadow--wide" />
          <div className="lcb-pedestal lcb-pedestal--1" data-lcb-piece />
          <div className="lcb-pedestal lcb-pedestal--2" data-lcb-piece>
            <span
              className="lcb-pedestal__cap"
              style={{ backgroundColor: accentHex }}
            />
          </div>
          <div className="lcb-pedestal lcb-pedestal--3" data-lcb-piece />
          <div className="lcb-floor-line" data-lcb-piece />
        </div>
      );
    case 'service-product-catalogues':
      return (
        <div className="lcb-model lcb-model--catalog" aria-hidden="true">
          <div className="lcb-shadow lcb-shadow--wide" />
          <div className="lcb-blade lcb-blade--1" data-lcb-piece />
          <div className="lcb-blade lcb-blade--2" data-lcb-piece />
          <div className="lcb-blade lcb-blade--3" data-lcb-piece>
            <span
              className="lcb-blade__tab"
              style={{ backgroundColor: accentHex }}
            />
          </div>
          <div className="lcb-blade lcb-blade--4" data-lcb-piece />
          <div className="lcb-blade lcb-blade--5" data-lcb-piece />
        </div>
      );
    case 'website-redesigns':
      return (
        <div className="lcb-model lcb-model--redesign" aria-hidden="true">
          <div className="lcb-shadow lcb-shadow--wide" />
          <div className="lcb-ghost-frame" data-lcb-piece />
          <div className="lcb-aligned-slab" data-lcb-piece>
            <span
              className="lcb-aligned-slab__edge"
              style={{ backgroundColor: accentHex }}
            />
          </div>
          <div className="lcb-guide-line lcb-guide-line--v" data-lcb-piece />
          <div className="lcb-guide-line lcb-guide-line--h" data-lcb-piece />
        </div>
      );
    default:
      return (
        <div className="lcb-model lcb-model--care" aria-hidden="true">
          <div className="lcb-shadow lcb-shadow--focus" />
          <div className="lcb-orbit lcb-orbit--outer" data-lcb-piece />
          <div className="lcb-orbit lcb-orbit--mid" data-lcb-piece />
          <div className="lcb-orbit lcb-orbit--arc" data-lcb-piece style={{ borderTopColor: accentHex, borderRightColor: accentHex }} />
          <div className="lcb-core-disc" data-lcb-piece>
            <span className="lcb-core-dot" style={{ backgroundColor: accentHex }} />
          </div>
          <div className="lcb-balance-bar" data-lcb-piece />
        </div>
      );
  }
}

export default function LivingCanvasB() {
  const headingId = useId();
  const rootRef = useRef(null);
  const chamberRef = useRef(null);
  const railRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const active = WEB_OFFERINGS[activeIndex];
  const accentHex = active.tone.accent === 'orange' ? '#FF9F1C' : '#2EC4B6';
  const accentTextHex = active.tone.accent === 'orange' ? '#A85500' : '#0B6E65';

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-lcb-intro]', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const chamber = chamberRef.current;
    if (!chamber) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-lcb-piece]',
        { y: 24, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.72,
          stagger: 0.055,
          ease: 'power3.out',
          overwrite: 'auto',
        }
      );
      gsap.fromTo(
        '[data-lcb-copy]',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.54,
          stagger: 0.05,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    }, chamber);

    return () => ctx.revert();
  }, [activeIndex]);

  useEffect(() => {
    railRefs.current[activeIndex]?.scrollIntoView?.({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  }, [activeIndex]);

  const handleKeyDown = (event, idx) => {
    let next = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (idx + 1) % WEB_OFFERINGS.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (idx - 1 + WEB_OFFERINGS.length) % WEB_OFFERINGS.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = WEB_OFFERINGS.length - 1;
    }
    if (next !== null) {
      event.preventDefault();
      setActiveIndex(next);
      railRefs.current[next]?.focus();
    }
  };

  return (
    <main
      ref={rootRef}
      className="lcb-page"
      style={{
        '--lcb-accent': accentHex,
        '--lcb-accent-text': accentTextHex,
        '--lcb-wash': active.tone.lightWash,
      }}
    >
      <PreviewSwitcher active="B" />
      <section className="lcb-section" aria-labelledby={headingId}>
        <div className="container">
          {/* 1. Asymmetric Two-Tier Opening */}
          <header className="lcb-header">
            <div className="lcb-header__top" data-lcb-intro>
              <span className="eyebrow">01 / what we offer</span>
              <span className="lcb-variation-tag">Variation B · Architectural environment</span>
            </div>

            <div className="lcb-header__main">
              <h1 id={headingId} className="lcb-headline" data-lcb-intro>
                Every website has a job.
                <span className="lcb-headline__second">We shape the space for it.</span>
              </h1>

              <div className="lcb-intro-block" data-lcb-intro>
                <span className="lcb-intro-rule" aria-hidden="true" />
                <p className="lcb-intro-copy">
                  Explore six architectural approaches to web development—each designed
                  for a specific business purpose, from clear company presence to
                  structured catalogues and long-term care.
                </p>
              </div>
            </div>
          </header>

          {/* 2. Architectural Rail + Daylight Chamber */}
          <div className="lcb-showcase">
            {/* Compact vertical navigation rail (horizontal swipe rail on mobile) */}
            <div
              className="lcb-rail"
              role="tablist"
              aria-label="Web development offerings"
            >
              {WEB_OFFERINGS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      railRefs.current[idx] = el;
                    }}
                    id={`lcb-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`lcb-panel-${item.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className={`lcb-rail__btn${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                  >
                    <span className="tabular-num lcb-rail__num">{item.index}</span>
                    <span className="lcb-rail__title">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Monumental Daylight Gallery Chamber */}
            <div
              ref={chamberRef}
              role="tabpanel"
              id={`lcb-panel-${active.id}`}
              aria-labelledby={`lcb-tab-${active.id}`}
              className="lcb-chamber"
            >
              <div className="lcb-chamber__visual">
                <div className="lcb-chamber__light" aria-hidden="true" />
                <div className="lcb-chamber__grid" aria-hidden="true" />
                <span className="tabular-num lcb-chamber__coord" aria-hidden="true">
                  {active.index} — {active.watermark}
                </span>

                <ArchitecturalSculpture
                  key={active.id}
                  offeringId={active.id}
                  accent={active.tone.accent}
                />
              </div>

              <div className="lcb-chamber__plinth">
                <div className="lcb-plinth-head" data-lcb-copy>
                  <span className="lcb-plinth-eyebrow">{active.bestFor}</span>
                  <h2 className="lcb-plinth-title">{active.title}</h2>
                </div>

                <div className="lcb-plinth-body" data-lcb-copy>
                  <p className="lcb-plinth-angle">{active.angle}</p>
                  <p className="lcb-plinth-desc">{active.summary}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
