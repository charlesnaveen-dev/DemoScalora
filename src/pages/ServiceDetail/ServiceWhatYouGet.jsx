import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { prefersReducedMotion } from '../../utils/motion';
import './ServiceWhatYouGet.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Shared Section 02 ("What You Get") for all six individual SCALAROW service pages.
 * Approved full-dark (#0E1116) section with subtly translucent charcoal glass cards,
 * neutral borders, 01-06 tabular numbering, and scroll-triggered GSAP stagger reveal.
 */
export default function ServiceWhatYouGet({ serviceSlug, whatYouGet }) {
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const gridRef = useRef(null);

  const headingId = `sd-get-heading-${serviceSlug}`;
  const items = whatYouGet?.items || [];

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headEl = headRef.current;
    const gridEl = gridRef.current;
    if (!sectionEl || !gridEl || items.length === 0) return undefined;

    const cards = gsap.utils.toArray('.sd-wyg-card', gridEl);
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
            start: 'top 90%',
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
            start: 'top 86%',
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
            start: 'top 92%',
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
    <section
      ref={sectionRef}
      id="service-deliverables"
      className="sd-wyg"
      aria-labelledby={headingId}
    >
      <div className="sd-wyg__ambient" aria-hidden="true" />

      <div className="container sd-wyg__container">
        <header ref={headRef} className="sd-wyg__head">
          <span className="eyebrow eyebrow--on-dark">02 / What you get</span>
          <h2 id={headingId} className="display-h2 sd-wyg__heading">
            {whatYouGet?.heading || 'What you get'}
          </h2>
          {whatYouGet?.intro && (
            <p className="sd-wyg__sub">{whatYouGet.intro}</p>
          )}
        </header>

        <ul ref={gridRef} className="sd-wyg__grid">
          {items.map((item, index) => {
            const num = String(index + 1).padStart(2, '0');
            return (
              <li key={item.title} className="sd-wyg-card">
                <div className="sd-wyg-card__top">
                  <span className="tabular-num sd-wyg-card__num">{num}</span>
                  <span className="sd-wyg-card__arrow" aria-hidden="true">
                    <ArrowRight
                      size={14}
                      strokeWidth={1.8}
                      className="sd-wyg-card__arrow-icon"
                    />
                  </span>
                </div>

                <h3 className="display-h3 sd-wyg-card__title">{item.title}</h3>
                <p className="sd-wyg-card__desc">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
