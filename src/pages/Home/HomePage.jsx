import { useRef } from 'react';
import SeoHead from '../../components/SeoHead/SeoHead';
import CentredHero from '../../components/CentredHeroExploration/CentredHero';
import { useGsapReveal } from '../../utils/motion';
import ThreePillarsFlipSection from './sections/ThreePillarsFlipSection';
import SelectedWorkSection from './sections/SelectedWorkSection';
import ProcessBlueprintSection from './sections/ProcessBlueprintSection';
import WhyScalarowSection from './sections/WhyScalarowSection';
import HomeClosingSection from './sections/HomeClosingSection';
import './HomePage.css';

export default function HomePage() {
  const pageRef = useRef(null);

  useGsapReveal(pageRef);

  return (
    <div ref={pageRef} className="home-page">
      <SeoHead route="/" />

      {/* Section 1: Protected Hero Section */}
      <CentredHero bgVariant="horizon" />

      {/* Section 2: Interactive Three-Pillar 3D Flip Experience (WHAT WE DO) */}
      <ThreePillarsFlipSection id="what-we-do" />

      {/* Section 3: Selected Work Showcase */}
      <SelectedWorkSection id="selected-work" />

      {/* Section 4: Our Approach & Process Blueprint (How We Work) */}
      <ProcessBlueprintSection id="how-we-work" />

      {/* Section 5: Why Scalarow Editorial Ledger */}
      <WhyScalarowSection id="why-scalarow" />

      {/* Section 6: Contact & Final Conversation Bridge */}
      <HomeClosingSection id="start-a-project" />
    </div>
  );
}
