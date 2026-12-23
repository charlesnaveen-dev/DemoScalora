import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';
import { prefersReducedMotion } from '../utils/motion';
import './DarkSectionsPreview.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICE_OPTIONS = [
  { slug: 'web-development', name: 'Web Development' },
  { slug: 'application-development', name: 'Application Development' },
  { slug: 'software-development', name: 'Software Development' },
  { slug: 'business-automation', name: 'Business Automation' },
  { slug: 'ai-solutions', name: 'AI Solutions' },
  { slug: 'digital-growth', name: 'Digital Growth' },
];

export default function DarkSectionsPreview() {
  const [serviceSlug, setServiceSlug] = useState('web-development');
  const [activeIndex, setActiveIndex] = useState(0);
  const [runKey, setRunKey] = useState(0);

  const rootRef = useRef(null);
  const wygHeadRef = useRef(null);
  const wygGridRef = useRef(null);
  const hwdHeadRef = useRef(null);
  const timelineRef = useRef(null);
  const railFillRef = useRef(null);
  const reelTrackRef = useRef(null);
  const progressFillRef = useRef(null);
  const stepRefs = useRef([]);

  const content =
    SERVICE_DETAIL_CONTENT[serviceSlug] || SERVICE_DETAIL_CONTENT['web-development'];
  const whatYouGet = content.whatYouGet;
  const benefitItems = whatYouGet?.items || [];
  const deliveryProcess = content.deliveryProcess;
  const steps = deliveryProcess?.steps || [];
  const totalSteps = steps.length;
  const lastStepLabel =
    steps[totalSteps - 1]?.step || String(totalSteps).padStart(2, '0');
  const activeStepLabel = steps[activeIndex]?.step || steps[0]?.step || '01';
  const progressRatio = totalSteps > 1 ? activeIndex / (totalSteps - 1) : 1;

  useEffect(() => {
    setActiveIndex(0);
  }, [serviceSlug]);

  // Synchronized vertical masked numeral reel & horizontal progress bar
  useEffect(() => {
    const trackEl = reelTrackRef.current;
    const progressEl = progressFillRef.current;
    if (totalSteps === 0) return;

    const targetYPercent = -((100 / totalSteps) * activeIndex);
    const targetScaleX =
      totalSteps > 1 ? Math.max(0.08, activeIndex / (totalSteps - 1)) : 1;

    if (prefersReducedMotion()) {
      if (trackEl) gsap.set(trackEl, { yPercent: targetYPercent });
      if (progressEl) gsap.set(progressEl, { scaleX: targetScaleX });
      return;
    }

    if (trackEl) {
      gsap.to(trackEl, {
        yPercent: targetYPercent,
        duration: 0.44,
        ease: 'power3.out',
        overwrite: true,
      });
    }

    if (progressEl) {
      gsap.to(progressEl, {
        scaleX: targetScaleX,
        duration: 0.44,
        ease: 'power3.out',
        overwrite: true,
      });
    }
  }, [activeIndex, totalSteps]);

  useEffect(() => {
    const rootEl = rootRef.current;
    const wygHeadEl = wygHeadRef.current;
    const wygGridEl = wygGridRef.current;
    const hwdHeadEl = hwdHeadRef.current;
    const timelineEl = timelineRef.current;
    const railFillEl = railFillRef.current;
    const items = gsap.utils.toArray('.dsp-hwd__item', timelineEl);

    if (!rootEl || !wygGridEl || !timelineEl) return undefined;

    const cards = gsap.utils.toArray('.dsp-glass-card', wygGridEl);

    if (prefersReducedMotion()) {
      gsap.set(cards, { clearProps: 'transform,opacity', opacity: 1 });
      if (wygHeadEl) gsap.set(wygHeadEl, { clearProps: 'transform,opacity', opacity: 1 });
      if (hwdHeadEl) gsap.set(hwdHeadEl, { clearProps: 'transform,opacity', opacity: 1 });
      if (railFillEl) gsap.set(railFillEl, { scaleY: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Gentle editorial heading reveals (no bounce, short travel)
      [wygHeadEl, hwdHeadEl].filter(Boolean).forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // What You Get — sequential dark glass card entrance
      mm.add('(min-width: 641px)', () => {
        gsap.from(cards, {
          opacity: 0,
          y: 30,
          duration: 0.68,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: wygGridEl,
            start: 'top 86%',
            once: true,
          },
        });
      });

      mm.add('(max-width: 640px)', () => {
        gsap.from(cards, {
          opacity: 0,
          y: 18,
          duration: 0.46,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: wygGridEl,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // How We Deliver — scroll-driven vertical rail progress
      if (railFillEl) {
        gsap.fromTo(
          railFillEl,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineEl,
              start: 'top 64%',
              end: 'bottom 58%',
              scrub: 0.35,
            },
          }
        );
      }

      // How We Deliver — contiguous active step tracking
      items.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 56%',
          end: 'bottom 56%',
          invalidateOnRefresh: true,
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
          onToggle: (self) => {
            if (self.isActive) setActiveIndex(idx);
          },
        });
      });

      if (items.length > 0) {
        ScrollTrigger.create({
          trigger: items[0],
          start: 'top 56%',
          invalidateOnRefresh: true,
          onLeaveBack: () => setActiveIndex(0),
        });
        ScrollTrigger.create({
          trigger: items[items.length - 1],
          start: 'bottom 56%',
          invalidateOnRefresh: true,
          onEnter: () => setActiveIndex(items.length - 1),
        });
      }
    }, rootRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [serviceSlug, benefitItems.length, steps.length, runKey]);

  const jumpToStep = (idx) => {
    const el = stepRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'center',
    });
    setActiveIndex(idx);
  };

  const replay = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActiveIndex(0);
    setRunKey((k) => k + 1);
  };

  return (
    <div ref={rootRef} className="dsp-page">
      {/* Slim review bar (preview only) */}
      <header className="dsp-bar">
        <div className="dsp-bar__left">
          <span className="dsp-bar__pill">Preview Only · Not In Production</span>
          <strong className="dsp-bar__title">
            What You Get &amp; How We Deliver — Combined Dark Environment
          </strong>
        </div>

        <div className="dsp-bar__controls">
          <select
            className="dsp-select"
            aria-label="Preview service"
            value={serviceSlug}
            onChange={(e) => setServiceSlug(e.target.value)}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.slug} value={opt.slug}>
                {opt.name}
              </option>
            ))}
          </select>

          <button type="button" className="dsp-replay" onClick={replay}>
            <RotateCcw size={13} aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </header>

      {/* Single continuous edge-to-edge #0E1116 dark environment */}
      <main className="dsp-band">
        {/* Ambient neutral depth field behind the glass cards (zero color, zero neon) */}
        <div className="dsp-ambient" aria-hidden="true" />

        {/* ------------------------------------------------------------------
            SECTION — WHAT YOU GET (Subtly Translucent Dark Glass Cards)
            ------------------------------------------------------------------ */}
        <section
          id="service-deliverables"
          className="dsp-wyg"
          aria-labelledby="dsp-wyg-heading"
        >
          <div className="container dsp-container">
            <header ref={wygHeadRef} className="dsp-section-head">
              <span className="dsp-eyebrow">02 / what you get</span>
              <h2 id="dsp-wyg-heading" className="display-h2 dsp-heading">
                {whatYouGet?.heading || 'What you get'}
              </h2>
              {whatYouGet?.intro && (
                <p className="dsp-sub">{whatYouGet.intro}</p>
              )}
            </header>

            <ul ref={wygGridRef} className="dsp-wyg__grid">
              {benefitItems.map((item, index) => {
                const num = String(index + 1).padStart(2, '0');
                return (
                  <li key={item.title} className="dsp-glass-card">
                    <div className="dsp-glass-card__top">
                      <span className="tabular-num dsp-glass-card__num">{num}</span>
                      <span className="dsp-glass-card__arrow" aria-hidden="true">
                        <ArrowRight
                          size={14}
                          strokeWidth={1.8}
                          className="dsp-glass-card__arrow-icon"
                        />
                      </span>
                    </div>

                    <h3 className="display-h3 dsp-glass-card__title">
                      {item.title}
                    </h3>
                    <p className="dsp-glass-card__desc">{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SECTION — HOW WE DELIVER (Editorial Split Vertical Timeline)
            No hard divider — continuous #0E1116 ground with compositional shift
            ------------------------------------------------------------------ */}
        <section
          id="how-we-deliver"
          className="dsp-hwd"
          aria-labelledby="dsp-hwd-heading"
        >
          <div className="container dsp-container">
            <header ref={hwdHeadRef} className="dsp-section-head">
              <span className="dsp-eyebrow">03 / how we deliver</span>
              <h2 id="dsp-hwd-heading" className="display-h2 dsp-heading">
                {deliveryProcess?.heading || 'How we deliver'}
              </h2>
              {deliveryProcess?.intro && (
                <p className="dsp-sub">{deliveryProcess.intro}</p>
              )}
            </header>

            <div className="dsp-hwd__layout">
              {/* Left Column: Sticky Oversized Numeral + Hairline Progress */}
              <aside className="dsp-hwd__rail-col" aria-hidden="true">
                <div className="dsp-hwd__sticky">
                  <div className="dsp-hwd__counter-mask">
                    <div ref={reelTrackRef} className="dsp-hwd__reel">
                      {steps.map((item) => (
                        <span
                          key={item.step}
                          className="tabular-num dsp-hwd__counter"
                        >
                          {item.step}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="dsp-hwd__progress">
                    <span className="tabular-num dsp-hwd__progress-num">
                      {activeStepLabel}
                    </span>
                    <span className="dsp-hwd__progress-track">
                      <span
                        ref={progressFillRef}
                        className="dsp-hwd__progress-fill"
                      />
                    </span>
                    <span className="tabular-num dsp-hwd__progress-num dsp-hwd__progress-num--muted">
                      {lastStepLabel}
                    </span>
                  </div>
                </div>
              </aside>

              {/* Right Column: Precise 1px Vertical Rail + Steps */}
              <div ref={timelineRef} className="dsp-hwd__timeline">
                <span className="dsp-hwd__line-track" aria-hidden="true">
                  <span ref={railFillRef} className="dsp-hwd__line-fill" />
                </span>

                <ol className="dsp-hwd__list">
                  {steps.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    const isPast = idx < activeIndex;
                    return (
                      <li
                        key={item.step}
                        ref={(node) => {
                          stepRefs.current[idx] = node;
                        }}
                        className={`dsp-hwd__item${isActive ? ' is-active' : ''}${
                          isPast ? ' is-past' : ''
                        }`}
                      >
                        <span className="dsp-hwd__node" aria-hidden="true" />

                        <button
                          type="button"
                          className="dsp-hwd__step"
                          onClick={() => jumpToStep(idx)}
                          aria-current={isActive ? 'step' : undefined}
                        >
                          <div className="dsp-hwd__meta">
                            <span className="tabular-num dsp-hwd__meta-step">
                              {item.step}
                            </span>
                            <span className="dsp-hwd__meta-sep" aria-hidden="true">
                              /
                            </span>
                            <span className="dsp-hwd__meta-time">
                              {item.timeline}
                            </span>
                          </div>

                          <h3 className="dsp-hwd__title">{item.title}</h3>
                          <p className="dsp-hwd__desc">{item.description}</p>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                {deliveryProcess?.note && (
                  <p className="dsp-hwd__note">{deliveryProcess.note}</p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="dsp-footer">
        End of combined preview · Switch services or scroll back up to evaluate continuity.
      </footer>
    </div>
  );
}
