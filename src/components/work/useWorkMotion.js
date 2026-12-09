import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../utils/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Registers restrained GSAP + ScrollTrigger depth parallax on mockup layers
 * annotated with `data-parallax-depth="<px>"` within `containerRef`.
 * Runs strictly on desktop viewports when prefers-reduced-motion is not active.
 *
 * @param {React.RefObject<HTMLElement>} containerRef
 * @param {string} [dependencyKey] - Re-runs cleanup + registration on route/slug change.
 */
export function useWorkParallax(containerRef, dependencyKey = '') {
  useEffect(() => {
    const rootEl = containerRef?.current;
    if (!rootEl || typeof window === 'undefined' || prefersReducedMotion()) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 960px) and (prefers-reduced-motion: no-preference)',
      () => {
        const layers = gsap.utils.toArray('[data-parallax-depth]', rootEl);
        layers.forEach((layer) => {
          const depth = Number(layer.getAttribute('data-parallax-depth'));
          if (!Number.isFinite(depth) || depth === 0) return;

          gsap.fromTo(
            layer,
            { y: -depth },
            {
              y: depth,
              ease: 'none',
              scrollTrigger: {
                trigger: layer,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        });
      }
    );

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      mm.revert();
    };
  }, [containerRef, dependencyKey]);
}
