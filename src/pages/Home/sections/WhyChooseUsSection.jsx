import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
} from '../../../utils/motion';
import { whyChooseUsContent } from './whyChooseUsData';
import WhyScalarowVisual from './WhyScalarowVisual';
import './WhyChooseUsSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * "02 / WHY SCALAROW" — Warm Orange & Crisp White Editorial Bento Experience.
 * Combines the thinking-person visual on the left with a bold "WHY SCALAROW?"
 * headline on the right, followed by 4 progressively revealed white content cards
 * in an asymmetric bento layout.
 */
export default function WhyChooseUsSection({
  id = 'why-scalarow',
  seamlessBottom = false,
}) {
  const headingId = useId();
  const sectionRef = useRef(null);
  const qmarkRef = useRef(null);

  const { intro, principles } = whyChooseUsContent;
  const leftPrinciples = principles.slice(0, 3);
  const tallPrinciple = principles[3];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia(section);
    const openingCopy = section.querySelector('[data-wcu-opening-copy]');
    const visualPicture = qmarkRef.current?.querySelector('.why-u__visual-picture');

    mm.add('(min-width: 900px)', () => {
      if (qmarkRef.current) {
        gsap.fromTo(
          qmarkRef.current,
          { y: 76, scale: 0.94, autoAlpha: 0 },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              end: 'top 22%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (openingCopy) {
        gsap.fromTo(
          openingCopy,
          { y: 48, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 95%',
              end: 'top 28%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    mm.add('(max-width: 899px)', () => {
      if (qmarkRef.current) {
        gsap.fromTo(
          qmarkRef.current,
          { y: 42, scale: 0.96, autoAlpha: 0 },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: qmarkRef.current,
              start: 'top 92%',
              end: 'top 48%',
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (openingCopy) {
        gsap.fromTo(
          openingCopy,
          { y: 32, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: openingCopy,
              start: 'top 92%',
              end: 'top 52%',
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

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

      if (visualPicture) {
        gsap.to(visualPicture, {
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'bottom 35%',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      }

      // Subtle purposeful placement settle for the final orange focal block
      const finalPiece = section.querySelector('[data-wcu-final-piece]');
      if (finalPiece) {
        gsap.from(finalPiece, {
          y: -12,
          autoAlpha: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            once: true,
          },
        });
      }
    }, section);

    // 3. Progressive card-by-card reveal (snappier, zero artificial delay on mobile stack)
    mm.add('(min-width: 680px)', () => {
      const cards = section.querySelectorAll('[data-wcu-card]');
      cards.forEach((card, idx) => {
        gsap.from(card, {
          y: 34,
          scale: 0.97,
          autoAlpha: 0,
          duration: 0.7,
          delay: idx * 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });

    mm.add('(max-width: 679px)', () => {
      const cards = section.querySelectorAll('[data-wcu-card]');
      cards.forEach((card) => {
        gsap.from(card, {
          y: 24,
          scale: 0.97,
          autoAlpha: 0,
          duration: 0.55,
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
        {/* 1. Opening Composition: Building Illustration on Left + "Why Scalarow?" on Right */}
        <header className="why-u__opening">
          <div className="why-u__qmark-col" aria-hidden="true">
            <div ref={qmarkRef} className="why-u__visual-stage">
              <div className="why-u__visual-picture">
                <WhyScalarowVisual />
              </div>
            </div>
          </div>

          <div className="why-u__copy-col" data-wcu-opening-copy>
            <h2 id={headingId} className="why-u__title">
              Why Scalarow?
            </h2>

            <p className="why-u__intro">{intro}</p>

            <p className="why-u__meta-line">
              Fixed pricing · Clear timelines · Support after launch
            </p>
          </div>
        </header>

        {/* 2. Asymmetric Orange-and-White Bento Differentiators */}
        <div className="why-u__bento">
          <div className="why-u__bento-left">
            {leftPrinciples.map((item) => (
              <article
                key={item.id}
                data-wcu-card
                className={`why-u__card why-u__card--${item.slot} why-u__card--${item.accent}`}
              >
                <div className="why-u__card-top">
                  <span className="tabular-num why-u__card-num">{item.num}</span>
                  <span className="why-u__card-tag">{item.tag}</span>
                </div>
                <h3 className="why-u__card-title">{item.title}</h3>
                <p className="why-u__card-desc">{item.description}</p>
              </article>
            ))}
          </div>

          {tallPrinciple && (
            <article
              data-wcu-card
              className={`why-u__card why-u__card--tall why-u__card--${tallPrinciple.accent}`}
            >
              <div className="why-u__card-top">
                <span className="tabular-num why-u__card-num">
                  {tallPrinciple.num}
                </span>
                <span className="why-u__card-tag">{tallPrinciple.tag}</span>
              </div>

              <div className="why-u__card-tall-body">
                <h3 className="why-u__card-title why-u__card-title--tall">
                  {tallPrinciple.title}
                </h3>
                <p className="why-u__card-desc">{tallPrinciple.description}</p>
              </div>

              <div className="why-u__card-tall-accent" aria-hidden="true">
                <span className="why-u__tall-line" />
                <span className="why-u__tall-pill">Continuous Partnership</span>
              </div>
            </article>
          )}
        </div>
      </div>

      {/* Smooth bottom bridge when not followed by WhyToBuildTransition */}
      {!seamlessBottom && (
        <div className="why-u__bridge-bottom" aria-hidden="true" />
      )}
    </section>
  );
}
