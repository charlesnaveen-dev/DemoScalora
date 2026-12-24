import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
} from '../../utils/motion';
import './ServiceHowWeDeliver.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Shared Section 03 ("How We Deliver") for all six individual SCALAROW service pages.
 * Approved editorial split vertical timeline sharing the continuous #0E1116 dark canvas.
 * Includes a bidirectional vertical masked numeral reel (01 -> 02 -> 03 -> 04 -> 05)
 * synchronized directly with the active right-side timeline step and progress rule.
 */
export default function ServiceHowWeDeliver({ serviceSlug, deliveryProcess }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const timelineRef = useRef(null);
  const railFillRef = useRef(null);
  const reelTrackRef = useRef(null);
  const progressFillRef = useRef(null);
  const stepRefs = useRef([]);

  const headingId = `sd-process-heading-${serviceSlug}`;
  const steps = deliveryProcess?.steps || [];
  const totalSteps = steps.length;
  const lastStepLabel =
    steps[totalSteps - 1]?.step || String(totalSteps).padStart(2, '0');
  const activeStepLabel = steps[activeIndex]?.step || steps[0]?.step || '01';

  useEffect(() => {
    setActiveIndex(0);
  }, [serviceSlug]);

  // Animate the masked vertical numeral reel & horizontal progress bar whenever activeIndex changes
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

  // Scroll-driven vertical timeline rail + active-step tracking (GSAP + ScrollTrigger)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headEl = headRef.current;
    const timelineEl = timelineRef.current;
    const railFillEl = railFillRef.current;
    const items = gsap.utils.toArray('.sd-hwd__item', timelineEl);

    if (!sectionEl || !timelineEl || items.length === 0) return undefined;

    if (prefersReducedMotion()) {
      if (headEl) gsap.set(headEl, { clearProps: 'transform,opacity', opacity: 1 });
      if (railFillEl) gsap.set(railFillEl, { scaleY: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (headEl) {
        gsap.from(headEl, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headEl,
            start: 'top 90%',
            once: true,
          },
        });
      }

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
            invalidateOnRefresh: true,
          },
        }
      );
      }

      // Contiguous step boundaries so scrolling down or back up always selects the exact step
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

      // Keep boundary steps pinned cleanly when scrolled above step 01 or past the final step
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
    }, sectionRef);

    scheduleScrollTriggerRefresh();
    let alive = true;
    document.fonts?.ready?.then(() => {
      if (alive) scheduleScrollTriggerRefresh();
    });

    return () => {
      alive = false;
      ctx.revert();
    };
  }, [serviceSlug, totalSteps]);

  const jumpToStep = (idx) => {
    const timelineEl = timelineRef.current;
    const el = timelineEl
      ? timelineEl.querySelectorAll('.sd-hwd__item')[idx]
      : stepRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'center',
    });
    setActiveIndex(idx);
  };

  return (
    <section
      ref={sectionRef}
      id="how-we-deliver"
      className="sd-hwd"
      aria-labelledby={headingId}
    >
      <div className="container sd-hwd__container">
        <header ref={headRef} className="sd-hwd__head">
          <span className="eyebrow eyebrow--on-dark">03 / How we deliver</span>
          <h2 id={headingId} className="display-h2 sd-hwd__heading">
            {deliveryProcess?.heading || 'How we deliver'}
          </h2>
          {deliveryProcess?.intro && (
            <p className="sd-hwd__sub">{deliveryProcess.intro}</p>
          )}
        </header>

        <div className="sd-hwd__layout">
          {/* Left Column: Sticky Oversized Numeral Reel + Hairline Progress */}
          <aside
            className="sd-hwd__rail-col"
            aria-hidden="true"
            data-active-index={activeIndex}
            data-active-step={activeStepLabel}
          >
            <div className="sd-hwd__sticky">
              <div className="sd-hwd__counter-mask">
                <div ref={reelTrackRef} className="sd-hwd__reel">
                  {steps.map((item) => (
                    <span
                      key={item.step}
                      className="tabular-num sd-hwd__counter"
                    >
                      {item.step}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sd-hwd__progress-wrap">
                <span className="sd-hwd__active-title">
                  {steps[activeIndex]?.title}
                </span>
                <div className="sd-hwd__progress">
                  <span className="tabular-num sd-hwd__progress-num">
                    {activeStepLabel}
                  </span>
                  <span className="sd-hwd__progress-track">
                    <span
                      ref={progressFillRef}
                      className="sd-hwd__progress-fill"
                    />
                  </span>
                  <span className="tabular-num sd-hwd__progress-num sd-hwd__progress-num--muted">
                    {lastStepLabel}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Precise 1px Vertical Rail + Steps */}
          <div ref={timelineRef} className="sd-hwd__timeline">
            <span className="sd-hwd__line-track" aria-hidden="true">
              <span ref={railFillRef} className="sd-hwd__line-fill" />
            </span>

            <ol className="sd-hwd__list">
              {steps.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <li
                    key={item.step}
                    ref={(node) => {
                      stepRefs.current[idx] = node;
                    }}
                    className={`sd-hwd__item${isActive ? ' is-active' : ''}${
                      isPast ? ' is-past' : ''
                    }`}
                  >
                    <span className="sd-hwd__node" aria-hidden="true" />

                    <button
                      type="button"
                      className="sd-hwd__step"
                      onClick={() => jumpToStep(idx)}
                      aria-current={isActive ? 'step' : undefined}
                    >
                      <div className="sd-hwd__meta">
                        <span className="tabular-num sd-hwd__meta-step">
                          {item.step}
                        </span>
                        <span className="sd-hwd__meta-sep" aria-hidden="true">
                          /
                        </span>
                        <span className="sd-hwd__meta-time">
                          {item.timeline}
                        </span>
                      </div>

                      <h3 className="sd-hwd__title">{item.title}</h3>
                      <p className="sd-hwd__desc">{item.description}</p>
                    </button>
                  </li>
                );
              })}
            </ol>

            {deliveryProcess?.note && (
              <p className="sd-hwd__note">{deliveryProcess.note}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
