import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import SeoHead from '../../components/SeoHead/SeoHead';
import WhyChooseUsSection from '../Home/sections/WhyChooseUsSection';
import { whatWeDoSectionContent } from '../Home/homeSectionsData';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
  scrollToTarget,
} from '../../utils/motion';
import './WhatWeDoExplorationPage.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function SplitWords({ text, wordAttr }) {
  const words = text.split(' ');
  return words.map((word, idx) => (
    <Fragment key={`${word}-${idx}`}>
      <span className="wwd-word-clip">
        <span className="wwd-word" {...{ [wordAttr]: '' }}>
          {word}
        </span>
      </span>
      {idx < words.length - 1 ? ' ' : null}
    </Fragment>
  ));
}

export default function WhatWeDoExplorationPage() {
  const rootRef = useRef(null);
  const introRef = useRef(null);
  const chaptersRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressVisible, setProgressVisible] = useState(false);

  const services = whatWeDoSectionContent.services;
  const activeService = services[activeIndex] || services[0];
  const isDarkTheme = activeIndex % 2 === 1;

  useEffect(() => {
    const root = rootRef.current;
    const introEl = introRef.current;
    const chaptersWrap = chaptersRef.current;
    if (!root || !introEl || !chaptersWrap) return undefined;

    const chapterEls = Array.from(
      chaptersWrap.querySelectorAll('[data-wwd-chapter]')
    );
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // Show minimal progress indicator only while browsing the six chapters
      ScrollTrigger.create({
        trigger: chaptersWrap,
        start: 'top 62%',
        end: 'bottom 35%',
        onEnter: () => setProgressVisible(true),
        onLeave: () => setProgressVisible(false),
        onEnterBack: () => setProgressVisible(true),
        onLeaveBack: () => setProgressVisible(false),
      });

      chapterEls.forEach((chapter, idx) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: 'top 56%',
          end: 'bottom 56%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      if (reduced) return;

      // 1. Preceding Why Scalarow section content eases out naturally as What We Do arrives
      const whyInner = root.querySelector('#why-scalarow-context .why-u__inner');
      if (whyInner) {
        gsap.to(whyInner, {
          y: -26,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: introEl,
            start: 'top bottom',
            end: 'top 42%',
            scrub: 0.35,
          },
        });
      }

      // 2. Seamless cinematic entrance for the What We Do intro headline & orange highlight
      const introEyebrow = introEl.querySelector('[data-wwd-intro-eyebrow]');
      const introLeadWords = introEl.querySelectorAll('[data-wwd-intro-word]');
      const introHighlight = introEl.querySelector('[data-wwd-intro-highlight]');
      const introCopy = introEl.querySelector('[data-wwd-intro-copy]');

      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: introEl,
          start: 'top 80%',
          once: true,
        },
      });

      if (introEyebrow) {
        introTl.from(introEyebrow, {
          y: 12,
          autoAlpha: 0,
          duration: 0.48,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        });
      }

      if (introLeadWords.length) {
        introTl.from(
          introLeadWords,
          {
            yPercent: 105,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.3'
        );
      }

      if (introHighlight) {
        introTl.fromTo(
          introHighlight,
          { yPercent: 100, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.32'
        );
      }

      if (introCopy) {
        introTl.from(
          introCopy,
          {
            y: 16,
            autoAlpha: 0,
            duration: 0.58,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          },
          '-=0.4'
        );
      }

      // 3. Consistent editorial choreography across all six service chapters
      chapterEls.forEach((chapter) => {
        const numEl = chapter.querySelector('[data-wwd-num]');
        const catEl = chapter.querySelector('[data-wwd-cat]');
        const wordEls = chapter.querySelectorAll('[data-wwd-word]');
        const descEl = chapter.querySelector('[data-wwd-desc]');
        const footerEl = chapter.querySelector('[data-wwd-footer]');
        const arrowEl = chapter.querySelector('[data-wwd-arrow]');
        const frameEl = chapter.querySelector('[data-wwd-frame]');

        const chTl = gsap.timeline({
          scrollTrigger: {
            trigger: chapter,
            start: 'top 78%',
            once: true,
          },
        });

        // Service number & category label transition
        if (numEl || catEl) {
          chTl.from([numEl, catEl].filter(Boolean), {
            y: 14,
            autoAlpha: 0,
            duration: 0.48,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          });
        }

        // Staggered word-by-word heading reveal
        if (wordEls.length) {
          chTl.from(
            wordEls,
            {
              yPercent: 108,
              autoAlpha: 0,
              duration: 0.68,
              stagger: 0.065,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.3'
          );
        }

        // Subtle arrow reveal
        if (arrowEl) {
          chTl.from(
            arrowEl,
            {
              scale: 0.86,
              autoAlpha: 0,
              duration: 0.5,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.45'
          );
        }

        // Description and CTA appear with carefully timed delays
        if (descEl) {
          chTl.from(
            descEl,
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.58,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.36'
          );
        }

        if (footerEl) {
          chTl.from(
            footerEl,
            {
              y: 12,
              autoAlpha: 0,
              duration: 0.5,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.38'
          );
        }

        // Subtle vertical drift as chapter travels through viewport
        if (frameEl) {
          gsap.fromTo(
            frameEl,
            { y: 18 },
            {
              y: -14,
              ease: 'none',
              scrollTrigger: {
                trigger: chapter,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.35,
              },
            }
          );
        }
      });
    }, root);

    scheduleScrollTriggerRefresh();

    return () => {
      ctx.revert();
    };
  }, []);

  const handleJump = (idx) => {
    const target = chaptersRef.current?.querySelector(
      `[data-wwd-chapter="${idx}"]`
    );
    if (target) {
      scrollToTarget(target, { offset: -72 });
    }
  };

  return (
    <div ref={rootRef} className="wwd-exp">
      <SeoHead
        route="/exploration/what-we-do"
        title="What We Do — Continuous Editorial Preview | SCALAROW"
        description="Refined continuous editorial preview for Scalarow's What We Do section."
      />

      <div className="wwd-exp__bar">
        <div className="container wwd-exp__bar-inner">
          <span className="wwd-exp__bar-label">
            PREVIEW · REFINED CONTINUOUS EDITORIAL EXPERIENCE
          </span>
          <div className="wwd-exp__bar-actions">
            <button
              type="button"
              className="wwd-exp__bar-jump"
              onClick={() => scrollToTarget(introRef.current, { offset: -72 })}
            >
              Jump to What We Do ↓
            </button>
            <Link to="/" className="wwd-exp__bar-back">
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>

      {/* Preceding Homepage Section (Why Scalarow) for real transition context */}
      <WhyChooseUsSection id="why-scalarow-context" />

      {/* Opening What We Do Intro */}
      <header ref={introRef} className="wwd-exp__intro">
        <div className="container wwd-exp__intro-grid">
          <div>
            <span className="wwd-exp__eyebrow" data-wwd-intro-eyebrow>
              <span className="wwd-exp__eyebrow-dot" aria-hidden="true" />
              <span>what we do</span>
            </span>
            <h1 className="wwd-exp__hero-title">
              <SplitWords
                text={whatWeDoSectionContent.headingLead}
                wordAttr="data-wwd-intro-word"
              />{' '}
              <span className="wwd-exp__hero-highlight-clip">
                <span
                  className="wwd-exp__hero-highlight"
                  data-wwd-intro-highlight
                >
                  {whatWeDoSectionContent.headingHighlight}
                </span>
              </span>
            </h1>
          </div>
          <p className="wwd-exp__intro-copy" data-wwd-intro-copy>
            {whatWeDoSectionContent.subtext}
          </p>
        </div>
      </header>

      {/* Six Sequential Full-Width Chapters on Continuous Transitioning Canvas */}
      <div
        ref={chaptersRef}
        className={`wwd-chapters${isDarkTheme ? ' is-dark-theme' : ''}`}
      >
        {services.map((service, idx) => {
          const isOffset = idx % 2 === 1;
          const chapterTitle =
            service.id === 'software-development'
              ? 'Software Development'
              : service.title;

          return (
            <section
              key={service.id}
              data-wwd-chapter={idx}
              className={`wwd-chapter${
                isOffset ? ' wwd-chapter--offset' : ''
              }`}
              aria-labelledby={`wwd-exp-title-${service.id}`}
            >
              <div className="container wwd-chapter__inner">
                <div className="wwd-chapter__frame" data-wwd-frame>
                  <div className="wwd-chapter__meta">
                    <span className="wwd-chapter__num" data-wwd-num>
                      {service.num}
                    </span>
                    <span className="wwd-chapter__cat" data-wwd-cat>
                      {service.category}
                      {service.badge ? ` · ${service.badge}` : ''}
                    </span>
                  </div>

                  <Link to={service.href} className="wwd-chapter__link">
                    <div className="wwd-chapter__title-row">
                      <h2
                        id={`wwd-exp-title-${service.id}`}
                        className="wwd-chapter__title"
                        aria-label={chapterTitle}
                      >
                        <span className="wwd-chapter__title-text">
                          <SplitWords
                            text={chapterTitle}
                            wordAttr="data-wwd-word"
                          />
                        </span>
                      </h2>

                      <span
                        className="wwd-chapter__arrow-wrap"
                        data-wwd-arrow
                        aria-hidden="true"
                      >
                        <ArrowUpRight
                          size={22}
                          strokeWidth={2}
                          className="wwd-chapter__arrow-icon"
                        />
                      </span>
                    </div>

                    <div className="wwd-chapter__details">
                      <p className="wwd-chapter__desc" data-wwd-desc>
                        {service.description}
                      </p>

                      <div className="wwd-chapter__footer" data-wwd-footer>
                        {service.tags?.length > 0 && (
                          <ul
                            className="wwd-chapter__tags"
                            aria-label={`${chapterTitle} capabilities`}
                          >
                            {service.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        )}
                        <span className="wwd-chapter__cta">
                          Explore Service
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Minimal Floating Progress Indicator */}
      <aside
        className={`wwd-exp__progress${progressVisible ? '' : ' is-hidden'}`}
        aria-label="Service progress"
      >
        <span className="wwd-exp__progress-num">
          {activeService.num} <span>/ 06</span>
        </span>
        <div className="wwd-exp__progress-ticks">
          {services.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`wwd-exp__tick${i === activeIndex ? ' is-active' : ''}`}
              aria-label={`Jump to ${s.num} ${s.title}`}
              aria-pressed={i === activeIndex}
              onClick={() => handleJump(i)}
            />
          ))}
        </div>
        <span className="wwd-exp__progress-cat">
          {activeService.category}
        </span>
      </aside>
    </div>
  );
}
