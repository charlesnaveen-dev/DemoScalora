import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SeoHead from '../../components/SeoHead/SeoHead';
import CentredHero from '../../components/CentredHeroExploration/CentredHero';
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
      const workEl = transitionEl.querySelector('#selected-work');
      const heroStack = transitionEl.querySelector('.centred-hero__stack');
      const heroVisualSvg = transitionEl.querySelector('.hero-editorial-svg');
      const heroGrain = transitionEl.querySelector('.centred-hero__grain');
      const heroStrip = transitionEl.querySelector('.centred-hero__bottom');

      if (!workEl) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: workEl,
          start: 'top bottom',
          end: 'top top',
          scrub: isMobileSticky ? 0.18 : 0.35,
          invalidateOnRefresh: true,
        },
      });

      if (heroGrain) {
        tl.to(
          heroGrain,
          {
            y: isDesktop ? -28 : isMobileSticky ? -22 : -12,
            duration: 0.85,
            ease: 'none',
          },
          0
        );
      }

      if (heroVisualSvg) {
        tl.to(
          heroVisualSvg,
          {
            ...(isMobileSticky
              ? { yPercent: -16 }
              : { y: isDesktop ? -78 : -32 }),
            scale: isDesktop ? 0.955 : isMobileSticky ? 0.96 : 0.975,
            opacity: isDesktop ? 0.2 : isMobileSticky ? 0.22 : 0.42,
            duration: 0.82,
            ease: 'none',
          },
          0
        );
      }

      if (heroStack) {
        tl.to(
          heroStack,
          {
            ...(isMobileSticky
              ? { yPercent: -22 }
              : { y: isDesktop ? -134 : -48 }),
            opacity: isDesktop ? 0.14 : isMobileSticky ? 0.16 : 0.32,
            duration: 0.78,
            ease: 'none',
          },
          0
        );
      }

      if (heroStrip) {
        tl.to(
          heroStrip,
          {
            y: isDesktop ? -24 : isMobileSticky ? -18 : -10,
            opacity: isDesktop || isMobileSticky ? 0 : 0.25,
            duration: 0.48,
            ease: 'none',
          },
          0
        );
      }
    };

    const heroFitsViewport = () => {
      const heroEl = transitionEl.querySelector('.centred-hero');
      if (!heroEl) return false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (vh < 560) return false;
      const containerEl = heroEl.querySelector('.centred-hero__container');
      const bottomEl = heroEl.querySelector('.centred-hero__bottom');
      const styles = window.getComputedStyle(heroEl);
      const padTop = parseFloat(styles.paddingTop) || 0;
      const padBottom = parseFloat(styles.paddingBottom) || 0;
      const flowHeight =
        padTop +
        padBottom +
        (containerEl ? containerEl.offsetHeight : heroEl.offsetHeight) +
        (bottomEl ? bottomEl.offsetHeight : 0);
      return flowHeight <= vh + 2;
    };

    mm.add('(min-width: 960px) and (min-height: 740px)', () => {
      transitionEl.classList.remove('is-mobile-sticky');
      registerTransition('desktop');
    });

    mm.add('(max-width: 959px), (max-height: 739px)', () => {
      const isNarrowViewport = window.matchMedia('(max-width: 959px)').matches;
      let alive = true;
      let currentSticky = false;
      let innerCtx = null;
      let rafId = null;

      const mount = (useSticky) => {
        currentSticky = useSticky;
        transitionEl.classList.toggle('is-mobile-sticky', useSticky);
        innerCtx?.revert();
        innerCtx = gsap.context(() => {
          registerTransition(useSticky ? 'mobile-sticky' : 'fallback');
        }, transitionEl);
      };

      const evaluate = () => {
        if (!alive) return;
        const nextSticky = isNarrowViewport && heroFitsViewport();
        if (nextSticky !== currentSticky) {
          mount(nextSticky);
          scheduleScrollTriggerRefresh();
        }
      };

      mount(isNarrowViewport && heroFitsViewport());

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
        transitionEl.classList.remove('is-mobile-sticky');
        innerCtx?.revert();
      };
    });

    scheduleScrollTriggerRefresh();

    return () => {
      transitionEl.classList.remove('is-mobile-sticky');
      mm.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="home-page">
      <SeoHead route="/" />

      <div ref={transitionRef} className="home-hero-transition">
        <CentredHero
          bgVariant="none"
          showEditorialVisual
          deferEntrance={deferHeroEntrance}
          showEyebrow={false}
          showTrustLine={false}
          showServicesStrip
          showScrollIndicator
          scrollTargetId="selected-work"
        />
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
