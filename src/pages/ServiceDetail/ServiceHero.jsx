import { useId } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ServiceHeroCards from './ServiceHeroCards';
import './ServiceHero.css';

/**
 * Shared Section 01 Hero for all six individual SCALAROW service pages.
 * Full-screen (100svh minus fixed header), centred typography-led composition
 * over a fine square grid and four floating abstract interface cards:
 * 1. Breadcrumb navigation (Services / <Service>)
 * 2. Main service headline
 * 3. Supporting description
 * 4. Primary CTA ("Start a project")
 */
export default function ServiceHero({ service, detailContent }) {
  const { hero } = detailContent;
  const headingId = `sd-hero-heading-${service.slug}`;
  const gridPatternId = useId();

  return (
    <section className="sd-hero" aria-labelledby={headingId}>
      <div className="sd-hero__backdrop" aria-hidden="true">
        <svg className="sd-hero__grid-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={gridPatternId}
              width="44"
              height="44"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 44 0 L 0 0 0 44"
                fill="none"
                stroke="#15171A"
                strokeOpacity="0.072"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${gridPatternId})`} />
        </svg>

        <div className="sd-hero__shapes">
          <ServiceHeroCards serviceSlug={service.slug} variant="desktop" />
        </div>
      </div>

      <div className="container sd-hero__container">
        <div className="sd-hero__content">
          <nav className="sd-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="sd-hero__crumbs">
              <li>
                <span className="sd-hero__crumb-static">Services</span>
              </li>
              <li>
                <Link
                  to={`/services/${service.slug}`}
                  className="sd-hero__crumb-current"
                  aria-current="page"
                >
                  {service.title}
                </Link>
              </li>
            </ol>
          </nav>

          <h1 id={headingId} className="sd-hero__title">
            {hero.headline}
          </h1>

          <p className="sd-hero__desc">{hero.description}</p>

          <div className="sd-hero__actions">
            <Link to="/contact" className="btn btn--primary sd-hero__cta">
              <span>Start a project</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <ServiceHeroCards serviceSlug={service.slug} variant="mobile" />
        </div>
      </div>
    </section>
  );
}
