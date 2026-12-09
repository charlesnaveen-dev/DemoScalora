import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import BrowserMockup, { BrowserComposition } from './BrowserMockup';
import { DeviceStage } from './DeviceMockup';
import { prefersReducedMotion } from '../../utils/motion';
import './CaseStudyHero.css';

const PROJECT_TYPE_LABELS = {
  website: 'Website Experience',
  'web-app': 'Web Application',
  'mobile-app': 'Mobile Application',
  platform: 'Digital Platform',
  automation: 'Automation System',
};

function HeroVisualComposition({ project }) {
  const heroVisual = project.heroVisual;
  const fallbackMedia = project.thumbnail;
  const primary = heroVisual?.primary || fallbackMedia;
  if (!primary) return null;

  const mode =
    heroVisual?.mode ||
    (project.type === 'mobile-app' ? 'mobile-dual' : 'browser-single');

  if (mode === 'mobile-dual') {
    return (
      <DeviceStage
        mode="dual-hero"
        screens={[primary, heroVisual?.secondary].filter(Boolean)}
        priority
      />
    );
  }

  if (mode === 'mobile-single') {
    return <DeviceStage mode="pedestal" screens={[primary]} priority />;
  }

  if (mode === 'browser-layered') {
    return (
      <BrowserComposition
        mode="layered"
        primary={primary}
        secondary={heroVisual?.secondary}
        aspectRatio={project.aspectRatio}
        priority
      />
    );
  }

  if (mode === 'browser-with-mobile') {
    return (
      <BrowserComposition
        mode="hybrid"
        primary={primary}
        mobile={heroVisual?.mobile || heroVisual?.secondary}
        aspectRatio={project.aspectRatio}
        priority
      />
    );
  }

  return (
    <BrowserMockup
      media={primary}
      variant="hero"
      aspectRatio={project.aspectRatio}
      priority
    />
  );
}

/**
 * Section 1: Case Study Editorial Hero with art-directed product stage.
 */
export default function CaseStudyHero({ project }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-cs-hero-eyebrow]', {
        y: 10,
        duration: 0.45,
        clearProps: 'transform',
      })
        .from(
          '[data-cs-hero-title]',
          {
            y: 18,
            duration: 0.65,
            clearProps: 'transform',
          },
          '-=0.25'
        )
        .from(
          '[data-cs-hero-desc]',
          {
            y: 12,
            duration: 0.55,
            clearProps: 'transform',
          },
          '-=0.35'
        )
        .from(
          '[data-cs-hero-visual]',
          {
            y: 20,
            duration: 0.72,
            clearProps: 'transform',
          },
          '-=0.45'
        );
    }, el);

    return () => ctx.revert();
  }, [project.slug]);

  const typeLabel = PROJECT_TYPE_LABELS[project.type] || 'Case Study';

  return (
    <section
      ref={heroRef}
      className="cs-hero"
      aria-labelledby="case-study-hero-title"
    >
      <div className="cs-hero__grid-bg" aria-hidden="true" />

      <div className="container cs-hero__container">
        <nav className="cs-hero__breadcrumb" aria-label="Case study breadcrumb">
          <Link to="/work" className="cs-hero__back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Work</span>
          </Link>
        </nav>

        <div className="cs-hero__layout">
          <div className="cs-hero__copy">
            <div className="cs-hero__eyebrow-row" data-cs-hero-eyebrow>
              <span className="cs-hero__mark" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="cs-hero__industry">{project.industry}</span>
              <span className="cs-hero__sep" aria-hidden="true">
                /
              </span>
              <span className="cs-hero__type">{typeLabel}</span>
            </div>

            {project.classification && (
              <span className="cs-hero__classification" data-cs-hero-eyebrow>
                {project.classification}
              </span>
            )}

            <h1
              id="case-study-hero-title"
              className="cs-hero__title"
              data-cs-hero-title
            >
              {project.tagline || project.title}
              <span className="cs-hero__period" aria-hidden="true">
                .
              </span>
            </h1>

            <p className="cs-hero__desc" data-cs-hero-desc>
              {project.shortDescription}
            </p>

            <div className="cs-hero__meta-strip" data-cs-hero-desc>
              {project.services?.length > 0 && (
                <div className="cs-hero__services-block">
                  <span className="cs-hero__meta-label">Services</span>
                  <ul className="cs-hero__services" aria-label="Delivered services">
                    {project.services.map((service) => (
                      <li key={service} className="cs-hero__service-pill">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-hero__live-cta"
                  aria-label={`Visit live website for ${project.title} (opens in a new tab)`}
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="cs-hero__visual" data-cs-hero-visual>
            <HeroVisualComposition project={project} />
          </div>
        </div>
      </div>
    </section>
  );
}
