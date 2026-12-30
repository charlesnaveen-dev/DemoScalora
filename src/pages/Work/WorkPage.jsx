import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SeoHead from '../../components/SeoHead/SeoHead';
import ProjectShowcase from '../../components/work/ProjectShowcase';
import { WorkClosingCta } from '../../components/work/CaseStudySections';
import { projects, workPageContent } from '../../data/projects';
import { prefersReducedMotion, useGsapReveal } from '../../utils/motion';
import './WorkPage.css';

export default function WorkPage() {
  const pageRef = useRef(null);
  const headerRef = useRef(null);

  useGsapReveal(pageRef);

  // Subtle, immediate-readability entrance for the compact page header
  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-work-header-item]', {
        y: 12,
        opacity: 0,
        duration: 0.52,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, headerEl);

    return () => ctx.revert();
  }, []);

  const { seo, hero, closing } = workPageContent;

  return (
    <div ref={pageRef} className="work-page">
      <SeoHead
        route="/work"
        title={seo.title}
        description={seo.description}
      />

      {/* 01. Compact Introductory Header */}
      <section
        ref={headerRef}
        className="work-header"
        aria-labelledby="work-header-title"
      >
        <div className="container work-header__inner">
          {hero.eyebrow && (
            <span className="work-header__eyebrow" data-work-header-item>
              <span className="work-header__eyebrow-dot" aria-hidden="true" />
              <span>{hero.eyebrow}</span>
            </span>
          )}

          <h1
            id="work-header-title"
            className="work-header__title"
            data-work-header-item
          >
            {hero.title}
          </h1>

          {hero.description && (
            <p className="work-header__desc" data-work-header-item>
              {hero.description}
            </p>
          )}
        </div>
      </section>

      {/* 02. Featured Project (Hutomate) & 03. More Projects (Bexley, D-Wings) */}
      <ProjectShowcase projects={projects} />

      {/* 04. Closing CTA */}
      <WorkClosingCta content={closing} />
    </div>
  );
}
