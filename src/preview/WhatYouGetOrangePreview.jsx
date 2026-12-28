import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';
import { prefersReducedMotion } from '../utils/motion';
import './WhatYouGetOrangePreview.css';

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

const BADGE_MODES = [
  { id: 'balanced', label: 'Teal + Orange' },
  { id: 'teal', label: 'Teal Only' },
  { id: 'trio', label: 'Why Scalarow Trio' },
];

function getBadgeTone(index, mode) {
  if (mode === 'teal') return 'teal';
  if (mode === 'trio') {
    if (index === 3) return 'dark';
    return index % 2 === 0 ? 'teal' : 'orange';
  }
  return index % 2 === 0 ? 'teal' : 'orange';
}

export default function WhatYouGetOrangePreview() {
  const [serviceSlug, setServiceSlug] = useState('web-development');
  const [badgeMode, setBadgeMode] = useState('balanced');

  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const gridRef = useRef(null);

  const content =
    SERVICE_DETAIL_CONTENT[serviceSlug] || SERVICE_DETAIL_CONTENT['web-development'];
  const whatYouGet = content.whatYouGet;
  const items = whatYouGet?.items || [];
  const headingId = `wyg-orange-heading-${serviceSlug}`;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headEl = headRef.current;
    const gridEl = gridRef.current;
    if (!sectionEl || !gridEl || items.length === 0) return undefined;

    const cards = gsap.utils.toArray('.wygop-card', gridEl);
    if (cards.length === 0) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(cards, { clearProps: 'transform,opacity', opacity: 1 });
      if (headEl) gsap.set(headEl, { clearProps: 'transform,opacity', opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      if (headEl) {
        gsap.from(headEl, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headEl,
            start: 'top 92%',
            once: true,
            invalidateOnRefresh: true,
          },
        });
      }

      mm.add('(min-width: 641px)', () => {
        gsap.from(cards, {
          opacity: 0,
          y: 30,
          duration: 0.68,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: gridEl,
            start: 'top 90%',
            once: true,
            invalidateOnRefresh: true,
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
            trigger: gridEl,
            start: 'top 94%',
            once: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [serviceSlug, items.length]);

  return (
    <div className="wygop-page">
      {/* Compact Preview Control Bar (not part of the section) */}
      <header className="wygop-bar" aria-label="Preview controls">
        <div className="wygop-bar__left">
          <span className="wygop-bar__pill">Preview Only</span>
          <span className="wygop-bar__title">
            02 / What You Get — Why Scalarow Orange Direction
          </span>
        </div>

        <div className="wygop-bar__controls">
          <label className="wygop-bar__field">
            <span className="wygop-bar__label">Service</span>
            <select
              className="wygop-bar__select"
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.slug} value={opt.slug}>
                  {opt.name}
                </option>
              ))}
            </select>
          </label>

          <div className="wygop-bar__seg" role="group" aria-label="Number badge accents">
            {BADGE_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={`wygop-bar__seg-btn${
                  badgeMode === mode.id ? ' is-active' : ''
                }`}
                aria-pressed={badgeMode === mode.id}
                onClick={() => setBadgeMode(mode.id)}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Preceding Section Context Band (01 / What We Offer — #FAFAF8) */}
      <div className="wygop-context-top" aria-hidden="true">
        <div className="container wygop-context__inner">
          <span className="wygop-context__tag">Preceding section: 01 / What we offer (#FAFAF8)</span>
          <span className="wygop-context__meta">Transition into #F08D0C</span>
        </div>
      </div>

      {/* Exact Leading Edge Hairline (mirrors existing aperture seam) */}
      <div className="wygop-seam" aria-hidden="true">
        <div className="container wygop-seam__wrap">
          <div className="wygop-seam__rule">
            <span className="wygop-seam__tip wygop-seam__tip--teal" />
            <span className="wygop-seam__tip wygop-seam__tip--dark" />
          </div>
        </div>
      </div>

      {/* TARGET SECTION PREVIEW — 02 / What You Get (Orange Field #F08D0C) */}
      <section
        ref={sectionRef}
        id="service-deliverables-preview"
        className="wygop-section"
        aria-labelledby={headingId}
      >
        <div className="container wygop-container">
          <header ref={headRef} className="wygop-head">
            <span className="wygop-eyebrow">02 / What you get</span>
            <h2 id={headingId} className="display-h2 wygop-heading">
              {whatYouGet?.heading || 'What you get'}
            </h2>
            {whatYouGet?.intro && (
              <p className="wygop-sub">{whatYouGet.intro}</p>
            )}
          </header>

          <ul ref={gridRef} className="wygop-grid">
            {items.map((item, index) => {
              const num = String(index + 1).padStart(2, '0');
              const tone = getBadgeTone(index, badgeMode);
              return (
                <li
                  key={item.title}
                  className={`wygop-card wygop-card--${tone}`}
                >
                  <div className="wygop-card__top">
                    <span className="tabular-num wygop-card__num">{num}</span>
                    <span className="wygop-card__arrow" aria-hidden="true">
                      <ArrowRight
                        size={14}
                        strokeWidth={1.9}
                        className="wygop-card__arrow-icon"
                      />
                    </span>
                  </div>

                  <h3 className="display-h3 wygop-card__title">{item.title}</h3>
                  <p className="wygop-card__desc">{item.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Following Section Context Band (03 / How We Deliver — #0E1116) */}
      <div className="wygop-context-bottom" aria-hidden="true">
        <div className="container wygop-context__inner">
          <span className="wygop-context__tag wygop-context__tag--dark">
            Following section: 03 / How we deliver (#0E1116)
          </span>
          <span className="wygop-context__meta wygop-context__meta--dark">
            Transition from #F08D0C
          </span>
        </div>
      </div>
    </div>
  );
}
