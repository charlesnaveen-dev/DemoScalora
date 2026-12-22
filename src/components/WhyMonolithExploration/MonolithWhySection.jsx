import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../utils/motion';
import { monolithWhyContent } from './monolithWhyData';
import MonolithSculpture from './MonolithSculpture';
import './MonolithWhySection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Refined Direction 01 — The Parametric Monolith.
 * Unboxed darkroom composition combining:
 *   Left  : Mixed Space Grotesk + Playfair Display italic headline and bare hairline ledger (01–03)
 *   Right : Sculptural 3-plane 3D architectural assembly responding to scroll, click, and hover
 */
export default function MonolithWhySection({ id = 'why-scalarow' }) {
  const headingId = useId();
  const baseId = useId().replace(/:/g, '');
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const buttonRefs = useRef([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [entered, setEntered] = useState(() => prefersReducedMotion());

  const manualLockRef = useRef(null);
  const liveProgressRef = useRef(0);

  const {
    eyebrow,
    headlineBefore,
    headlineLinePrefix,
    headlineItalic,
    headlineLineSuffix,
    supportingCopy,
    principles,
  } = monolithWhyContent;

  const selectPrinciple = useCallback((nextIdx, { focusButton = false } = {}) => {
    manualLockRef.current = {
      index: nextIdx,
      progress: liveProgressRef.current,
    };
    setActiveIndex(nextIdx);
    if (focusButton && buttonRefs.current[nextIdx]) {
      buttonRefs.current[nextIdx].focus({ preventScroll: true });
    }
  }, []);

  const handleKeyDown = useCallback(
    (e, idx) => {
      const total = principles.length;
      let nextIdx = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        nextIdx = (idx + 1) % total;
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        nextIdx = (idx - 1 + total) % total;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = total - 1;
      }

      if (nextIdx !== null) {
        e.preventDefault();
        selectPrinciple(nextIdx, { focusButton: true });
      }
    },
    [principles.length, selectPrinciple]
  );

  // Scroll-triggered entrance choreography + desktop ScrollTrigger step progression
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    if (prefersReducedMotion()) {
      setEntered(true);
      return undefined;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const headlineLines = section.querySelectorAll('[data-m-line]');
      const italicRule = section.querySelector('[data-m-rule]');
      const sub = section.querySelector('[data-m-sub]');
      const rows = section.querySelectorAll('[data-m-row]');
      const visualWrap = section.querySelector('[data-m-visual]');

      const introTl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
        onStart: () => setEntered(true),
      });

      introTl
        .from(headlineLines, {
          yPercent: 108,
          duration: 0.78,
          stagger: 0.09,
          clearProps: 'transform',
        })
        .from(
          italicRule,
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          '-=0.35'
        )
        .from(
          sub,
          {
            y: 16,
            autoAlpha: 0,
            duration: 0.56,
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.45'
        )
        .from(
          rows,
          {
            y: 14,
            autoAlpha: 0,
            duration: 0.52,
            stagger: 0.08,
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.38'
        )
        .from(
          visualWrap,
          {
            autoAlpha: 0,
            scale: 0.97,
            duration: 0.72,
            clearProps: 'transform,opacity,visibility',
          },
          '0.15'
        );

      ScrollTrigger.create({
        trigger: section,
        start: 'top 86%',
        once: true,
        onEnter: () => introTl.play(),
        onRefresh: (self) => {
          if (
            self.progress > 0 ||
            self.isActive ||
            section.getBoundingClientRect().top < window.innerHeight * 0.9
          ) {
            introTl.play();
          }
        },
      });

      if (section.getBoundingClientRect().top < window.innerHeight * 0.9) {
        introTl.play();
      }

      // Desktop scroll-stepped progression without hijacking direct clicks
      mm.add('(min-width: 992px)', () => {
        ScrollTrigger.create({
          trigger: track,
          start: 'top top+=76',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            liveProgressRef.current = p;
            setScrollProgress(p);

            if (manualLockRef.current !== null) {
              if (Math.abs(p - manualLockRef.current.progress) < 0.16) {
                return;
              }
              manualLockRef.current = null;
            }

            const band = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
            setActiveIndex((prev) => (prev === band ? prev : band));
          },
          onLeaveBack: () => {
            manualLockRef.current = null;
            liveProgressRef.current = 0;
            setScrollProgress(0);
            setActiveIndex(0);
          },
        });
      });
    }, section);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    let alive = true;
    document.fonts?.ready?.then(() => {
      if (alive) ScrollTrigger.refresh();
    });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="monolith-why"
      aria-labelledby={headingId}
    >
      <div className="monolith-why__grain" aria-hidden="true" />

      <div ref={trackRef} className="monolith-why__track">
        <div className="monolith-why__sticky">
          <div className="container monolith-why__inner">
            <div className="monolith-why__grid">
              {/* LEFT COLUMN: Editorial Manifesto & Bare Hairline Index */}
              <div className="monolith-why__left">
                <span className="home-eyebrow home-eyebrow--on-dark monolith-why__eyebrow">
                  <span className="home-eyebrow__dot" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </span>

                <h2 id={headingId} className="monolith-why__headline">
                  <span className="monolith-why__line-mask">
                    <span className="monolith-why__line-inner" data-m-line>
                      {headlineBefore}
                    </span>
                  </span>
                  <span className="monolith-why__line-mask">
                    <span className="monolith-why__line-inner" data-m-line>
                      {headlineLinePrefix}
                      <span className="monolith-why__serif-italic">
                        {headlineItalic}
                        <span className="monolith-why__serif-rule" data-m-rule aria-hidden="true" />
                      </span>
                      {headlineLineSuffix}
                    </span>
                  </span>
                </h2>

                <p className="monolith-why__support" data-m-sub>
                  {supportingCopy}
                </p>

                {/* Unboxed 01–03 Hairline Manifesto Ledger */}
                <div className="monolith-ledger" role="presentation">
                  {principles.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    const btnId = `${baseId}-btn-${item.id}`;
                    const panelId = `${baseId}-panel-${item.id}`;

                    return (
                      <div
                        key={item.id}
                        data-m-row
                        className={`monolith-ledger__item ${isActive ? 'is-active' : ''}`}
                      >
                        <button
                          ref={(el) => {
                            buttonRefs.current[idx] = el;
                          }}
                          type="button"
                          id={btnId}
                          aria-expanded={isActive}
                          aria-controls={panelId}
                          onClick={() => selectPrinciple(idx)}
                          onKeyDown={(e) => handleKeyDown(e, idx)}
                          className="monolith-ledger__trigger"
                        >
                          <span className="tabular-num monolith-ledger__num">{item.num}</span>
                          <span className="monolith-ledger__title">{item.title}</span>
                          <span className="monolith-ledger__role">{item.planeRole}</span>
                        </button>

                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          aria-hidden={!isActive}
                          className="monolith-ledger__expand"
                        >
                          <div className="monolith-ledger__expand-inner">
                            <p className="monolith-ledger__desc">{item.description}</p>
                            <span className="monolith-ledger__layer-meta">
                              {item.sculptureLayer}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT COLUMN: Open-Space Sculptural 3-Plane Installation */}
              <div className="monolith-why__right" data-m-visual>
                <MonolithSculpture
                  activeIndex={activeIndex}
                  scrollProgress={scrollProgress}
                  visible={entered}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
