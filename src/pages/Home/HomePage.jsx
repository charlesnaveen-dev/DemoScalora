import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SeoHead from '../../components/SeoHead/SeoHead';
import HomeHero from './sections/HomeHero';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
  useGsapReveal,
} from '../../utils/motion';
import WhatWeDoSection from './sections/WhatWeDoSection';
import WhyChooseUsSection from './sections/WhyChooseUsSection';
import WhyToBuildTransition from './sections/WhyToBuildTransition';
import SelectedWorkSection from './sections/SelectedWorkSection';
import ProcessBlueprintSection from './sections/ProcessBlueprintSection';
import HomeClosingSection from './sections/HomeClosingSection';
import './HomePage.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage({ deferHeroEntrance = false }) {
  const pageRef = useRef(null);
  const transitionRef = useRef(null);

  useGsapReveal(pageRef);

  useEffect(() => {
    const transitionEl = transitionRef.current;
    if (!transitionEl || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia(transitionEl);

    const registerTransition = (mode) => {
      // mode: 'desktop' | 'mobile-sticky' | 'fallback'
      const isDesktop = mode === 'desktop';
      const isMobileSticky = mode === 'mobile-sticky';
      const heroEl = transitionEl.querySelector('.home-hero');
      const workEl = transitionEl.querySelector('#selected-work');
      const heroContent = transitionEl.querySelector('.home-hero__content');
      const heroGrid = transitionEl.querySelector('.home-hero__grid');
      const heroStrip = transitionEl.querySelector('.home-hero__services');

      if (!heroEl || !workEl) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: workEl,
          start: 'top bottom',
          end: 'top top',
          scrub: isMobileSticky ? 0.18 : 0.35,
          invalidateOnRefresh: true,
        },
      });

      if (heroGrid) {
        tl.to(
          heroGrid,
          {
            y: isDesktop ? -28 : isMobileSticky ? -22 : -12,
            duration: 1,
            ease: 'none',
          },
          0
        );
      }

      if (heroContent) {
        tl.to(
          heroContent,
          {
            ...(isMobileSticky
              ? { yPercent: -18 }
              : { y: isDesktop ? -108 : -44 }),
            opacity: isDesktop ? 0.14 : isMobileSticky ? 0.16 : 0.34,
            duration: 0.9,
            ease: 'none',
          },
          0
        );
      }

      if (heroStrip) {
        tl.to(
          heroStrip,
          {
            y: isDesktop ? -20 : isMobileSticky ? -14 : -8,
            opacity: isDesktop || isMobileSticky ? 0.08 : 0.28,
            duration: 0.78,
            ease: 'none',
          },
          0
        );
      }
    };

    const heroFillsViewport = () => {
      const heroEl = transitionEl.querySelector('.home-hero');
      if (!heroEl) return false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (vh < 520) return false;
      // Allow sticky full-viewport hero on all screens where hero fits within viewport
      return heroEl.offsetHeight <= vh + 24 && heroEl.offsetHeight >= vh - 2;
    };

    mm.add('(min-width: 960px)', () => {
      let alive = true;
      let currentSticky = false;
      let innerCtx = null;
      let rafId = null;

      const mount = (useSticky) => {
        currentSticky = useSticky;
        transitionEl.classList.toggle('is-hero-sticky', useSticky);
        transitionEl.classList.remove('is-mobile-sticky');
        innerCtx?.revert();
        innerCtx = gsap.context(() => {
          registerTransition(useSticky ? 'desktop' : 'fallback');
        }, transitionEl);
      };

      const evaluate = () => {
        if (!alive) return;
        const nextSticky = heroFillsViewport();
        if (nextSticky !== currentSticky) {
          mount(nextSticky);
          scheduleScrollTriggerRefresh();
        }
      };

      mount(heroFillsViewport());

      const onResize = () => {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          evaluate();
        });
      };

      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('orientationchange', onResize, { passive: true });
      document.fonts?.ready?.then(() => {
        if (alive) evaluate();
      });

      return () => {
        alive = false;
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('orientationchange', onResize);
        transitionEl.classList.remove('is-hero-sticky');
        innerCtx?.revert();
      };
    });

    mm.add('(max-width: 959px)', () => {
      let alive = true;
      let currentSticky = false;
      let innerCtx = null;
      let rafId = null;

      const mount = (useSticky) => {
        currentSticky = useSticky;
        transitionEl.classList.toggle('is-mobile-sticky', useSticky);
        transitionEl.classList.toggle('is-hero-sticky', useSticky);
        innerCtx?.revert();
        innerCtx = gsap.context(() => {
          registerTransition(useSticky ? 'mobile-sticky' : 'fallback');
        }, transitionEl);
      };

      const evaluate = () => {
        if (!alive) return;
        const nextSticky = heroFillsViewport();
        if (nextSticky !== currentSticky) {
          mount(nextSticky);
          scheduleScrollTriggerRefresh();
        }
      };

      mount(heroFillsViewport());

      const onResize = () => {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          evaluate();
        });
      };

      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('orientationchange', onResize, { passive: true });
      document.fonts?.ready?.then(() => {
        if (alive) evaluate();
      });

      return () => {
        alive = false;
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('orientationchange', onResize);
        transitionEl.classList.remove('is-mobile-sticky', 'is-hero-sticky');
        innerCtx?.revert();
      };
    });

    scheduleScrollTriggerRefresh();

    return () => {
      transitionEl.classList.remove('is-mobile-sticky', 'is-hero-sticky');
      mm.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="home-page">
      <SeoHead route="/" />

      <div ref={transitionRef} className="home-hero-transition">
        <HomeHero deferEntrance={deferHeroEntrance} />
        {/* Section 2: Our Work */}
        <SelectedWorkSection id="selected-work" />
      </div>

      {/* Section 3: Why Scalarow + Transition into Section 4: What We Build */}
      <WhyChooseUsSection id="why-scalarow" seamlessBottom />

      <div className="home-why-to-build">
        <WhyToBuildTransition />
        <WhatWeDoSection id="what-we-do" editorialReveal />
      </div>

      {/* Section 5: Our Approach & Process Blueprint (How We Work) */}
      <ProcessBlueprintSection id="how-we-work" />

      {/* Section 6: Contact & Final Conversation Bridge */}
      <HomeClosingSection id="start-a-project" />
    </div>
  );
}
