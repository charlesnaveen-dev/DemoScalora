import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../../utils/motion';
import './ServiceHeroCards.css';

const SLOT_ORDER = ['tl', 'tr', 'bl', 'br'];
const DEFAULT_TONES = ['white', 'orange', 'black', 'teal'];

/**
 * Four tilted editorial information cards positioned around the centred
 * ServiceHero content (two left, two right on desktop; balanced 2x2 grid
 * below the CTA on tablet portrait and mobile).
 *
 * Strictly shares identical dimensions, colour order, typography hierarchy,
 * and restrained entrance animation across all six service pages.
 */
export default function ServiceHeroCards({
  serviceSlug,
  cards = [],
  variant = 'desktop',
}) {
  const stageRef = useRef(null);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || cards.length === 0) return undefined;

    const slotEls = gsap.utils.toArray('.shc-slot', stageEl);
    if (slotEls.length === 0) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(slotEls, { clearProps: 'opacity,transform' });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from(slotEls, {
        opacity: 0,
        y: variant === 'mobile' ? 14 : 20,
        duration: variant === 'mobile' ? 0.52 : 0.68,
        stagger: variant === 'mobile' ? 0.06 : 0.085,
        delay: variant === 'mobile' ? 0.1 : 0.12,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });
    }, stageEl);

    return () => {
      ctx.revert();
    };
  }, [serviceSlug, variant, cards.length]);

  if (!cards || cards.length === 0) return null;

  return (
    <div
      ref={stageRef}
      className={`shc-stage shc-stage--${variant}`}
      aria-hidden="true"
    >
      {cards.slice(0, 4).map((card, index) => {
        const slot = SLOT_ORDER[index] || 'tl';
        const tone = DEFAULT_TONES[index] || card.tone || 'white';

        return (
          <div
            key={`${serviceSlug}-${slot}-${card.label}`}
            className={`shc-slot shc-slot--${slot}`}
          >
            <div className={`shc-card shc-card--${slot} shc-card--${tone}`}>
              <div className="shc-card__inner">
                <span className="shc-card__label">{card.label}</span>
                <p className="shc-card__statement">{card.statement}</p>
                <p className="shc-card__desc">{card.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
