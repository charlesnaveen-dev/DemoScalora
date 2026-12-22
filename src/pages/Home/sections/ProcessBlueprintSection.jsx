import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
} from '../../../utils/motion';
import { processBlueprintContent } from '../homeSectionsData';
import './ProcessBlueprintSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProcessBlueprintSection({ id = 'how-we-work' }) {
  const headingId = useId();
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const headerItems = gsap.utils.toArray('[data-hw-header-item]', section);
    const headerRule = section.querySelector('[data-hw-header-rule]');
    const stageItems = gsap.utils.toArray('[data-hw-stage]', section);
    const dividers = gsap.utils.toArray('[data-hw-divider]', section);

    if (prefersReducedMotion()) {
      gsap.set([...headerItems, ...stageItems, ...dividers, headerRule].filter(Boolean), {
        clearProps: 'all',
        opacity: 1,
      });
      return undefined;
    }

    const mm = gsap.matchMedia(section);

    const buildReveal = (isMobile) => {
      const yOffset = isMobile ? 14 : 20;
      const stageStagger = isMobile ? 0.06 : 0.09;
      const dividerAxis = isMobile ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isMobile ? 'top 88%' : 'top 82%',
          toggleActions: 'play none none reverse',
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      if (headerItems.length > 0) {
        tl.fromTo(
          headerItems,
          { opacity: 0, y: isMobile ? 12 : 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.07,
            ease: 'power3.out',
          },
          0
        );
      }

      if (headerRule) {
        tl.fromTo(
          headerRule,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.68,
            ease: 'power2.out',
          },
          0.12
        );
      }

      if (stageItems.length > 0) {
        tl.fromTo(
          stageItems,
          { opacity: 0, y: yOffset },
          {
            opacity: 1,
            y: 0,
            duration: isMobile ? 0.52 : 0.62,
            stagger: stageStagger,
            ease: 'power3.out',
          },
          0.18
        );
      }

      if (dividers.length > 0) {
        tl.fromTo(
          dividers,
          { ...dividerAxis, opacity: 0 },
          {
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            duration: isMobile ? 0.48 : 0.58,
            stagger: stageStagger,
            ease: 'power2.out',
          },
          0.2
        );
      }
    };

    mm.add('(min-width: 640px)', () => {
      buildReveal(false);
    });

    mm.add('(max-width: 639px)', () => {
      buildReveal(true);
    });

    scheduleScrollTriggerRefresh();

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="hw-section"
      aria-labelledby={headingId}
    >
      <div className="container hw-inner">
        <header className="hw-header">
          <div className="hw-header__main">
            <h2
              id={headingId}
              className="hw-header__heading"
              data-hw-header-item
            >
              {`${processBlueprintContent.headingLead} ${processBlueprintContent.headingHighlight}`}
            </h2>
          </div>

          <p className="hw-header__subtext" data-hw-header-item>
            {processBlueprintContent.subtext}
          </p>
        </header>

        <div className="hw-rule" data-hw-header-rule aria-hidden="true" />

        <ol className="hw-stages">
          {processBlueprintContent.steps.map((step, idx) => (
            <li key={step.id} className="hw-stage">
              {idx > 0 && (
                <span
                  className={`hw-stage__divider${
                    idx === 2 ? ' hw-stage__divider--tablet-row' : ''
                  }`}
                  data-hw-divider
                  aria-hidden="true"
                />
              )}

              <article className="hw-stage__body" data-hw-stage>
                <span className="tabular-num hw-stage__num">{step.num}</span>
                <h3 className="hw-stage__title">{step.title}</h3>
                <p className="hw-stage__desc">{step.description}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
