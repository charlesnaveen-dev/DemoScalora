import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
} from '../../../utils/motion';
import { whyChooseUsContent } from './whyChooseUsData';
import './WhyChooseUsSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * "02 / WHY SCALAROW" — Typography-led orange field with asymmetric
 * four-card bento layout (desktop 3-col, tablet 2-col, mobile stacked).
 */
export default function WhyChooseUsSection({
  id = 'why-scalarow',
  seamlessBottom = false,
}) {
  const headingId = useId();
  const sectionRef = useRef(null);

  const { intro, principles } = whyChooseUsContent;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia(section);
    const openingCopy = section.querySelector('[data-wcu-opening-copy]');

    const ctx = gsap.context(() => {
      const horizon = section.querySelector('[data-wcu-horizon]');
      const horizonLine = section.querySelector('[data-wcu-horizon-line]');
      const horizonAccent = section.querySelector('[data-wcu-horizon-accent]');

      if (horizon || horizonLine || horizonAccent) {
        const horizonTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top top',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });

        if (horizonLine) {
          horizonTl.fromTo(
            horizonLine,
            { scaleX: 0.04 },
            { scaleX: 1, duration: 0.52, ease: 'power2.out' },
            0.02
          );
        }

        if (horizonAccent) {
          horizonTl.fromTo(
            horizonAccent,
            { scaleX: 0.04 },
            { scaleX: 1, duration: 0.48, ease: 'power2.out' },
            0.02
          );
        }

        if (horizon) {
          horizonTl.to(
            horizon,
            { autoAlpha: 0, duration: 0.16, ease: 'power1.out' },
            0.84
          );
        }
      }

      if (openingCopy) {
        gsap.from(openingCopy, {
          y: 28,
          autoAlpha: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: openingCopy,
            start: 'top 88%',
            once: true,
          },
        });
      }
    }, section);

    mm.add('(min-width: 680px)', () => {
      const cards = section.querySelectorAll('[data-wcu-card]');
      cards.forEach((card, idx) => {
        gsap.from(card, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          delay: idx * 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
        });
      });
    });

    mm.add('(max-width: 679px)', () => {
      const cards = section.querySelectorAll('[data-wcu-card]');
      cards.forEach((card) => {
        gsap.from(card, {
          y: 20,
          autoAlpha: 0,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true,
          },
        });
      });
    });

    scheduleScrollTriggerRefresh();
    let alive = true;
    document.fonts?.ready?.then(() => {
      if (alive) scheduleScrollTriggerRefresh();
    });

    return () => {
      alive = false;
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={seamlessBottom ? 'why-u why-u--seamless' : 'why-u'}
      aria-labelledby={headingId}
    >
      {/* Expanding Horizon threshold line at the leading edge of Why Scalarow */}
      <div className="why-u__horizon" data-wcu-horizon aria-hidden="true">
        <div className="why-u__horizon-line" data-wcu-horizon-line />
        <div className="why-u__horizon-accent" data-wcu-horizon-accent />
      </div>

      <div className="container why-u__inner">
        {/* Centered Typography-Led Introduction */}
        <header className="why-u__opening" data-wcu-opening-copy>
          <h2 id={headingId} className="why-u__title">
            Why SCALAROW?
          </h2>

          <p className="why-u__intro">{intro}</p>

          <p className="why-u__meta-line">
            Fixed pricing · Clear timelines · Support after launch
          </p>
        </header>

        {/* Asymmetrical Responsive Four-Card Grid */}
        <div className="why-u__bento">
          {principles.map((item) => (
            <article
              key={item.id}
              data-wcu-card
              className={`why-u__card why-u__card--${item.slot} why-u__card--${item.num} why-u__card--${item.accent}`}
            >
              <div className="why-u__card-top">
                <span className="tabular-num why-u__card-num">{item.num}</span>
                <span className="why-u__card-tag">{item.tag}</span>
              </div>

              <div className="why-u__card-content">
                <h3 className="why-u__card-title">{item.title}</h3>
                <p className="why-u__card-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Smooth bottom bridge when not followed by WhyToBuildTransition */}
      {!seamlessBottom && (
        <div className="why-u__bridge-bottom" aria-hidden="true" />
      )}
    </section>
  );
}
