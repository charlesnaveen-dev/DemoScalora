import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import BrowserMockup from './BrowserMockup';
import DeviceMockup from './DeviceMockup';
import './ProjectNavigation.css';

/**
 * Section 10: Next Project transition band at the end of a Case Study.
 * Gracefully adapts when only one project is published.
 */
export default function ProjectNavigation({ nextProject }) {
  return (
    <section
      className="cs-next-nav"
      aria-label={nextProject ? 'Next case study' : 'Work navigation'}
    >
      <div className="container">
        {nextProject ? (
          <div className="cs-next-nav__grid" data-reveal="true">
            <div className="cs-next-nav__copy">
              <span className="eyebrow">NEXT CASE STUDY</span>

              <div className="cs-next-nav__meta">
                {nextProject.number && (
                  <>
                    <span className="tabular-num cs-next-nav__num">
                      {nextProject.number}
                    </span>
                    <span aria-hidden="true" className="cs-next-nav__slash">
                      /
                    </span>
                  </>
                )}
                <span className="cs-next-nav__industry">
                  {nextProject.industry}
                </span>
              </div>

              <h2 className="display-h2 cs-next-nav__title">
                <Link
                  to={`/work/${nextProject.slug}`}
                  className="cs-next-nav__title-link"
                >
                  {nextProject.title}
                </Link>
              </h2>

              {nextProject.classification && (
                <span className="cs-next-nav__classification">
                  {nextProject.classification}
                </span>
              )}

              <p className="cs-next-nav__desc">{nextProject.shortDescription}</p>

              <div className="cs-next-nav__actions">
                <Link
                  to={`/work/${nextProject.slug}`}
                  className="cs-next-nav__cta"
                >
                  <span>View Case Study</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>

                <Link to="/work" className="cs-next-nav__all">
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>All Work</span>
                </Link>
              </div>
            </div>

            {(nextProject.thumbnail || nextProject.heroVisual?.primary) && (
              <div className="cs-next-nav__preview">
                {nextProject.type === 'mobile-app' ? (
                  <DeviceMockup
                    media={nextProject.thumbnail || nextProject.heroVisual?.primary}
                    size="sm"
                    angle="tilt-right"
                  />
                ) : (
                  <BrowserMockup
                    media={nextProject.thumbnail || nextProject.heroVisual?.primary}
                    variant="inset"
                    chrome="light"
                  />
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="cs-next-nav__solo" data-reveal="true">
            <div>
              <span className="eyebrow">CONTINUE EXPLORING</span>
              <h2 className="display-h3 cs-next-nav__solo-title">
                Explore SCALAROW&apos;s capabilities and studio practice
              </h2>
            </div>

            <div className="cs-next-nav__solo-links">
              <Link to="/work" className="btn btn--outline">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Work</span>
              </Link>
              <Link to="/services" className="btn btn--dark">
                <span>Explore Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
