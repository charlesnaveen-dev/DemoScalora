import { Link } from 'react-router-dom';
import SeoHead from '../../components/SeoHead/SeoHead';
import CentredHero from '../../components/CentredHeroExploration/CentredHero';
import MonolithWhySection from '../../components/WhyMonolithExploration/MonolithWhySection';
import WhatWeDoSection from '../Home/sections/WhatWeDoSection';
import '../Home/HomePage.css';
import './HeroExplorationPage.css';

/**
 * Isolated review preview for Direction 01 — The Parametric Monolith
 * rendered directly between CentredHero and WhatWeDoSection without altering
 * the live production homepage route (/).
 */
export default function WhyMonolithExplorationPage() {
  return (
    <div className="hero-exploration-page home-page">
      <SeoHead
        route="/exploration/why-scalarow"
        title="Why Scalarow — Direction 01: The Parametric Monolith | SCALAROW"
        description="Interactive art-directed preview of The Parametric Monolith section for Scalarow prior to homepage rollout."
      />

      <nav className="exp-subnav" aria-label="Exploration review header">
        <div className="container exp-subnav__inner">
          <div className="exp-subnav__links">
            <span className="eyebrow" style={{ margin: 0 }}>
              REVIEW PREVIEW · DIRECTION 01 — THE PARAMETRIC MONOLITH
            </span>
          </div>
          <Link to="/" className="exp-subnav__home">
            Back to Current Homepage
          </Link>
        </div>
      </nav>

      {/* Protected Hero above for real tonal transition context */}
      <CentredHero bgVariant="horizon" />

      {/* Refined Direction 01 Study */}
      <MonolithWhySection id="why-scalarow-monolith" />

      {/* Protected What We Do below for transition check */}
      <WhatWeDoSection id="what-we-do-preview" />
    </div>
  );
}
