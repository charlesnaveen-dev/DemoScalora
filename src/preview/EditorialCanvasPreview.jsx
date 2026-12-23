import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Monitor,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import ServiceHero from '../pages/ServiceDetail/ServiceHero';
import MediaPicture from '../components/work/MediaPicture';
import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';
import { conceptProjects, servicesData } from '../data/siteData';
import { projects } from '../data/projects';
import {
  initLenis,
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
  scrollToTop,
} from '../utils/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICE_LABELS = {
  'web-development': 'Web Dev',
  'application-development': 'App Dev',
  'software-development': 'Software',
  'business-automation': 'Automation',
  'ai-solutions': 'AI',
  'digital-growth': 'Growth',
};

const SEAM_STATUS = {
  hero: {
    tag: 'Hero',
    detail: 'Only layered artwork drifts · headline subtly recedes on scroll',
  },
  offer: {
    tag: 'Hero → 01 Offer',
    detail: '#FAFAF8 canvas · hairline draw + descender-safe heading mask',
  },
  get: {
    tag: '01 Offer → 02 Get',
    detail: 'Canvas shifts #FAFAF8 → #FFFFFF · deliverable rails draw in order',
  },
  process: {
    tag: '02 Get → 03 Process',
    detail: 'Canvas floods to #E9FAF8 · teal timeline rails sweep 01 → 05',
  },
  work: {
    tag: '03 Process → 04 Work',
    detail: 'Canvas returns to #FFFFFF · subtle media counter-shift inside frames',
  },
  faq: {
    tag: '04 Work → 05 FAQ',
    detail: 'Sticky editorial intro · zero competing fades on accordion rows',
  },
  cta: {
    tag: '05 FAQ → CTA → Footer',
    detail: 'Clean architectural #0E1116 close · shutter heading + Footer wordmark',
  },
};

function resolveWorkShowcase(workConfig = []) {
  return workConfig
    .map((entry) => {
      if (entry.source === 'project') {
        const match = projects.find((item) => item.slug === entry.slug);
        if (!match) return null;
        const isConcept =
          entry.isConcept ??
          (match.projectType === 'Concept Project' ||
            /concept/i.test(match.classification || ''));
        return {
          key: `project-${match.slug}`,
          slug: match.slug,
          title: match.title,
          label: entry.label || match.projectType || match.classification,
          summary: entry.summary || match.cardDescription || match.shortDescription,
          highlights: entry.highlights || [],
          thumbnail: match.thumbnail || null,
          isConcept,
          ctaLabel: isConcept ? 'View Concept' : 'View Project',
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
 * Current production baseline (mirrors src/utils/motion.js exactly)
 * for direct, honest side-by-side comparison.
 */
function registerCurrentBaseline(rootEl) {
  if (!rootEl || prefersReducedMotion()) return () => {};
  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-current-reveal]', rootEl).forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 24,
        duration: 0.72,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    gsap.utils.toArray('[data-current-group]', rootEl).forEach((group) => {
      const items = gsap.utils.toArray('[data-current-item]', group);
      if (!items.length) return;
      gsap.from(items, {
        opacity: 0,
        y: 24,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: group, start: 'top 90%', once: true },
      });
    });
  }, rootEl);
  return () => ctx.revert();
}

/**
 * OPTION 4 — SCROLL-DRIVEN EDITORIAL CANVAS
 * Restrained, durable, high-craft motion system:
 * 1. Continuous living canvas colour (#FAFAF8 → #FFFFFF → #E9FAF8 → #FFFFFF)
 * 2. Hero-only layered depth parallax (where layered artwork actually exists)
 * 3. Tight, descender-safe horizontal line-mask reveals on h2 headings only
 * 4. Meaningful structural progress (hairlines + 01→05 teal timeline rails)
 * 5. Subtle media counter-shift inside existing overflow:hidden frames
 * 6. Sticky FAQ intro with zero competing row animations
 * 7. Clean architectural transition into #0E1116 CTA + Footer wordmark
 */
function registerOption4EditorialCanvas(rootEl, canvasEl, onSeamChange, progressFillEl) {
  if (!rootEl || !canvasEl) return () => {};

  const reduced = prefersReducedMotion();
  const mm = gsap.matchMedia(rootEl);

  const metaCtx = gsap.context(() => {
    [
      { sel: '.sd-hero', key: 'hero' },
      { sel: '.sd-offer', key: 'offer' },
      { sel: '.sd-get', key: 'get' },
      { sel: '.sd-process', key: 'process' },
      { sel: '.sd-projects', key: 'work' },
      { sel: '.sd-faq', key: 'faq' },
      { sel: '.sd-cta', key: 'cta' },
    ].forEach(({ sel, key }) => {
      const el = rootEl.querySelector(sel);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 58%',
        end: 'bottom 42%',
        onEnter: () => onSeamChange(key),
        onEnterBack: () => onSeamChange(key),
      });
    });

    if (progressFillEl) {
      gsap.fromTo(
        progressFillEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: canvasEl,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }
  }, rootEl);

  if (reduced) {
    return () => {
      metaCtx.revert();
      mm.revert();
    };
  }

  mm.add(
    {
      isDesktop: '(min-width: 768px)',
      isMobile: '(max-width: 767px)',
    },
    (context) => {
      const { isDesktop } = context.conditions;

      const offer = rootEl.querySelector('.sd-offer');
      const getSec = rootEl.querySelector('.sd-get');
      const procSec = rootEl.querySelector('.sd-process');
      const workSec = rootEl.querySelector('.sd-projects');
      const ctaSec = rootEl.querySelector('.sd-cta');

      // ------------------------------------------------------------------
      // 1. CONTINUOUS LIVING CANVAS COLOUR (300FeetOut-inspired fluidity)
      // ------------------------------------------------------------------
      if (getSec) {
        gsap.fromTo(
          canvasEl,
          { backgroundColor: '#FAFAF8' },
          {
            backgroundColor: '#FFFFFF',
            ease: 'none',
            scrollTrigger: {
              trigger: getSec,
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.4,
            },
          }
        );
      }

      if (procSec) {
        gsap.fromTo(
          canvasEl,
          { backgroundColor: '#FFFFFF' },
          {
            backgroundColor: '#E9FAF8',
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: procSec,
              start: 'top 92%',
              end: 'top 38%',
              scrub: 0.45,
            },
          }
        );
      }

      if (workSec) {
        gsap.fromTo(
          canvasEl,
          { backgroundColor: '#E9FAF8' },
          {
            backgroundColor: '#FFFFFF',
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: workSec,
              start: 'top 92%',
              end: 'top 38%',
              scrub: 0.45,
            },
          }
        );
      }

      // ------------------------------------------------------------------
      // 2. HERO-ONLY LAYERED DEPTH PARALLAX (the one section with artwork)
      // ------------------------------------------------------------------
      const hero = rootEl.querySelector('.sd-hero');
      const heroContent = rootEl.querySelector('.sd-hero__content');
      const heroShapes = gsap.utils.toArray('.sd-hero__shape-pos', rootEl);

      if (hero && heroContent) {
        gsap.to(heroContent, {
          y: isDesktop ? 42 : 18,
          scale: isDesktop ? 0.968 : 0.988,
          opacity: isDesktop ? 0.35 : 0.65,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (hero && isDesktop && heroShapes.length) {
        const drifts = [30, 48, 22];
        heroShapes.forEach((shape, idx) => {
          gsap.to(shape, {
            y: drifts[idx % drifts.length],
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }

      // ------------------------------------------------------------------
      // 3. TIGHT DESCENDER-SAFE HEADING LINE MASKS (h2 only, never body)
      // ------------------------------------------------------------------
      gsap.utils.toArray('.ecp-h-inner', rootEl).forEach((headingInner) => {
        const section = headingInner.closest('section');
        if (!section) return;
        const isCta = section.classList.contains('sd-cta');
        gsap.fromTo(
          headingInner,
          { yPercent: 105 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: isCta ? 'top 94%' : 'top 88%',
              end: isCta ? 'top 68%' : 'top 56%',
              scrub: 0.35,
            },
          }
        );
      });

      // ------------------------------------------------------------------
      // 4. SCRUBBED STRUCTURAL HAIRLINES & TIMELINE RAILS
      // ------------------------------------------------------------------
      gsap.utils.toArray('.ecp-rule', rootEl).forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rule.parentElement,
              start: 'top 94%',
              end: 'top 56%',
              scrub: true,
            },
          }
        );
      });

      // 02 What You Get — deliverable top rules draw across reading order
      const getRails = gsap.utils.toArray('.ecp-get-rail', rootEl);
      if (getRails.length) {
        gsap.fromTo(
          getRails,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.sd-get__grid',
              start: 'top 90%',
              end: 'top 44%',
              scrub: 0.35,
            },
          }
        );
      }

      // 03 How We Deliver — sequential teal timeline rails (01 → 05)
      const stepRails = gsap.utils.toArray('.ecp-step-rail', rootEl);
      if (stepRails.length) {
        gsap.fromTo(
          stepRails,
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

      // Subtle vertical baseline settle on 01 Offer intro only (keeps reading calm)
      const offerIntro = offer?.querySelector('.sd-offer__intro');
      if (offerIntro && isDesktop) {
        gsap.fromTo(
          offerIntro,
          { y: 18 },
          {
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: offer,
              start: 'top 88%',
              end: 'top 52%',
              scrub: 0.4,
            },
          }
        );
      }

      // ------------------------------------------------------------------
      // 5. 04 OUR WORK — RESTRAINED MEDIA COUNTER-SHIFT INSIDE FRAMES
      // ------------------------------------------------------------------
      gsap.utils.toArray('.sd-project-card__img', rootEl).forEach((img) => {
        const card = img.closest('.sd-project-card');
        if (!card) return;
        gsap.fromTo(
          img,
          { yPercent: isDesktop ? -5 : -2.5, scale: isDesktop ? 1.07 : 1.04 },
          {
            yPercent: isDesktop ? 5 : 2.5,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // ------------------------------------------------------------------
      // 6. CLEAN ARCHITECTURAL CTA → FOOTER HANDOFF (#0E1116)
      // ------------------------------------------------------------------
      const ctaRule = rootEl.querySelector('.ecp-cta-rule');
      if (ctaRule && ctaSec) {
        gsap.fromTo(
          ctaRule,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: ctaSec,
              start: 'top 95%',
              end: 'top 64%',
              scrub: true,
            },
          }
        );
      }

      const footerRule = rootEl.querySelector('.ecp-footer-rule');
      if (footerRule) {
        gsap.fromTo(
          footerRule,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.site-footer',
              start: 'top 96%',
              end: 'top 68%',
              scrub: true,
            },
          }
        );
      }

      const wordmark = rootEl.querySelector('.site-footer__oversized-wordmark');
      if (wordmark && isDesktop) {
        gsap.fromTo(
          wordmark,
          { y: 24, opacity: 0.7 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.site-footer',
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }
    }
  );

  return () => {
    metaCtx.revert();
    mm.revert();
  };
}

function PreviewFooter() {
  return (
    <footer className="site-footer" aria-label="Footer preview">
      <div className="ecp-footer-rule" aria-hidden="true" />
      <div className="container site-footer__inner">
        <div className="site-footer__status-bar">
          <span className="site-footer__studio-tag">scalarow — build · automate · grow</span>
          <span className="site-footer__availability">
            <span className="site-footer__availability-dot" aria-hidden="true" />
            seamless #0E1116 dark canvas continuation
          </span>
        </div>
        <div className="site-footer__bottom">
          <span className="site-footer__copyright">© 2026 SCALAROW</span>
          <button
            type="button"
            className="site-footer__top-btn"
            onClick={() => scrollToTop(false)}
          >
            Back to top
          </button>
        </div>
      </div>
      <div className="site-footer__wordmark-wrap" aria-hidden="true">
        <span className="site-footer__oversized-wordmark">scalarow</span>
      </div>
    </footer>
  );
}

export default function EditorialCanvasPreview() {
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isFramed = params?.get('mode') === 'frame';

  const [selectedSlug, setSelectedSlug] = useState(
    () => params?.get('service') || 'web-development'
  );
  const [motionMode, setMotionMode] = useState(() =>
    params?.get('motion') === 'current' ? 'current' : 'editorial'
  );
  const [viewportMode, setViewportMode] = useState('desktop');
  const [cleanView, setCleanView] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeSeam, setActiveSeam] = useState('hero');

  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const progressFillRef = useRef(null);

  const service =
    servicesData.find((item) => item.slug === selectedSlug) || servicesData[0];
  const detailContent = SERVICE_DETAIL_CONTENT[service.slug];

  useEffect(() => {
    setOpenFaqIndex(0);
    setActiveSeam('hero');
    if (viewportMode === 'desktop' || isFramed) {
      scrollToTop(true);
    }
  }, [selectedSlug, viewportMode, isFramed]);

  useEffect(() => {
    if (viewportMode !== 'desktop' && !isFramed) return undefined;
    const destroyLenis = initLenis();
    return () => destroyLenis?.();
  }, [viewportMode, isFramed]);

  useEffect(() => {
    if (viewportMode !== 'desktop' && !isFramed) return undefined;
    const rootEl = rootRef.current;
    const canvasEl = canvasRef.current;
    if (!rootEl || !canvasEl) return undefined;

    let cleanup = () => {};
    const raf = window.requestAnimationFrame(() => {
      cleanup =
        motionMode === 'editorial'
          ? registerOption4EditorialCanvas(
              rootEl,
              canvasEl,
              setActiveSeam,
              progressFillRef.current
            )
          : registerCurrentBaseline(rootEl);
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      cleanup();
    };
  }, [selectedSlug, motionMode, viewportMode, isFramed]);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
    window.requestAnimationFrame(() => {
      scheduleScrollTriggerRefresh();
    });
  };

  const { whatWeOffer, whatYouGet, deliveryProcess, ourWork, faqs, cta } =
    detailContent;
  const workItems = resolveWorkShowcase(ourWork?.items);
  const offerItems = whatWeOffer?.items || [];
  const benefitItems = whatYouGet?.items || [];
  const processSteps = deliveryProcess?.steps || [];
  const faqItems = faqs || [];
  const seamInfo = SEAM_STATUS[activeSeam] || SEAM_STATUS.hero;

  const frameUrl =
    typeof window !== 'undefined'
      ? `${window.location.pathname}?mode=frame&service=${selectedSlug}&motion=${motionMode}`
      : '';

  return (
    <>
      {!isFramed && !cleanView && (
        <header className="ecp-hud" aria-label="Option 4 preview controls">
          <div className="ecp-hud__group">
            <span className="ecp-hud__brand">
              <span className="ecp-hud__dot" aria-hidden="true" />
              Option 4
            </span>
            {servicesData.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`ecp-hud__btn ${selectedSlug === item.slug ? 'is-active' : ''}`}
                onClick={() => setSelectedSlug(item.slug)}
              >
                {SERVICE_LABELS[item.slug] || item.title}
              </button>
            ))}
          </div>

          <div className="ecp-hud__group">
            <button
              type="button"
              className={`ecp-hud__btn ecp-hud__btn--mode ${
                motionMode === 'editorial' ? 'is-active' : ''
              }`}
              onClick={() => setMotionMode('editorial')}
            >
              Option 4 · Canvas
            </button>
            <button
              type="button"
              className={`ecp-hud__btn ecp-hud__btn--mode ${
                motionMode === 'current' ? 'is-active' : ''
              }`}
              onClick={() => setMotionMode('current')}
            >
              Current Production
            </button>
            <button
              type="button"
              className={`ecp-hud__btn ecp-hud__btn--icon ${
                viewportMode === 'desktop' ? 'is-active' : ''
              }`}
              onClick={() => setViewportMode('desktop')}
              title="Desktop viewport"
            >
              <Monitor size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`ecp-hud__btn ecp-hud__btn--icon ${
                viewportMode === 'mobile' ? 'is-active' : ''
              }`}
              onClick={() => setViewportMode('mobile')}
              title="Mobile viewport (390px)"
            >
              <Smartphone size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="ecp-hud__btn ecp-hud__btn--icon"
              onClick={() => scrollToTop(false)}
              title="Scroll back to top"
            >
              <RotateCcw size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="ecp-hud__btn ecp-hud__btn--icon"
              onClick={() => setCleanView(true)}
              title="Hide HUD"
            >
              <EyeOff size={13} aria-hidden="true" />
            </button>
          </div>
        </header>
      )}

      {!isFramed && cleanView && (
        <button
          type="button"
          className="ecp-hud__restore"
          onClick={() => setCleanView(false)}
        >
          <Eye size={13} aria-hidden="true" />
          Controls
        </button>
      )}

      {!isFramed && viewportMode === 'mobile' ? (
        <div className="ecp-frame-shell">
          <div className="ecp-mobile-device">
            <iframe key={frameUrl} src={frameUrl} title="Mobile Option 4 preview" />
          </div>
        </div>
      ) : (
        <div
          ref={rootRef}
          key={`${service.slug}-${motionMode}`}
          className={`ecp-root ecp-root--${motionMode} ${isFramed ? 'ecp-root--framed' : ''}`}
        >
          <main ref={canvasRef} className="ecp-canvas">
            {/* Hero — only section with layered artwork parallax */}
            <ServiceHero service={service} detailContent={detailContent} />

            {/* 01 — What We Offer */}
            <section
              id="what-we-offer"
              className="sd-offer"
              aria-labelledby={`ecp-offer-heading-${service.slug}`}
            >
              <div className="ecp-rule" aria-hidden="true" />
              <div className="container">
                <header className="sd-offer__header">
                  <div className="sd-offer__head-lead">
                    <span className="eyebrow">01 / what we offer</span>
                    <h2 id={`ecp-offer-heading-${service.slug}`} className="sd-offer__heading">
                      <span className="ecp-h-mask">
                        <span className="ecp-h-inner">What We Offer</span>
                      </span>
                    </h2>
                  </div>
                  {whatWeOffer?.introduction && (
                    <p className="sd-offer__intro">{whatWeOffer.introduction}</p>
                  )}
                </header>

                {offerItems.length > 0 && (
                  <div className="sd-offer__grid">
                    {offerItems.map((item) => (
                      <article key={item.id} className="sd-offer__item">
                        <h3 className="sd-offer__item-title">{item.title}</h3>
                        <p className="sd-offer__item-desc">{item.description}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* 02 — What You Get */}
            <section
              id="service-deliverables"
              className="sd-get"
              aria-labelledby={`ecp-get-heading-${service.slug}`}
            >
              <div className="ecp-rule" aria-hidden="true" />
              <div className="container">
                <div className="sd-section-head" data-current-reveal>
                  <span className="eyebrow">02 / what you get</span>
                  <h2
                    id={`ecp-get-heading-${service.slug}`}
                    className="display-h2 sd-section-head__title"
                  >
                    <span className="ecp-h-mask">
                      <span className="ecp-h-inner">
                        {whatYouGet?.heading || 'What you get'}
                      </span>
                    </span>
                  </h2>
                  {whatYouGet?.intro && (
                    <p className="sd-section-head__sub">{whatYouGet.intro}</p>
                  )}
                </div>

                <ul className="sd-get__grid" data-current-group>
                  {benefitItems.map((item) => (
                    <li key={item.title} className="sd-get__item" data-current-item>
                      <span className="ecp-get-rail" aria-hidden="true" />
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
            <section
              id="how-we-deliver"
              className="sd-process"
              aria-labelledby={`ecp-process-heading-${service.slug}`}
            >
              <div className="ecp-rule" aria-hidden="true" />
              <div className="container">
                <div className="sd-section-head" data-current-reveal>
                  <span className="eyebrow">03 / how we deliver</span>
                  <h2
                    id={`ecp-process-heading-${service.slug}`}
                    className="display-h2 sd-section-head__title"
                  >
                    <span className="ecp-h-mask">
                      <span className="ecp-h-inner">
                        {deliveryProcess?.heading || 'How we deliver'}
                      </span>
                    </span>
                  </h2>
                  {deliveryProcess?.intro && (
                    <p className="sd-section-head__sub">{deliveryProcess.intro}</p>
                  )}
                </div>

                <ol className="sd-process__grid" data-current-group>
                  {processSteps.map((item) => (
                    <li key={item.step} className="sd-process__step" data-current-item>
                      <div className="sd-process__meta">
                        <span className="tabular-num sd-process__num">{item.step}</span>
                        <span className="sd-process__timeline">{item.timeline}</span>
                        <span className="ecp-step-rail" aria-hidden="true" />
                      </div>
                      <h3 className="display-h3 sd-process__title">{item.title}</h3>
                      <p className="sd-process__desc">{item.description}</p>
                    </li>
                  ))}
                </ol>

                {deliveryProcess?.note && (
                  <p className="sd-process__note" data-current-reveal>
                    {deliveryProcess.note}
                  </p>
                )}
              </div>
            </section>

            {/* 04 — Our Work */}
            {workItems.length > 0 && (
              <section
                id="service-work"
                className="sd-projects"
                aria-labelledby={`ecp-work-heading-${service.slug}`}
              >
                <div className="ecp-rule" aria-hidden="true" />
                <div className="container">
                  <div className="sd-section-head" data-current-reveal>
                    <span className="eyebrow eyebrow--amber">04 / our work</span>
                    <h2
                      id={`ecp-work-heading-${service.slug}`}
                      className="display-h2 sd-section-head__title"
                    >
                      <span className="ecp-h-mask">
                        <span className="ecp-h-inner">
                          {ourWork?.heading || 'Selected work and concepts'}
                        </span>
                      </span>
                    </h2>
                    {ourWork?.intro && (
                      <p className="sd-section-head__sub">{ourWork.intro}</p>
                    )}
                  </div>

                  <div
                    className={`sd-projects__grid${
                      workItems.length === 1 ? ' sd-projects__grid--single' : ''
                    }`}
                    data-current-group
                  >
                    {workItems.map((project) => (
                      <article
                        key={project.key}
                        className="sd-project-card"
                        data-current-item
                      >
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
            )}

            {/* 05 — FAQ (sticky left intro, zero competing fades on rows) */}
            <section
              id="service-faq"
              className="sd-faq"
              aria-labelledby={`ecp-faq-heading-${service.slug}`}
            >
              <div className="ecp-rule" aria-hidden="true" />
              <div className="container sd-faq__grid">
                <div className="sd-faq__intro" data-current-reveal>
                  <span className="eyebrow">05 / frequently asked questions</span>
                  <h2
                    id={`ecp-faq-heading-${service.slug}`}
                    className="display-h2 sd-section-head__title"
                  >
                    <span className="ecp-h-mask">
                      <span className="ecp-h-inner">Common questions</span>
                    </span>
                  </h2>
                  <p className="sd-faq__sub">
                    Clear answers on what is included, pricing, timelines, and support.
                  </p>
                </div>

                <div className="sd-faq__list" data-current-reveal>
                  {faqItems.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    const btnId = `ecp-faq-btn-${service.slug}-${idx}`;
                    const panelId = `ecp-faq-panel-${service.slug}-${idx}`;

                    return (
                      <div
                        key={item.question}
                        className={`sd-faq__item ${isOpen ? 'is-open' : ''}`}
                      >
                        <h3 className="sd-faq__q-wrap">
                          <button
                            type="button"
                            id={btnId}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="sd-faq__trigger"
                            onClick={() => toggleFaq(idx)}
                          >
                            <span className="sd-faq__question">{item.question}</span>
                            <ChevronDown
                              size={18}
                              className="sd-faq__chevron"
                              aria-hidden="true"
                            />
                          </button>
                        </h3>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          hidden={!isOpen}
                          className="sd-faq__panel"
                        >
                          <p className="sd-faq__answer">{item.answer}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </main>

          {/* Final CTA + Seamless Footer (#0E1116) */}
          <section className="sd-cta" aria-labelledby={`ecp-cta-heading-${service.slug}`}>
            <div className="ecp-cta-rule" aria-hidden="true" />
            <div className="container sd-cta__inner" data-current-reveal>
              <div className="sd-cta__copy">
                <h2
                  id={`ecp-cta-heading-${service.slug}`}
                  className="display-h2 sd-cta__title"
                >
                  <span className="ecp-h-mask">
                    <span className="ecp-h-inner">
                      {cta?.headline ||
                        `Ready to discuss your ${service.title.toLowerCase()} project?`}
                    </span>
                  </span>
                </h2>
                {cta?.description && <p className="sd-cta__desc">{cta.description}</p>}
              </div>
              <div className="sd-cta__actions">
                <Link to="/contact" className="btn btn--primary">
                  <span>{cta?.primaryLabel || 'Start a Conversation'}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/work" className="btn btn--outline-dark">
                  View Our Work
                </Link>
              </div>
            </div>
          </section>

          <PreviewFooter />
        </div>
      )}

      {!isFramed && !cleanView && viewportMode === 'desktop' && motionMode === 'editorial' && (
        <div className="ecp-pill" aria-live="polite">
          <span className="ecp-pill__tag">{seamInfo.tag}</span>
          <span className="ecp-pill__detail">{seamInfo.detail}</span>
          <span className="ecp-pill__track" aria-hidden="true">
            <span ref={progressFillRef} className="ecp-pill__fill" />
          </span>
        </div>
      )}
    </>
  );
}
