import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../../utils/motion';
import './ServiceHeroCards.css';

const SLOT_ORDER = ['tl', 'tr', 'bl', 'br'];
const DEFAULT_TONES = ['white', 'orange', 'black', 'teal'];

/**
 * Four tilted editorial information cards positioned inside the ServiceHero
 * across all breakpoints (two upper, two lower framing centred hero copy on
 * mobile & tablet; two left, two right framing centred hero copy on desktop).
 *
 * Strictly shares identical content, dimensions, colour order, typography
 * hierarchy, and restrained entrance animation across all six service pages.
 */
export default function ServiceHeroCards({ serviceSlug, cards = [] }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || cards.length === 0) return undefined;

    const wrapEls = gsap.utils.toArray('.shc-card-wrap', stageEl);
    if (wrapEls.length === 0) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(wrapEls, { clearProps: 'opacity,transform' });
      return undefined;
    }

    const isCompact = window.matchMedia('(max-width: 1023px)').matches;
    const ctx = gsap.context(() => {
      gsap.from(wrapEls, {
        opacity: 0,
        y: isCompact ? 14 : 20,
        duration: isCompact ? 0.54 : 0.68,
        stagger: isCompact ? 0.065 : 0.085,
        delay: isCompact ? 0.1 : 0.12,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });
    }, stageEl);

    return () => {
      ctx.revert();
    };
  }, [serviceSlug, cards.length]);

  if (!cards || cards.length === 0) return null;

  return (
    <div ref={stageRef} className="shc-stage" aria-hidden="true">
      {cards.slice(0, 4).map((card, index) => {
        const slot = SLOT_ORDER[index] || 'tl';
        const tone = DEFAULT_TONES[index] || card.tone || 'white';

        return (
          <div
            key={`${serviceSlug}-${slot}-${card.label}`}
            className={`shc-slot shc-slot--${slot}`}
          >
            <div className="shc-card-wrap">
              <div className={`shc-card shc-card--${slot} shc-card--${tone}`}>
                <div className="shc-card__inner">
                  <span className="shc-card__label">{card.label}</span>
                  <p className="shc-card__statement">{card.statement}</p>
                  <p className="shc-card__desc">{card.description}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
