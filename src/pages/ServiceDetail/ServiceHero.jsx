import { useId } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './ServiceHero.css';

const ASTERISK_ANGLES = [0, 51.43, 102.86, 154.29, 205.71, 257.14, 308.57];

function AsteriskShape({ className }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="24" />
      {ASTERISK_ANGLES.map((angle) => (
        <rect
          key={angle}
          x="106"
          y="18"
          width="28"
          height="108"
          rx="10"
          transform={`rotate(${angle} 120 120)`}
        />
      ))}
    </svg>
  );
}

/**
 * Shared Section 01 Hero for all six individual SCALAROW service pages.
 * Full-screen (100svh minus fixed header), centred, typography-led composition
 * over a static fine grid and outer-edge geometric shapes with a subtle vertical
 * entrance animation:
 * 1. Breadcrumb navigation (Services / <Service>)
 * 2. Main service headline
 * 3. Supporting description
 * 4. Primary CTA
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
                strokeOpacity="0.045"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${gridPatternId})`} />
        </svg>

        <div className="sd-hero__shape-pos sd-hero__shape-pos--orange-tr">
          <AsteriskShape className="sd-hero__shape sd-hero__shape--orange-tr" />
        </div>
        <div className="sd-hero__shape-pos sd-hero__shape-pos--orange-ml">
          <AsteriskShape className="sd-hero__shape sd-hero__shape--orange-ml" />
        </div>
        <div className="sd-hero__shape-pos sd-hero__shape-pos--teal-br">
          <AsteriskShape className="sd-hero__shape sd-hero__shape--teal-br" />
        </div>
      </div>

      <div className="container sd-hero__container">
        <div className="sd-hero__content">
          <nav className="sd-hero__breadcrumb" aria-label="Breadcrumb">
            <ol className="sd-hero__crumbs">
              <li>
                <Link to="/services" className="sd-hero__crumb-link">
                  Services
                </Link>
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
              <span>Start a Project</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
