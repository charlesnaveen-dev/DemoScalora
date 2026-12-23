import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';
import { prefersReducedMotion } from '../utils/motion';
import './HowWeDeliverPreview.css';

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

export default function HowWeDeliverPreview() {
  const [serviceSlug, setServiceSlug] = useState('web-development');
  const [surfaceTone, setSurfaceTone] = useState('deep'); // 'deep' (#0E1116) | 'offset' (#12161C)
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const railFillRef = useRef(null);
  const stepRefs = useRef([]);

  const content =
    SERVICE_DETAIL_CONTENT[serviceSlug] || SERVICE_DETAIL_CONTENT['web-development'];
  const deliveryProcess = content.deliveryProcess;
  const steps = deliveryProcess?.steps || [];
  const totalCount = steps.length;
  const firstStepLabel = steps[0]?.step || '01';
  const lastStepLabel = steps[totalCount - 1]?.step || String(totalCount).padStart(2, '0');
  const activeStepLabel = steps[activeIndex]?.step || firstStepLabel;
  const progressRatio = totalCount > 1 ? activeIndex / (totalCount - 1) : 1;

  useEffect(() => {
    setActiveIndex(0);
    stepRefs.current = [];
  }, [serviceSlug]);

  useEffect(() => {
    const timelineEl = timelineRef.current;
    const railFillEl = railFillRef.current;
    const items = stepRefs.current.filter(Boolean);
    if (!timelineEl || items.length === 0) return undefined;

    if (prefersReducedMotion()) {
      if (railFillEl) {
        gsap.set(railFillEl, { scaleY: 1 });
      }
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (railFillEl) {
        gsap.fromTo(
          railFillEl,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineEl,
              start: 'top 62%',
              end: 'bottom 58%',
              scrub: 0.35,
            },
          }
        );
      }

      items.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [serviceSlug, steps.length]);

  const jumpToStep = (idx) => {
    const el = stepRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
    setActiveIndex(idx);
  };

  return (
    <div className="hwdp-page">
      {/* Slim review bar (preview only) */}
      <header className="hwdp-bar">
        <div className="hwdp-bar__left">
          <span className="hwdp-bar__pill">Preview Only · Not In Production</span>
          <strong className="hwdp-bar__title">
            How We Deliver — Editorial Timeline
          </strong>
        </div>

        <div className="hwdp-bar__controls">
          <select
            className="hwdp-select"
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

          <div className="hwdp-tone-group" role="group" aria-label="Charcoal surface tone">
            <button
              type="button"
              className={`hwdp-tone-btn${surfaceTone === 'deep' ? ' is-active' : ''}`}
              onClick={() => setSurfaceTone('deep')}
            >
              #0E1116
            </button>
            <button
              type="button"
              className={`hwdp-tone-btn${surfaceTone === 'offset' ? ' is-active' : ''}`}
              onClick={() => setSurfaceTone('offset')}
            >
              #12161C
            </button>
          </div>
        </div>
      </header>

      {/* Main proposed editorial timeline section */}
      <section
        ref={sectionRef}
        className={`hwd${surfaceTone === 'offset' ? ' hwd--offset' : ''}`}
        aria-labelledby="hwd-heading"
      >
        <div className="container hwd__inner">
          {/* Editorial Section Header */}
          <header className="hwd__header">
            <span className="eyebrow eyebrow--on-dark">03 / how we deliver</span>
            <h2 id="hwd-heading" className="display-h2 hwd__heading">
              {deliveryProcess?.heading || 'How we deliver'}
            </h2>
            {deliveryProcess?.intro && (
              <p className="hwd__intro">{deliveryProcess.intro}</p>
            )}
          </header>

          {/* Split Editorial Timeline */}
          <div className="hwd__layout">
            {/* Left Column: Sticky Oversized Step Numeral + Minimal Progress Rule */}
            <aside className="hwd__rail-col" aria-hidden="true">
              <div className="hwd__sticky">
                <div className="hwd__counter-mask">
                  <span
                    key={`${serviceSlug}-${activeStepLabel}`}
                    className="tabular-num hwd__counter"
                  >
                    {activeStepLabel}
                  </span>
                </div>

                <div className="hwd__progress">
                  <span className="tabular-num hwd__progress-end">
                    {activeStepLabel}
                  </span>
                  <span className="hwd__progress-track">
                    <span
                      className="hwd__progress-fill"
                      style={{ transform: `scaleX(${Math.max(0.08, progressRatio)})` }}
                    />
                  </span>
                  <span className="tabular-num hwd__progress-end hwd__progress-end--total">
                    {lastStepLabel}
                  </span>
                </div>
              </div>
            </aside>

            {/* Right Column: Thin Vertical Timeline + Steps */}
            <div ref={timelineRef} className="hwd__timeline">
              <span className="hwd__line-track" aria-hidden="true">
                <span ref={railFillRef} className="hwd__line-fill" />
              </span>

              <ol className="hwd__list">
                {steps.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  return (
                    <li
                      key={item.step}
                      ref={(node) => {
                        stepRefs.current[idx] = node;
                      }}
                      className={`hwd__item${isActive ? ' is-active' : ''}${
                        isPast ? ' is-past' : ''
                      }`}
                    >
                      <span className="hwd__node" aria-hidden="true" />

                      <button
                        type="button"
                        className="hwd__card"
                        onClick={() => jumpToStep(idx)}
                        aria-current={isActive ? 'step' : undefined}
                      >
                        <div className="hwd__meta">
                          <span className="tabular-num hwd__meta-step">
                            {item.step}
                          </span>
                          <span className="hwd__meta-sep" aria-hidden="true">
                            /
                          </span>
                          <span className="hwd__meta-time">{item.timeline}</span>
                        </div>

                        <h3 className="hwd__title">{item.title}</h3>
                        <p className="hwd__desc">{item.description}</p>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {deliveryProcess?.note && (
                <p className="hwd__note">{deliveryProcess.note}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="hwdp-footer">
        Scroll up and down to inspect the timeline progression · Select any step to focus it.
      </footer>
    </div>
  );
}
