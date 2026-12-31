import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import {
  createSafeReveal,
  jumpScrollImmediate,
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
  scrollToTarget,
  syncLenisDimensions,
} from '../../../utils/motion';
import { whatWeBuildSectionContent } from '../homeSectionsData';
import './WhatWeDoSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WhatWeDoSection({
  id = 'what-we-do',
  editorialReveal = false,
}) {
  const headingId = useId();
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const headerRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const activeIndexRef = useRef(0);
  const gestureTargetIndexRef = useRef(0);
  const gestureLockUntilRef = useRef(0);
  const programmaticScrollUntilRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  const services = whatWeBuildSectionContent.services;

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const header = headerRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !pin || !viewport || !track) return undefined;

    const cardEls = cardRefs.current.filter(Boolean);
    if (cardEls.length === 0) return undefined;

    const syncActiveCardFromPosition = () => {
      if (performance.now() < programmaticScrollUntilRef.current) return;
      const vpRect = viewport.getBoundingClientRect();
      if (vpRect.width <= 0) return;

      const focusCenterX = vpRect.left + vpRect.width / 2;
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      cardEls.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const dist = Math.abs(cardCenterX - focusCenterX);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
      activeIndexRef.current = closestIdx;
      if (performance.now() > gestureLockUntilRef.current) {
        gestureTargetIndexRef.current = closestIdx;
      }
    };

    if (prefersReducedMotion()) {
      gsap.set(track, { clearProps: 'transform' });
      viewport.addEventListener('scroll', syncActiveCardFromPosition, {
        passive: true,
      });
      syncActiveCardFromPosition();
      return () => {
        viewport.removeEventListener('scroll', syncActiveCardFromPosition);
      };
    }

    const desktopGestureMedia = window.matchMedia(
      '(min-width: 768px) and (min-height: 520px)'
    );

    let alive = true;
    let wheelDelta = 0;
    let wheelResetTimer = null;
    let touchStart = null;
    let touchDirection = 0;
    let activeScrollTrigger = null;
    let trackRange = { startX: 0, endX: 0 };
    let settledTween = null;
    let getMode = () => 'armed';

    const getCardX = (index) => {
      const card = cardEls[index];
      if (!card) return 0;
      const focusCenter = (viewport.clientWidth || window.innerWidth) / 2;
      return focusCenter - (card.offsetLeft + card.offsetWidth / 2);
    };

    const navigateByGesture = (direction) => {
      if (!desktopGestureMedia.matches) return;

      const now = performance.now();
      const baseIndex =
        now <= gestureLockUntilRef.current
          ? gestureTargetIndexRef.current
          : activeIndexRef.current;

      const targetIndex = Math.max(
        0,
        Math.min(cardEls.length - 1, baseIndex + direction)
      );
      if (targetIndex === baseIndex) return;

      gestureTargetIndexRef.current = targetIndex;
      gestureLockUntilRef.current = now + 420;

      // When settled (unpinned after exit), slide cards horizontally in place
      // without re-pinning the section or disturbing vertical page scrolling.
      if (getMode() === 'settled' || !activeScrollTrigger) {
        settledTween?.kill();
        settledTween = gsap.to(track, {
          x: getCardX(targetIndex),
          duration: 0.52,
          ease: 'power3.out',
          force3D: true,
          overwrite: 'auto',
          onUpdate: syncActiveCardFromPosition,
          onComplete: syncActiveCardFromPosition,
        });
        return;
      }

      const { startX, endX } = trackRange;
      const span = endX - startX;
      const progress =
        span !== 0
          ? Math.max(0, Math.min(1, (getCardX(targetIndex) - startX) / span))
          : 0;
      const targetScroll =
        activeScrollTrigger.start +
        (activeScrollTrigger.end - activeScrollTrigger.start) * progress;

      scrollToTarget(targetScroll, { duration: 0.58 });
    };

    const handleWheel = (event) => {
      if (!desktopGestureMedia.matches) return;

      const deltaX =
        event.shiftKey && event.deltaY !== 0 ? event.deltaY : event.deltaX;
      const deltaY = event.shiftKey ? 0 : event.deltaY;
      if (!deltaX || Math.abs(deltaX) <= Math.abs(deltaY)) return;

      event.preventDefault();
      event.stopPropagation();

      if (performance.now() < gestureLockUntilRef.current) {
        return;
      }

      wheelDelta += deltaX;
      window.clearTimeout(wheelResetTimer);
      wheelResetTimer = window.setTimeout(() => {
        wheelDelta = 0;
      }, 140);

      if (Math.abs(wheelDelta) >= 28) {
        const direction = Math.sign(wheelDelta);
        wheelDelta = 0;
        navigateByGesture(direction);
      }
    };

    const handleTouchStart = (event) => {
      if (!desktopGestureMedia.matches || event.touches.length !== 1) {
        touchStart = null;
        return;
      }

      const touch = event.touches[0];
      touchStart = { x: touch.clientX, y: touch.clientY };
      touchDirection = 0;
    };

    const handleTouchMove = (event) => {
      if (!touchStart || event.touches.length !== 1) return;

      const touch = event.touches[0];
      const deltaX = touchStart.x - touch.clientX;
      const deltaY = touchStart.y - touch.clientY;
      if (Math.abs(deltaX) < 12 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

      event.preventDefault();
      event.stopPropagation();
      touchDirection = Math.sign(deltaX);
    };

    const handleTouchEnd = () => {
      if (touchDirection) navigateByGesture(touchDirection);
      touchStart = null;
      touchDirection = 0;
    };

    const handleTouchCancel = () => {
      touchStart = null;
      touchDirection = 0;
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    viewport.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    });
    viewport.addEventListener('touchmove', handleTouchMove, {
      passive: false,
    });
    viewport.addEventListener('touchend', handleTouchEnd, { passive: true });
    viewport.addEventListener('touchcancel', handleTouchCancel, {
      passive: true,
    });

    const mm = gsap.matchMedia(section);

    // DESKTOP, LAPTOP & TABLET (>= 768px and sufficient vertical height)
    mm.add('(min-width: 768px) and (min-height: 520px)', () => {
      let startX = 0;
      let endX = 0;
      let travel = 0;
      let pinCtx = null;
      let mode = 'armed'; // 'armed' | 'settled'
      let hasPassedEnd = false;
      let isAdjusting = false;

      getMode = () => mode;

      const measureTrack = () => {
        const vpWidth = viewport.clientWidth || window.innerWidth;
        const focusCenter = vpWidth / 2;
        const firstCard = cardEls[0];
        const lastCard = cardEls[cardEls.length - 1];

        const firstCenter = firstCard.offsetLeft + firstCard.offsetWidth / 2;
        const lastCenter = lastCard.offsetLeft + lastCard.offsetWidth / 2;

        startX = focusCenter - firstCenter;
        endX = focusCenter - lastCenter;
        travel = Math.abs(endX - startX);
        trackRange = { startX, endX };
      };

      const mountPinnedTimeline = () => {
        pinCtx?.revert();
        settledTween?.kill();
        settledTween = null;
        measureTrack();

        pinCtx = gsap.context(() => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pin,
              start: 'top top',
              end: () =>
                `+=${Math.max(
                  Math.round(window.innerHeight * 1.55),
                  Math.round(travel * 0.85)
                )}`,
              pin: true,
              scrub: 0.35,
              anticipatePin: 1,
              refreshPriority: 0,
              invalidateOnRefresh: true,
              onRefreshInit: () => {
                measureTrack();
              },
              onRefresh: () => {
                syncActiveCardFromPosition();
              },
              onUpdate: () => {
                syncActiveCardFromPosition();
              },
              onLeave: () => {
                hasPassedEnd = true;
              },
              onEnterBack: () => {
                // Once the user has completed the showcase and entered the next
                // section, returning upward collapses the pin spacer cleanly so
                // they are never forced to scrub backward through all six cards.
                if (hasPassedEnd && mode === 'armed' && !isAdjusting) {
                  queueMicrotask(() => {
                    if (!alive || mode !== 'armed' || isAdjusting) return;
                    collapseToSettled(pin, false);
                  });
                }
              },
            },
          });

          activeScrollTrigger = tl.scrollTrigger;

          tl.fromTo(
            track,
            { x: () => startX },
            { x: () => endX, ease: 'none', force3D: true }
          );
        }, section);
      };

      // Atomically removes the pin spacer while anchoring `anchorEl` at its exact
      // on-screen Y coordinate so there is zero visible jump when transitioning
      // to the unpinned settled state.
      function collapseToSettled(anchorEl, preserveDownwardMomentum) {
        if (isAdjusting || mode !== 'armed') return;
        isAdjusting = true;
        mode = 'settled';
        hasPassedEnd = false;

        measureTrack();
        const anchor =
          anchorEl ||
          section.nextElementSibling ||
          section.parentElement?.nextElementSibling ||
          pin;
        const anchorBeforeTop = anchor.getBoundingClientRect().top;

        activeScrollTrigger = null;
        pinCtx?.revert();
        pinCtx = null;

        gsap.set(track, { x: endX, force3D: true });
        syncActiveCardFromPosition();

        const anchorAfterTop = anchor.getBoundingClientRect().top;
        const exactDelta = anchorAfterTop - anchorBeforeTop;

        // Always sync Lenis with the post-collapse scrollY even when exactDelta is 0
        // (browser scroll anchoring may already have shifted window.scrollY while
        // Lenis still holds a stale pre-collapse animatedScroll / targetScroll).
        jumpScrollImmediate(window.scrollY + exactDelta, {
          preserveDownwardMomentum,
        });

        ScrollTrigger.refresh();
        syncLenisDimensions();
        isAdjusting = false;
      }

      // Silently re-arms the showcase back to card 01 once it is completely
      // off-screen below the viewport (user returned to Why Scalarow).
      function rearmFromAbove() {
        if (isAdjusting || mode !== 'settled') return;
        isAdjusting = true;
        mode = 'armed';
        hasPassedEnd = false;

        settledTween?.kill();
        settledTween = null;

        measureTrack();
        gsap.set(track, { x: startX, force3D: true });
        syncActiveCardFromPosition();
        mountPinnedTimeline();
        ScrollTrigger.refresh();
        syncLenisDimensions();

        isAdjusting = false;
      }

      const onWindowScroll = () => {
        if (!alive || isAdjusting) return;

        const rect = section.getBoundingClientRect();

        if (mode === 'armed') {
          // Only collapse once the section has completely left above the viewport
          // (or after onEnterBack handles a partial return from the next section).
          if (rect.bottom <= -2) {
            collapseToSettled(
              section.nextElementSibling ||
                section.parentElement?.nextElementSibling ||
                pin,
              true
            );
          }
          return;
        }

        if (rect.top >= window.innerHeight + 60) {
          rearmFromAbove();
        }
      };

      const onWindowResize = () => {
        if (!alive || mode !== 'settled') return;
        measureTrack();
        const clampedIdx = Math.max(
          0,
          Math.min(cardEls.length - 1, activeIndexRef.current)
        );
        gsap.set(track, { x: getCardX(clampedIdx), force3D: true });
        syncActiveCardFromPosition();
      };

      measureTrack();
      const initialRect = section.getBoundingClientRect();

      if (initialRect.bottom <= 0) {
        mode = 'settled';
        gsap.set(track, { x: endX, force3D: true });
        syncActiveCardFromPosition();
      } else {
        gsap.set(track, { x: startX, force3D: true });
        syncActiveCardFromPosition();
        mountPinnedTimeline();
      }

      window.addEventListener('scroll', onWindowScroll, { passive: true });
      window.addEventListener('resize', onWindowResize, { passive: true });

      // Subtle, reversible vertical settle as What We Build exits into How We Work
      const exitTargets = [header, viewport].filter(Boolean);
      if (exitTargets.length > 0) {
        gsap.fromTo(
          exitTargets,
          { y: 0 },
          {
            y: -18,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'bottom bottom',
              end: 'bottom top',
              scrub: true,
              refreshPriority: -1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      return () => {
        getMode = () => 'armed';
        window.removeEventListener('scroll', onWindowScroll);
        window.removeEventListener('resize', onWindowResize);
        settledTween?.kill();
        settledTween = null;
        activeScrollTrigger = null;
        pinCtx?.revert();
        pinCtx = null;
        gsap.set(track, { clearProps: 'transform' });
        if (exitTargets.length > 0) {
          gsap.set(exitTargets, { clearProps: 'transform' });
        }
      };
    });

    // MOBILE (< 768px) OR COMPACT HEIGHT: Natural horizontal swipe + mobile choreography
    mm.add('(max-width: 767px), (max-height: 519px)', () => {
      getMode = () => 'settled';
      activeScrollTrigger = null;
      settledTween?.kill();
      settledTween = null;
      gsap.set(track, { clearProps: 'transform' });
      viewport.scrollLeft = 0;
      syncActiveCardFromPosition();

      const mobileBar = section.querySelector('.wwd-mobile-bar');
      const revealCleanups = [];

      // Fail-safe entrance choreography: content can never stay stuck invisible
      // after a resize, viewport height shift, or missed ScrollTrigger.
      if (header) {
        revealCleanups.push(
          createSafeReveal(header, {
            trigger: section,
            start: 'top 90%',
            y: 16,
            duration: 0.44,
            fromOpacity: 0.15,
            ease: 'power3.out',
          })
        );
      }

      revealCleanups.push(
        createSafeReveal(cardEls.slice(0, 3), {
          trigger: viewport,
          start: 'top 92%',
          y: 16,
          duration: 0.46,
          stagger: 0.05,
          fromOpacity: 0.2,
          ease: 'power3.out',
        })
      );

      if (mobileBar) {
        revealCleanups.push(
          createSafeReveal(mobileBar, {
            trigger: mobileBar,
            start: 'top 96%',
            y: 10,
            duration: 0.4,
            fromOpacity: 0.15,
            ease: 'power2.out',
          })
        );
      }

      // Subtle reversible vertical settle into How We Work (mirrors desktop)
      const mobileExitTargets = [header, viewport, mobileBar].filter(Boolean);
      if (mobileExitTargets.length > 0) {
        gsap.fromTo(
          mobileExitTargets,
          { y: 0 },
          {
            y: -12,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'bottom bottom',
              end: 'bottom top',
              scrub: true,
              refreshPriority: -1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      viewport.addEventListener('scroll', syncActiveCardFromPosition, {
        passive: true,
      });

      return () => {
        revealCleanups.forEach((fn) => fn());
        viewport.removeEventListener('scroll', syncActiveCardFromPosition);
        if (mobileExitTargets.length > 0) {
          gsap.set(mobileExitTargets, { clearProps: 'transform' });
        }
      };
    });

    scheduleScrollTriggerRefresh();
    document.fonts?.ready?.then(() => {
      if (alive) scheduleScrollTriggerRefresh();
    });

    return () => {
      alive = false;
      window.clearTimeout(wheelResetTimer);
      settledTween?.kill();
      settledTween = null;
      viewport.removeEventListener('wheel', handleWheel);
      viewport.removeEventListener('touchstart', handleTouchStart);
      viewport.removeEventListener('touchmove', handleTouchMove);
      viewport.removeEventListener('touchend', handleTouchEnd);
      viewport.removeEventListener('touchcancel', handleTouchCancel);
      mm.revert();
    };
  }, []);

  const scrollToMobileCard = (idx) => {
    const viewport = viewportRef.current;
    const card = cardRefs.current[idx];
    if (!viewport || !card) return;
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const rawTarget =
      card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2;
    const targetLeft = Math.max(0, Math.min(maxScroll, Math.round(rawTarget)));
    const reduce = prefersReducedMotion();

    setActiveIndex(idx);
    activeIndexRef.current = idx;
    programmaticScrollUntilRef.current = reduce ? 0 : performance.now() + 520;

    viewport.scrollTo({
      left: targetLeft,
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className={
        editorialReveal ? 'wwd-section wwd-section--editorial' : 'wwd-section'
      }
      aria-labelledby={headingId}
    >
      <div ref={pinRef} className="wwd-pin">
        <div ref={headerRef} className="container wwd-header">
          <h2 id={headingId} className="wwd-heading__title">
            {whatWeBuildSectionContent.heading}
          </h2>
        </div>

        <div ref={viewportRef} className="wwd-viewport">
          <ol ref={trackRef} className="wwd-track">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li
                  key={service.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`wwd-card${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <article className="wwd-card__inner">
                    <div className="wwd-card__top">
                      <span className="tabular-num wwd-card__num">
                        {service.num}
                      </span>
                    </div>

                    <div className="wwd-card__body">
                      <h3 className="wwd-card__title">{service.title}</h3>
                      <p className="wwd-card__description">
                        {service.description}
                      </p>
                    </div>

                    <div className="wwd-card__footer">
                      <Link
                        to={service.href}
                        className="wwd-card__link"
                        onFocus={() => setActiveIndex(idx)}
                        aria-label={`${whatWeBuildSectionContent.ctaLabel}: ${service.title}`}
                      >
                        <span>{whatWeBuildSectionContent.ctaLabel}</span>
                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                          className="wwd-card__arrow"
                        />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="container wwd-mobile-bar">
          <div className="wwd-mobile-bar__dots" role="tablist" aria-label="Services">
            {services.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${service.num} ${service.title}`}
                  className={`wwd-mobile-bar__dot${isSelected ? ' is-active' : ''}`}
                  onClick={() => scrollToMobileCard(idx)}
                />
              );
            })}
          </div>

          <span className="tabular-num wwd-mobile-bar__counter" aria-live="polite">
            <span className="wwd-mobile-bar__current">
              {services[activeIndex]?.num || '01'}
            </span>
            <span className="wwd-mobile-bar__sep" aria-hidden="true">
              /
            </span>
            <span>{String(services.length).padStart(2, '0')}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
