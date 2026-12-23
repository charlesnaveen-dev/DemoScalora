import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Monitor,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import MediaPicture from '../components/work/MediaPicture';
import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';
import { conceptProjects } from '../data/siteData';
import { projects } from '../data/projects';
import { initLenis, prefersReducedMotion, scrollToTop } from '../utils/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CONCEPTS = [
  {
    id: 'A',
    short: 'A · Canvas Flood',
    title: 'Canvas Flood + Recessed Depth Plane',
    summary:
      'One living canvas smoothly shifts colour (#FFFFFF → #E9FAF8 → #FFFFFF) inspired by 300FeetOut, while outgoing sections gently recede in perspective depth—zero hard rectangular seams.',
    seams: {
      get: '02 What You Get — Foreground white plane preparing to step back',
      process: '02 → 03 · Canvas floods to #E9FAF8 as 02 recedes in depth',
      work: '03 → 04 · Canvas returns to #FFFFFF with masked image reveal',
    },
  },
  {
    id: 'B',
    short: 'B · Folio Overlaps',
    title: 'Architectural Folio Overlaps',
    summary:
      'Precision-cut section sheets physically glide upward over the receding section beneath, unfolding from subtle rounded margins with controlled shadow and perspective settle.',
    seams: {
      get: '02 What You Get — Grounded base sheet awaiting next folio',
      process: '02 → 03 · Aqua folio unfolds & overlaps receding white sheet',
      work: '03 → 04 · Work folio overlaps aqua sheet with counter-shifted media',
    },
  },
  {
    id: 'C',
    short: 'C · Plane Shutter',
    title: 'Split-Plane Parallax Shutter',
    summary:
      'Background numerals, hairline rules, opposing split typography, and 3-tier card planes travel at calibrated relative speeds inside vertical shutter apertures.',
    seams: {
      get: '02 What You Get — Depth numerals + split typographic axis',
      process: '02 → 03 · Shutter aperture + opposing title lock + 01→05 rail',
      work: '03 → 04 · Vertical plane shutter + masked media scale settle',
    },
  },
];

function resolveWorkItems(workConfig = []) {
  return workConfig
    .map((entry) => {
      if (entry.source === 'project') {
        const match = projects.find((item) => item.slug === entry.slug);
        if (!match) return null;
        return {
          key: `project-${match.slug}`,
          slug: match.slug,
          title: match.title,
          label: entry.label || match.projectType || match.classification,
          summary: entry.summary || match.cardDescription || match.shortDescription,
          highlights: entry.highlights || [],
          thumbnail: match.thumbnail || null,
          isConcept: false,
          ctaLabel: 'View Project',
        };
      }
      const concept = conceptProjects.find((item) => item.slug === entry.slug);
      if (!concept) return null;
      return {
        key: `concept-${concept.slug}`,
        slug: concept.slug,
        title: entry.title || concept.title,
        label: entry.label || concept.label || 'Concept Project',
        summary: entry.summary || concept.summary,
        highlights: entry.highlights || [],
        thumbnail: null,
        isConcept: true,
        ctaLabel: 'View Concept',
      };
    })
    .filter(Boolean);
}

/**
 * Splits a short heading into words for Concept C's opposing horizontal lock.
 */
function SplitHeadingWords({ text }) {
  const words = text.split(' ');
  return (
    <span className="scp-split-wrap">
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="scp-split-word" data-split-word>
          {w}
        </span>
      ))}
    </span>
  );
}

/**
 * Registers Concept A: Canvas Flood + Recessed Depth Plane
 */
function registerConceptA(rootEl, stageEl) {
  const mm = gsap.matchMedia(rootEl);
  mm.add(
    { isDesktop: '(min-width: 768px)', isMobile: '(max-width: 767px)' },
    (ctx) => {
      const { isDesktop } = ctx.conditions;
      const getSec = rootEl.querySelector('.sd-get');
      const procSec = rootEl.querySelector('.sd-process');
      const workSec = rootEl.querySelector('.sd-projects');

      // Whole-canvas smooth color flood (300FeetOut-inspired seamless takeover)
      if (stageEl && procSec) {
        gsap.fromTo(
          stageEl,
          { backgroundColor: '#FFFFFF' },
          {
            backgroundColor: '#E9FAF8',
            ease: 'none',
            scrollTrigger: {
              trigger: procSec,
              start: 'top 88%',
              end: 'top 30%',
              scrub: 0.45,
            },
          }
        );
      }
      if (stageEl && workSec) {
        gsap.fromTo(
          stageEl,
          { backgroundColor: '#E9FAF8' },
          {
            backgroundColor: '#FFFFFF',
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: workSec,
              start: 'top 88%',
              end: 'top 32%',
              scrub: 0.45,
            },
          }
        );
      }

      // Outgoing section 02 gently recedes in Z-space (no blur!)
      const getInner = getSec?.querySelector('.sd-get__inner');
      if (getInner && procSec) {
        gsap.to(getInner, {
          scale: isDesktop ? 0.955 : 0.98,
          y: isDesktop ? 36 : 16,
          rotateX: isDesktop ? 1.8 : 0,
          opacity: isDesktop ? 0.35 : 0.65,
          ease: 'none',
          scrollTrigger: {
            trigger: procSec,
            start: 'top 95%',
            end: 'top 25%',
            scrub: 0.4,
          },
        });
      }

      // Incoming section 03 glides up smoothly with line-masked heading
      const procInner = procSec?.querySelector('.sd-process__inner');
      if (procInner) {
        gsap.fromTo(
          procInner,
          { y: isDesktop ? 40 : 18, scale: isDesktop ? 1.02 : 1 },
          {
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: procSec,
              start: 'top 95%',
              end: 'top 38%',
              scrub: 0.4,
            },
          }
        );

        // Outgoing 03 recedes softly when 04 enters
        gsap.to(procInner, {
          scale: isDesktop ? 0.96 : 0.985,
          y: isDesktop ? 30 : 14,
          rotateX: isDesktop ? 1.5 : 0,
          opacity: isDesktop ? 0.38 : 0.7,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: workSec,
            start: 'top 95%',
            end: 'top 28%',
            scrub: 0.4,
          },
        });
      }

      // Line-masked heading reveals + progressive teal step bars
      rootEl.querySelectorAll('.scp-line-inner').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 105 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section'),
              start: 'top 86%',
              end: 'top 48%',
              scrub: 0.4,
            },
          }
        );
      });

      const stepBars = gsap.utils.toArray('.scp-step-bar', rootEl);
      if (stepBars.length) {
        gsap.fromTo(
          stepBars,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.14,
            ease: 'none',
            scrollTrigger: {
              trigger: '.sd-process__grid',
              start: 'top 86%',
              end: 'bottom 58%',
              scrub: 0.35,
            },
          }
        );
      }

      // Subtle hairline draws
      gsap.utils.toArray('.scp-axis-rule', rootEl).forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rule.parentElement,
              start: 'top 94%',
              end: 'top 55%',
              scrub: true,
            },
          }
        );
      });

      // Work images gentle counter-shift
      gsap.utils.toArray('.sd-project-card__img', rootEl).forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.07 },
          {
            yPercent: 5,
            scale: 1.01,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.sd-project-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }
  );
  return () => mm.revert();
}

/**
 * Registers Concept B: Architectural Folio Overlaps
 */
function registerConceptB(rootEl) {
  const mm = gsap.matchMedia(rootEl);
  mm.add(
    { isDesktop: '(min-width: 768px)', isMobile: '(max-width: 767px)' },
    (ctx) => {
      const { isDesktop } = ctx.conditions;
      const getSec = rootEl.querySelector('.sd-get');
      const procSheet = rootEl.querySelector('.scp-folio-sheet--process');
      const workSheet = rootEl.querySelector('.scp-folio-sheet--work');

      // Base sheet 02 tucks slightly downward & back behind rising aqua folio (zero gap)
      if (getSec && procSheet) {
        gsap.to(getSec, {
          scale: isDesktop ? 0.96 : 0.985,
          y: isDesktop ? 36 : 16,
          opacity: isDesktop ? 0.45 : 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: procSheet,
            start: 'top 96%',
            end: 'top 25%',
            scrub: 0.35,
          },
        });
      }

      // Folio Sheet 03 expands cleanly from inset rounded edges
      if (procSheet) {
        if (isDesktop) {
          gsap.fromTo(
            procSheet,
            { clipPath: 'inset(0% 3% 0% 3% round 22px 22px 0px 0px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
              ease: 'none',
              scrollTrigger: {
                trigger: procSheet,
                start: 'top 96%',
                end: 'top 38%',
                scrub: 0.35,
              },
            }
          );
        }

        // Aqua folio itself tucks downward & back behind Work folio (zero gap)
        if (workSheet) {
          gsap.to(procSheet, {
            scale: isDesktop ? 0.965 : 0.985,
            y: isDesktop ? 34 : 14,
            opacity: isDesktop ? 0.5 : 0.75,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: workSheet,
              start: 'top 96%',
              end: 'top 28%',
              scrub: 0.35,
            },
          });
        }
      }

      // Work Folio unfolds flush from inset rounded edges
      if (workSheet && isDesktop) {
        gsap.fromTo(
          workSheet,
          { clipPath: 'inset(0% 3% 0% 3% round 22px 22px 0px 0px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: workSheet,
              start: 'top 96%',
              end: 'top 42%',
              scrub: 0.35,
            },
          }
        );
      }

      // Process cards settle flat from delicate architectural perspective tilt
      const steps = gsap.utils.toArray('.sd-process__step', rootEl);
      if (steps.length) {
        steps.forEach((step, idx) => {
          gsap.fromTo(
            step,
            {
              rotateX: isDesktop ? 8 : 0,
              y: isDesktop ? 28 + idx * 12 : 14,
            },
            {
              rotateX: 0,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: '.sd-process__grid',
                start: 'top 94%',
                end: 'top 42%',
                scrub: 0.45,
              },
            }
          );
        });
      }

      // Line-masked headings
      rootEl.querySelectorAll('.scp-line-inner').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 105 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section'),
              start: 'top 88%',
              end: 'top 52%',
              scrub: 0.35,
            },
          }
        );
      });

      // Work media counter-shift
      gsap.utils.toArray('.sd-project-card__img', rootEl).forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.sd-project-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }
  );
  return () => mm.revert();
}

/**
 * Registers Concept C: Split-Plane Parallax Shutter
 */
function registerConceptC(rootEl) {
  const mm = gsap.matchMedia(rootEl);
  mm.add(
    { isDesktop: '(min-width: 768px)', isMobile: '(max-width: 767px)' },
    (ctx) => {
      const { isDesktop } = ctx.conditions;
      const procSec = rootEl.querySelector('.sd-process');
      const workSec = rootEl.querySelector('.sd-projects');

      // Vertical shutter aperture on 03 & 04
      if (procSec) {
        gsap.fromTo(
          procSec,
          { clipPath: isDesktop ? 'inset(10% 0% 0% 0%)' : 'inset(6% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: procSec,
              start: 'top 96%',
              end: 'top 42%',
              scrub: 0.35,
            },
          }
        );
      }

      if (workSec) {
        gsap.fromTo(
          workSec,
          { clipPath: isDesktop ? 'inset(10% 0% 0% 0%)' : 'inset(6% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: workSec,
              start: 'top 96%',
              end: 'top 45%',
              scrub: 0.35,
            },
          }
        );
      }

      // Oversized background index numerals travel on a deeper slower plane
      gsap.utils.toArray('.scp-bg-num', rootEl).forEach((num) => {
        gsap.fromTo(
          num,
          { y: isDesktop ? -36 : -14 },
          {
            y: isDesktop ? 56 : 20,
            ease: 'none',
            scrollTrigger: {
              trigger: num.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Opposing split heading words glide smoothly toward center lock
      rootEl.querySelectorAll('.sd-section-head').forEach((head) => {
        const words = head.querySelectorAll('[data-split-word]');
        if (!words.length) return;
        const mid = (words.length - 1) / 2;
        words.forEach((word, i) => {
          const offset = isDesktop ? (i - mid) * 18 : (i - mid) * 6;
          gsap.fromTo(
            word,
            { x: offset },
            {
              x: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: head,
                start: 'top 92%',
                end: 'top 52%',
                scrub: 0.4,
              },
            }
          );
        });
      });

      // Calibrated 3-tier depth offset on 5 process cards (center card anchored, edges glide in)
      const steps = gsap.utils.toArray('.sd-process__step', rootEl);
      if (steps.length) {
        const tiers = isDesktop ? [46, 24, 6, 24, 46] : [16, 10, 4, 10, 16];
        steps.forEach((step, idx) => {
          gsap.fromTo(
            step,
            { y: tiers[idx % tiers.length] },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: '.sd-process__grid',
                start: 'top 94%',
                end: 'top 42%',
                scrub: 0.4,
              },
            }
          );
        });
      }

      // Sequential teal step bars
      const stepBars = gsap.utils.toArray('.scp-step-bar', rootEl);
      if (stepBars.length) {
        gsap.fromTo(
          stepBars,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.14,
            ease: 'none',
            scrollTrigger: {
              trigger: '.sd-process__grid',
              start: 'top 86%',
              end: 'bottom 58%',
              scrub: 0.35,
            },
          }
        );
      }

      // Work cards unmask with gentle scale settle on imagery
      gsap.utils.toArray('.sd-project-card__img', rootEl).forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.09, yPercent: -4 },
          {
            scale: 1.0,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.sd-project-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }
  );
  return () => mm.revert();
}

export default function SpatialConceptsPreview() {
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isFramed = params?.get('mode') === 'frame';

  const [conceptId, setConceptId] = useState(() => {
    const c = params?.get('concept');
    return c === 'B' || c === 'C' ? c : 'A';
  });
  const [viewportMode, setViewportMode] = useState('desktop');
  const [cleanView, setCleanView] = useState(false);
  const [activeSeam, setActiveSeam] = useState('get');

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const progressFillRef = useRef(null);

  const webContent = SERVICE_DETAIL_CONTENT['web-development'];
  const { whatYouGet, deliveryProcess, ourWork } = webContent;
  const benefitItems = whatYouGet?.items || [];
  const processSteps = deliveryProcess?.steps || [];
  const workItems = resolveWorkItems(ourWork?.items);
  const activeConcept = CONCEPTS.find((c) => c.id === conceptId) || CONCEPTS[0];

  useEffect(() => {
    setActiveSeam('get');
    if (viewportMode === 'desktop' || isFramed) {
      scrollToTop(true);
    }
  }, [conceptId, viewportMode, isFramed]);

  useEffect(() => {
    if (viewportMode !== 'desktop' && !isFramed) return undefined;
    const destroyLenis = initLenis();
    return () => destroyLenis?.();
  }, [viewportMode, isFramed]);

  useEffect(() => {
    if (viewportMode !== 'desktop' && !isFramed) return undefined;
    const rootEl = rootRef.current;
    const stageEl = stageRef.current;
    if (!rootEl || !stageEl) return undefined;

    let cleanupConcept = () => {};
    let metaCtx;

    const raf = window.requestAnimationFrame(() => {
      metaCtx = gsap.context(() => {
        [
          { sel: '.sd-get', key: 'get' },
          { sel: '.sd-process', key: 'process' },
          { sel: '.sd-projects', key: 'work' },
        ].forEach(({ sel, key }) => {
          const el = rootEl.querySelector(sel);
          if (!el) return;
          ScrollTrigger.create({
            trigger: el,
            start: 'top 58%',
            end: 'bottom 42%',
            onEnter: () => setActiveSeam(key),
            onEnterBack: () => setActiveSeam(key),
          });
        });

        if (progressFillRef.current) {
          gsap.fromTo(
            progressFillRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: stageEl,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
              },
            }
          );
        }
      }, rootEl);

      if (!prefersReducedMotion()) {
        if (conceptId === 'A') {
          cleanupConcept = registerConceptA(rootEl, stageEl);
        } else if (conceptId === 'B') {
          cleanupConcept = registerConceptB(rootEl);
        } else {
          cleanupConcept = registerConceptC(rootEl);
        }
      }

      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      metaCtx?.revert();
      cleanupConcept();
    };
  }, [conceptId, viewportMode, isFramed]);

  const frameUrl =
    typeof window !== 'undefined'
      ? `${window.location.pathname}?mode=frame&concept=${conceptId}`
      : '';

  return (
    <>
      {!isFramed && !cleanView && (
        <header className="scp-hud" aria-label="Transition concept switcher">
          <div className="scp-hud__group">
            <span className="scp-hud__brand">
              <span className="scp-hud__dot" aria-hidden="true" />
              3 Concepts
            </span>
            {CONCEPTS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`scp-hud__btn ${conceptId === c.id ? 'is-active' : ''}`}
                onClick={() => setConceptId(c.id)}
              >
                {c.short}
              </button>
            ))}
          </div>

          <div className="scp-hud__group">
            <button
              type="button"
              className={`scp-hud__btn scp-hud__btn--icon ${
                viewportMode === 'desktop' ? 'is-active' : ''
              }`}
              onClick={() => setViewportMode('desktop')}
              title="Desktop viewport"
            >
              <Monitor size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`scp-hud__btn scp-hud__btn--icon ${
                viewportMode === 'mobile' ? 'is-active' : ''
              }`}
              onClick={() => setViewportMode('mobile')}
              title="Mobile viewport (390px)"
            >
              <Smartphone size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="scp-hud__btn scp-hud__btn--icon"
              onClick={() => scrollToTop(false)}
              title="Replay from top"
            >
              <RotateCcw size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="scp-hud__btn scp-hud__btn--icon"
              onClick={() => setCleanView(true)}
              title="Hide controls"
            >
              <EyeOff size={13} aria-hidden="true" />
            </button>
          </div>
        </header>
      )}

      {!isFramed && cleanView && (
        <button
          type="button"
          className="scp-hud__restore"
          onClick={() => setCleanView(false)}
        >
          <Eye size={13} aria-hidden="true" />
          Controls
        </button>
      )}

      {!isFramed && viewportMode === 'mobile' ? (
        <div className="scp-frame-shell">
          <div className="scp-mobile-device">
            <iframe key={frameUrl} src={frameUrl} title="Mobile concept preview" />
          </div>
        </div>
      ) : (
        <div
          ref={rootRef}
          key={conceptId}
          className={`scp-shell scp-shell--${conceptId} ${isFramed ? 'scp-shell--framed' : ''}`}
        >
          {/* Compact Concept Framing Header */}
          <div className="scp-intro">
            <div className="container scp-intro__inner">
              <div>
                <span className="eyebrow eyebrow--amber">
                  concept {activeConcept.id} / web development sample
                </span>
                <h1 className="scp-intro__title">{activeConcept.title}</h1>
                <p className="scp-intro__desc">{activeConcept.summary}</p>
              </div>
              <div className="scp-intro__meta">
                <span>02 What You Get → 03 How We Deliver → 04 Our Work</span>
                <span className="scp-intro__cue">Scroll down &amp; back up ↓↑</span>
              </div>
            </div>
          </div>

          {/* Shared Transition Stage */}
          <main ref={stageRef} className="scp-stage">
            {/* 02 — What You Get */}
            <section
              className="sd-get"
              aria-labelledby="scp-get-heading"
            >
              <span className="scp-bg-num" aria-hidden="true">02</span>
              <div className="container sd-get__inner">
                <div className="sd-section-head">
                  <span className="eyebrow">02 / what you get</span>
                  <h2
                    id="scp-get-heading"
                    className="display-h2 sd-section-head__title"
                  >
                    {conceptId === 'C' ? (
                      <SplitHeadingWords text={whatYouGet?.heading || 'What you get'} />
                    ) : (
                      <span className="scp-line-mask">
                        <span className="scp-line-inner">
                          {whatYouGet?.heading || 'What you get'}
                        </span>
                      </span>
                    )}
                  </h2>
                  {whatYouGet?.intro && (
                    <p className="sd-section-head__sub">{whatYouGet.intro}</p>
                  )}
                </div>

                <ul className="sd-get__grid">
                  {benefitItems.map((item) => (
                    <li key={item.title} className="sd-get__item">
                      <div className="sd-get__head">
                        <Check size={17} className="sd-get__icon" aria-hidden="true" />
                        <h3 className="display-h3 sd-get__title">{item.title}</h3>
                      </div>
                      <p className="sd-get__desc">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 03 — How We Deliver */}
            <div className="scp-folio-sheet scp-folio-sheet--process">
              <section
                className="sd-process"
                aria-labelledby="scp-process-heading"
              >
                <div className="scp-axis-rule" aria-hidden="true" />
                <span className="scp-bg-num" aria-hidden="true">03</span>
                <div className="container sd-process__inner">
                  <div className="sd-section-head">
                    <span className="eyebrow">03 / how we deliver</span>
                    <h2
                      id="scp-process-heading"
                      className="display-h2 sd-section-head__title"
                    >
                      {conceptId === 'C' ? (
                        <SplitHeadingWords
                          text={deliveryProcess?.heading || 'How we deliver'}
                        />
                      ) : (
                        <span className="scp-line-mask">
                          <span className="scp-line-inner">
                            {deliveryProcess?.heading || 'How we deliver'}
                          </span>
                        </span>
                      )}
                    </h2>
                    {deliveryProcess?.intro && (
                      <p className="sd-section-head__sub">{deliveryProcess.intro}</p>
                    )}
                  </div>

                  <ol className="sd-process__grid">
                    {processSteps.map((item) => (
                      <li key={item.step} className="sd-process__step">
                        <div className="sd-process__meta">
                          <span className="tabular-num sd-process__num">{item.step}</span>
                          <span className="sd-process__timeline">{item.timeline}</span>
                          <span className="scp-step-bar" aria-hidden="true" />
                        </div>
                        <h3 className="display-h3 sd-process__title">{item.title}</h3>
                        <p className="sd-process__desc">{item.description}</p>
                      </li>
                    ))}
                  </ol>

                  {deliveryProcess?.note && (
                    <p className="sd-process__note">{deliveryProcess.note}</p>
                  )}
                </div>
              </section>
            </div>

            {/* 04 — Our Work */}
            <div className="scp-folio-sheet scp-folio-sheet--work">
              <section
                className="sd-projects"
                aria-labelledby="scp-work-heading"
              >
                <div className="scp-axis-rule" aria-hidden="true" />
                <span className="scp-bg-num" aria-hidden="true">04</span>
                <div className="container sd-projects__inner">
                  <div className="sd-section-head">
                    <span className="eyebrow eyebrow--amber">04 / our work</span>
                    <h2
                      id="scp-work-heading"
                      className="display-h2 sd-section-head__title"
                    >
                      {conceptId === 'C' ? (
                        <SplitHeadingWords
                          text={ourWork?.heading || 'Selected work and concepts'}
                        />
                      ) : (
                        <span className="scp-line-mask">
                          <span className="scp-line-inner">
                            {ourWork?.heading || 'Selected work and concepts'}
                          </span>
                        </span>
                      )}
                    </h2>
                    {ourWork?.intro && (
                      <p className="sd-section-head__sub">{ourWork.intro}</p>
                    )}
                  </div>

                  <div className="sd-projects__grid">
                    {workItems.map((project) => (
                      <article key={project.key} className="sd-project-card">
                        {project.thumbnail && (
                          <Link
                            to={`/work/${project.slug}`}
                            className="sd-project-card__media"
                            aria-label={`${project.ctaLabel}: ${project.title}`}
                          >
                            <MediaPicture
                              media={project.thumbnail}
                              sizes="(max-width: 767px) 92vw, 480px"
                              className="sd-project-card__img"
                            />
                          </Link>
                        )}
                        <div className="sd-project-card__body">
                          <div className="sd-project-card__meta">
                            <span
                              className={`sd-project-card__label${
                                project.isConcept
                                  ? ' sd-project-card__label--concept'
                                  : ''
                              }`}
                            >
                              {project.label}
                            </span>
                          </div>
                          <h3 className="display-h3 sd-project-card__title">
                            {project.title}
                          </h3>
                          <p className="sd-project-card__summary">{project.summary}</p>
                          {project.highlights.length > 0 && (
                            <ul className="sd-project-card__tags" aria-label="Focus areas">
                              {project.highlights.map((tag) => (
                                <li key={tag} className="sd-tech-tag">
                                  {tag}
                                </li>
                              ))}
                            </ul>
                          )}
                          <Link
                            to={`/work/${project.slug}`}
                            className="sd-project-card__link"
                          >
                            <span>{project.ctaLabel}</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </main>

          <div className="scp-end-cushion">
            <div className="container">
              End of sample sequence — switch between A, B, and C above to compare.
            </div>
          </div>
        </div>
      )}

      {!isFramed && !cleanView && viewportMode === 'desktop' && (
        <div className="scp-pill" aria-live="polite">
          <span className="scp-pill__tag">{activeConcept.short}</span>
          <span className="scp-pill__text">
            {activeConcept.seams[activeSeam] || activeConcept.seams.get}
          </span>
          <span className="scp-pill__track" aria-hidden="true">
            <span ref={progressFillRef} className="scp-pill__fill" />
          </span>
        </div>
      )}
    </>
  );
}
