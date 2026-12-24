import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import MediaPicture from '../../../components/work/MediaPicture';
import { prefersReducedMotion } from '../../../utils/motion';
import { studioWorkSectionContent } from '../homeSectionsData';
import { selectedWorkShowcase } from './selectedWorkData';
import './SelectedWorkSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function ProjectSlide({ project, index, total, isOffscreen }) {
  const titleId = useId();

  return (
    <article
      className={`sw-slide sw-slide--${project.theme}`}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${project.name}`}
      aria-labelledby={titleId}
    >
      <div className="sw-slide__grid-bg" aria-hidden="true" />

      <div className="sw-slide__layout">
        <div className="sw-slide__editorial">
          <div className="sw-slide__meta">
            <span className="tabular-num sw-slide__index">{project.number}</span>
            <span className="sw-slide__category">{project.category}</span>
            {project.projectType && (
              <>
                <span className="sw-slide__meta-sep" aria-hidden="true">
                  ·
                </span>
                <span className="sw-slide__type">{project.projectType}</span>
              </>
            )}
          </div>

          <h3 id={titleId} className="sw-slide__title">
            {project.name}
          </h3>

          <p className="sw-slide__desc">{project.description}</p>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sw-slide__cta"
            aria-label={`Explore ${project.name} website (opens in a new tab)`}
          >
            <span>Explore website</span>
            <ArrowUpRight size={17} aria-hidden="true" className="sw-slide__cta-icon" />
          </a>
        </div>

        <div className="sw-slide__visual">
          <figure className="sw-browser">
            <div className="sw-browser__bar" aria-hidden="true">
              <span className="sw-browser__dots">
                <span />
                <span />
                <span />
              </span>
              <span className="sw-browser__url">{project.screenshot.urlLabel}</span>
            </div>

            <div className="sw-browser__viewport">
              <MediaPicture
                media={project.screenshot}
                eager
                lowPriority={isOffscreen}
                sizes="(max-width: 959px) 92vw, 680px"
                pictureClassName="sw-browser__picture"
                className="sw-browser__img"
              />
            </div>
          </figure>
        </div>
      </div>
    </article>
  );
}

export default function SelectedWorkSection({ id = 'selected-work' }) {
  const headingId = useId();
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const carouselRef = useRef(null);
  const trackRef = useRef(null);
  const pendingTargetRef = useRef(null);
  const settledIndexRef = useRef(0);
  const rafScrollRef = useRef(null);
  const scrollSettleTimerRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');

  const projects = selectedWorkShowcase;
  const total = projects.length;
  const activeProject = projects[activeIndex] || projects[0];

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const carousel = carouselRef.current;
    if (!section || !header || !carousel || prefersReducedMotion()) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'top 38%',
          scrub: true,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        header,
        { y: 22, opacity: 0.72 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'none' },
        0
      );

      tl.fromTo(
        carousel,
        { y: 24, opacity: 0.92 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'none' },
        0.1
      );
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  const getSlideLeftOffset = useCallback((idx) => {
    const track = trackRef.current;
    if (!track) return 0;
    const target = track.children[idx];
    if (!target) return 0;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    return Math.min(maxScroll, Math.max(0, Math.round(target.offsetLeft)));
  }, []);

  const getNearestSlideIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const slides = Array.from(track.children);
    if (slides.length === 0) return 0;

    const currentScroll = track.scrollLeft;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    slides.forEach((slide, idx) => {
      const dist = Math.abs(slide.offsetLeft - currentScroll);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    return closestIdx;
  }, []);

  const handleSettled = useCallback(() => {
    window.clearTimeout(scrollSettleTimerRef.current);
    const nearest = getNearestSlideIndex();
    const pending = pendingTargetRef.current;

    if (pending !== null && nearest !== pending) {
      const track = trackRef.current;
      const expectedLeft = getSlideLeftOffset(pending);
      if (track && Math.abs(track.scrollLeft - expectedLeft) > 8) {
        return;
      }
    }

    pendingTargetRef.current = null;
    setActiveIndex(nearest);

    if (settledIndexRef.current !== nearest) {
      settledIndexRef.current = nearest;
      const proj = projects[nearest];
      if (proj) {
        setStatusAnnouncement(`Showing ${nearest + 1} of ${total}: ${proj.name}`);
      }
    }
  }, [getNearestSlideIndex, getSlideLeftOffset, projects, total]);

  const scrollToSlide = useCallback(
    (targetIdx) => {
      const track = trackRef.current;
      if (!track || total === 0) return;

      const normalizedIdx = ((targetIdx % total) + total) % total;
      const targetLeft = getSlideLeftOffset(normalizedIdx);
      const reduced = prefersReducedMotion();

      pendingTargetRef.current = normalizedIdx;
      setActiveIndex(normalizedIdx);

      if (Math.abs(track.scrollLeft - targetLeft) < 2 || reduced) {
        track.scrollTo({ left: targetLeft, behavior: 'auto' });
        handleSettled();
        return;
      }

      track.scrollTo({
        left: targetLeft,
        behavior: 'smooth',
      });

      window.clearTimeout(scrollSettleTimerRef.current);
      scrollSettleTimerRef.current = window.setTimeout(handleSettled, 650);
    },
    [getSlideLeftOffset, handleSettled, total]
  );

  const handlePrev = useCallback(() => {
    const baseIdx =
      pendingTargetRef.current !== null
        ? pendingTargetRef.current
        : getNearestSlideIndex();
    scrollToSlide(baseIdx - 1);
  }, [getNearestSlideIndex, scrollToSlide]);

  const handleNext = useCallback(() => {
    const baseIdx =
      pendingTargetRef.current !== null
        ? pendingTargetRef.current
        : getNearestSlideIndex();
    scrollToSlide(baseIdx + 1);
  }, [getNearestSlideIndex, scrollToSlide]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const onScroll = () => {
      if (pendingTargetRef.current === null) {
        if (!rafScrollRef.current) {
          rafScrollRef.current = window.requestAnimationFrame(() => {
            rafScrollRef.current = null;
            const nearest = getNearestSlideIndex();
            setActiveIndex((prev) => (prev !== nearest ? nearest : prev));
          });
        }
      }

      window.clearTimeout(scrollSettleTimerRef.current);
      scrollSettleTimerRef.current = window.setTimeout(handleSettled, 160);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('scrollend', handleSettled);

    return () => {
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('scrollend', handleSettled);
      if (rafScrollRef.current) {
        window.cancelAnimationFrame(rafScrollRef.current);
      }
      window.clearTimeout(scrollSettleTimerRef.current);
    };
  }, [getNearestSlideIndex, handleSettled]);

  const handleCarouselKeyDown = (event) => {
    if (event.target.closest('a, input, textarea, select')) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className="sw-section"
      aria-labelledby={headingId}
    >
      <div className="sw-section__inner">
        <header ref={headerRef} className="sw-header">
          <h2 id={headingId} className="sw-header__heading">
            {`${studioWorkSectionContent.headingLead} ${studioWorkSectionContent.headingHighlight}`}
          </h2>

          <p className="sw-header__subtext">
            {studioWorkSectionContent.subtext}
          </p>
        </header>

        <div
          ref={carouselRef}
          className={`sw-carousel sw-carousel--theme-${activeProject.theme}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected websites showcase"
          onKeyDown={handleCarouselKeyDown}
        >
          {/* Previous / Next Controls placed before track in DOM order */}
          <div className="sw-carousel__edge-controls">
            <button
              type="button"
              className="sw-carousel__arrow sw-carousel__arrow--prev"
              onClick={handlePrev}
              aria-label="Previous project"
            >
              <ChevronLeft size={20} strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="sw-carousel__arrow sw-carousel__arrow--next"
              onClick={handleNext}
              aria-label="Next project"
            >
              <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="sw-carousel__frame">
            <div
              ref={trackRef}
              className="sw-carousel__track"
              tabIndex={0}
              role="group"
              aria-label="Project slides"
            >
              {projects.map((project, idx) => (
                <ProjectSlide
                  key={project.id}
                  project={project}
                  index={idx}
                  total={total}
                  isOffscreen={idx !== 0}
                />
              ))}
            </div>
          </div>

          <p className="visually-hidden" role="status" aria-live="polite">
            {statusAnnouncement}
          </p>

          <div className="sw-carousel__indicator-bar">
            <button
              type="button"
              className="sw-carousel__arrow sw-carousel__arrow--compact"
              onClick={handlePrev}
              aria-label="Previous project"
            >
              <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
            </button>

            <nav
              className="sw-carousel__dots"
              aria-label="Select project slide"
            >
              {projects.map((project, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    className={`sw-carousel__dot${isSelected ? ' is-active' : ''}`}
                    aria-current={isSelected ? 'true' : undefined}
                    aria-label={`Project ${idx + 1} of ${total}: ${project.name}`}
                    onClick={() => scrollToSlide(idx)}
                  />
                );
              })}
            </nav>

            <span className="tabular-num sw-carousel__counter" aria-hidden="true">
              <span className="sw-carousel__counter-current">
                {activeProject.number}
              </span>
              <span className="sw-carousel__counter-sep">/</span>
              <span>{String(total).padStart(2, '0')}</span>
            </span>

            <button
              type="button"
              className="sw-carousel__arrow sw-carousel__arrow--compact"
              onClick={handleNext}
              aria-label="Next project"
            >
              <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
