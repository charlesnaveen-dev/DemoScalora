import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import SeoHead from '../../components/SeoHead/SeoHead';
import ProjectShowcase from '../../components/work/ProjectShowcase';
import { WorkClosingCta } from '../../components/work/CaseStudySections';
import {
  WorkHeroLeftVisual,
  WorkHeroRightVisual,
} from '../../components/work/WorkHeroStage';
import { useWorkParallax } from '../../components/work/useWorkMotion';
import { projects, workPageContent } from '../../data/projects';
import { prefersReducedMotion, scrollToTarget, useGsapReveal } from '../../utils/motion';
import './WorkPage.css';

export default function WorkPage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const showcaseRef = useRef(null);

  useGsapReveal(pageRef);
  useWorkParallax(pageRef, `work-${projects.length}`);

  // Refined hero entrance timeline (preserves immediate readability)
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-work-hero-meta]', {
        y: 10,
        duration: 0.5,
        clearProps: 'transform',
      })
        .from(
          '[data-work-hero-line]',
          {
            y: 22,
            duration: 0.72,
            stagger: 0.08,
            clearProps: 'transform',
          },
          '-=0.34'
        )
        .from(
          '[data-work-hero-desc]',
          {
            y: 14,
            duration: 0.58,
            clearProps: 'transform',
          },
          '-=0.42'
        )
        .from(
          '[data-work-hero-actions]',
          {
            y: 12,
            duration: 0.5,
            clearProps: 'transform',
          },
          '-=0.38'
        );

      const props = heroEl.querySelectorAll('[data-work-hero-prop]');
      if (props.length > 0) {
        gsap.from(props, {
          y: 22,
          scale: 0.96,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }

      const ribbons = heroEl.querySelectorAll('[data-work-hero-ribbon]');
      ribbons.forEach((path, idx) => {
        const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 900;
        gsap.fromTo(
          path,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.25,
            delay: 0.08 + idx * 0.06,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          }
        );
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  // Smooth damped pointer parallax for desktop depth layers
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof window === 'undefined' || prefersReducedMotion()) {
      return undefined;
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const desktopMq = window.matchMedia('(min-width: 960px)');
    if (!finePointer || !desktopMq.matches) return undefined;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    const step = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;

      heroEl.style.setProperty('--wh-px', currentX.toFixed(4));
      heroEl.style.setProperty('--wh-py', currentY.toFixed(4));

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch' || !desktopMq.matches) return;
      const rect = heroEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      schedule();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    heroEl.addEventListener('pointermove', handlePointerMove);
    heroEl.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleExploreClick = (event) => {
    event.preventDefault();
    const target = showcaseRef.current;
    if (!target) return;
    const header = document.querySelector('.site-header');
    const headerH = header ? Math.round(header.getBoundingClientRect().height) : 76;
    scrollToTarget(target, { offset: -headerH });
  };

  const { seo, hero, closing } = workPageContent;

  return (
    <div ref={pageRef} className="work-page">
      <SeoHead
        route="/work"
        title={seo.title}
        description={seo.description}
      />

      <section
        ref={heroRef}
        className="work-hero"
        aria-labelledby="work-hero-title"
      >
        <div className="work-hero__backdrop" aria-hidden="true" />
        <div className="work-hero__calm-veil" aria-hidden="true" />

        <div className="work-hero__stage">
          <div className="work-hero__center">
            <span className="work-hero__eyebrow" data-work-hero-meta>
              <span className="work-hero__eyebrow-dot" aria-hidden="true" />
              <span>{hero.eyebrow}</span>
            </span>

            <h1 id="work-hero-title" className="work-hero__title">
              {hero.headlineLines.map((line, idx) => {
                const isLast = idx === hero.headlineLines.length - 1;
                return (
                  <span key={line} className="work-hero__line-mask">
                    <span className="work-hero__line" data-work-hero-line>
                      {line}
                      {isLast ? (
                        <span className="work-hero__period" aria-hidden="true">
                          .
                        </span>
                      ) : (
                        ' '
                      )}
                    </span>
                  </span>
                );
              })}
            </h1>

            <p className="work-hero__lead" data-work-hero-desc>
              {hero.description}
            </p>

            {(hero.primaryCta || hero.secondaryCta) && (
              <div className="work-hero__actions" data-work-hero-actions>
                {hero.primaryCta && (
                  <a
                    href={hero.primaryCta.href}
                    onClick={handleExploreClick}
                    className="btn btn--dark work-hero__cta-primary"
                  >
                    <span>{hero.primaryCta.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}

                {hero.secondaryCta && (
                  <Link
                    to={hero.secondaryCta.href}
                    className="btn btn--outline work-hero__cta-secondary"
                  >
                    <span>{hero.secondaryCta.label}</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="work-hero__props">
            <div className="work-hero__left-wrap">
              <WorkHeroLeftVisual />
            </div>
            <div className="work-hero__right-wrap">
              <WorkHeroRightVisual />
            </div>
          </div>
        </div>
      </section>

      <div id="work-showcase" ref={showcaseRef}>
        <ProjectShowcase projects={projects} />
      </div>

      <WorkClosingCta content={closing} />
    </div>
  );
}
