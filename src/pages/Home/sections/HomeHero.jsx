import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeContent } from '../../../data/siteData';
import { hasHomeRevealPlayed } from '../../../components/HomeReveal/HomeReveal';
import './HomeHero.css';

const HERO_SERVICES = homeContent.hero.servicesStrip.items.map((item, idx) => ({
  ...item,
  number: String(idx + 1).padStart(2, '0'),
}));

export default function HomeHero({ deferEntrance = false }) {
  // Lock initial mount state so HomeReveal calling onComplete (flipping
  // deferEntrance true -> false) never triggers a second CSS fade-up replay,
  // and returning to "/" after the initial reveal has played keeps the hero settled.
  const [shouldAnimateCss] = useState(
    () => !deferEntrance && !hasHomeRevealPlayed()
  );

  return (
    <section
      className={`home-hero${shouldAnimateCss ? ' home-hero--animate' : ''}`}
      aria-labelledby="home-hero-heading"
    >
      <div className="home-hero__grid" aria-hidden="true" />

      <div className="home-hero__body">
        <div className="home-hero__content">
          <h1 id="home-hero-heading" className="home-hero__title">
            <span
              className="home-hero__seg home-hero__seg--1"
              data-ch-line
              style={{ '--enter-idx': 0 }}
            >
              WE BUILD DIGITAL{' '}
            </span>
            <span
              className="home-hero__seg home-hero__seg--2"
              data-ch-line
              style={{ '--enter-idx': 0 }}
            >
              SOLUTIONS{' '}
            </span>
            <br className="home-hero__desk-br" />
            <span
              className="home-hero__seg home-hero__seg--3"
              data-ch-line
              style={{ '--enter-idx': 1 }}
            >
              THAT{' '}
            </span>
            <span
              className="home-hero__seg home-hero__seg--4"
              data-ch-line
              style={{ '--enter-idx': 1 }}
            >
              MOVE BUSINESS{' '}
            </span>
            <span
              className="home-hero__seg home-hero__seg--5"
              data-ch-line
              style={{ '--enter-idx': 1 }}
            >
              <span className="home-hero__accent">FORWARD.</span>
            </span>
          </h1>

          <p className="home-hero__sub" data-ch-sub style={{ '--enter-idx': 2 }}>
            Websites, software and automation built around the way your business works.
          </p>

          <div className="home-hero__actions" data-ch-actions style={{ '--enter-idx': 3 }}>
            <Link to="/contact" className="home-hero__cta">
              <span>Start a project</span>
              <ArrowRight
                size={18}
                strokeWidth={2.2}
                aria-hidden="true"
                className="home-hero__cta-arrow"
              />
            </Link>
          </div>
        </div>
      </div>

      <nav
        className="home-hero__services"
        aria-label="Services"
        data-ch-strip
        style={{ '--enter-idx': 4 }}
      >
        <ul className="home-hero__services-grid" role="list">
          {HERO_SERVICES.map((service) => (
            <li key={service.href} className="home-hero__service-item">
              <Link to={service.href} className="home-hero__service-link">
                <span className="home-hero__service-num tabular-num">
                  {service.number}
                </span>
                <span className="home-hero__service-label">{service.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
