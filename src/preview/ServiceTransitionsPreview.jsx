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

const SERVICE_SHORT_LABELS = {
  'web-development': 'Web Dev',
  'application-development': 'App Dev',
  'software-development': 'Software',
  'business-automation': 'Automation',
  'ai-solutions': 'AI',
  'digital-growth': 'Growth',
};

const SEAM_DESCRIPTIONS = {
  hero: {
    tag: 'Hero',
    detail: 'Background plane · scroll-linked depth recession & shape counter-drift',
  },
  offer: {
    tag: 'Hero → 01 Offer',
    detail: 'Sheet rises over receding hero · typographic shutter & column counter-shift',
  },
  get: {
    tag: '01 Offer → 02 Get',
    detail: 'Inset white aperture expands flush · scrubbed hairline sequence',
  },
  process: {
    tag: '02 Get → 03 Process',
    detail: 'Expanding #E9FAF8 studio plane · 5 cards level onto a rail on scroll',
  },
  work: {
    tag: '03 Process → 04 Work',
    detail: 'Aqua plane recedes · masked card apertures & subtle image counter-shift',
  },
  faq: {
    tag: '04 Work → 05 FAQ',
    detail: 'Scrubbed hairline shift · sticky anchor + calibrated row rhythm',
  },
  cta: {
    tag: '05 FAQ → CTA → Footer',
    detail: 'Obsidian monolith expands flush · shutter headline into Footer wordmark',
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
 * Current production baseline (src/utils/motion.js) for honest side-by-side contrast.
 */
function registerBaselineTransitions(rootEl) {
  if (!rootEl || prefersReducedMotion()) return () => {};
  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-baseline-reveal]', rootEl).forEach((el) => {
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
    gsap.utils.toArray('[data-baseline-group]', rootEl).forEach((group) => {
      const items = gsap.utils.toArray('[data-baseline-item]', group);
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
 * Previous v1 triggered approach (kept only so the user can feel the leap to v2).
 */
function registerTriggeredV1(rootEl) {
  if (!rootEl || prefersReducedMotion()) return () => {};
  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-baseline-reveal]', rootEl).forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 18,
        duration: 0.62,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          toggleActions: 'play none none reverse',
        },
      });
    });
    gsap.utils.toArray('[data-baseline-group]', rootEl).forEach((group) => {
      const items = gsap.utils.toArray('[data-baseline-item]', group);
      if (!items.length) return;
      gsap.from(items, {
        opacity: 0,
        y: 18,
        duration: 0.58,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          toggleActions: 'play none none reverse',
        },
      });
    });
  }, rootEl);
  return () => ctx.revert();
}

/**
 * V2 — SPATIAL EDITORIAL CONTINUITY
 * Scroll-linked, layered, mask-driven motion architecture:
 * - Zero generic fade-up / slide-up pop-ins
 * - Zero scroll-jacking, pinning, blur, or full-screen wipes
 * - Continuous scrubbed motion synced in both scroll directions
 * - Adaptive across all 6 Scalarow service pages (1, 2, or 3 work cards)
 * - Lightweight mobile profile via gsap.matchMedia()
 */
function registerSpatialEditorialV2(rootEl, onSeamChange, progressFillEl) {
  if (!rootEl) return () => {};
  const reduced = prefersReducedMotion();
  const mm = gsap.matchMedia(rootEl);

  // Live seam tracker + scroll progress rail
  const metaCtx = gsap.context(() => {
    const seamMap = [
      { sel: '.sd-hero', key: 'hero' },
      { sel: '.sd-offer', key: 'offer' },
      { sel: '.sd-get', key: 'get' },
      { sel: '.sd-process', key: 'process' },
      { sel: '.sd-projects', key: 'work' },
      { sel: '.sd-faq', key: 'faq' },
      { sel: '.sd-cta', key: 'cta' },
    ];
    seamMap.forEach(({ sel, key }) => {
      const el = rootEl.querySelector(sel);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 56%',
        end: 'bottom 44%',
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
            trigger: rootEl,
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

      // ==================================================================
      // SEAM 1: HERO → 01 WHAT WE OFFER
      // Outgoing Hero recedes as a calm depth plane; Offer sheet glides up
      // with typographic shutter mask & subtle column counter-shift.
      // ==================================================================
      const hero = rootEl.querySelector('.sd-hero');
      const heroContent = rootEl.querySelector('.sd-hero__content');
      const heroShapes = gsap.utils.toArray('.sd-hero__shape-pos', rootEl);
      const offer = rootEl.querySelector('.sd-offer');

      if (hero && heroContent) {
        gsap.to(heroContent, {
          y: isDesktop ? 56 : 24,
          scale: isDesktop ? 0.96 : 0.985,
          opacity: isDesktop ? 0.25 : 0.55,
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
        const drifts = [34, 52, 26];
        heroShapes.forEach((shape, idx) => {
          gsap.to(shape, {
            y: drifts[idx % drifts.length],
            rotate: idx % 2 === 0 ? 4 : -4,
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

      if (offer) {
        const offerRule = offer.querySelector('.stp-offer-rule');
        if (offerRule) {
          gsap.fromTo(
            offerRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: offer,
                start: 'top 96%',
                end: 'top 52%',
                scrub: true,
              },
            }
          );
        }

        // Crisp typographic clip-path shutter on heading & intro (no fade)
        const offerHeading = offer.querySelector('.sd-offer__heading');
        if (offerHeading) {
          gsap.fromTo(
            offerHeading,
            { clipPath: 'inset(0% 0% 100% 0%)', y: isDesktop ? 16 : 10 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: offer,
                start: 'top 92%',
                end: 'top 58%',
                scrub: 0.4,
              },
            }
          );
        }

        const offerIntro = offer.querySelector('.sd-offer__intro');
        if (offerIntro) {
          gsap.fromTo(
            offerIntro,
            { y: isDesktop ? 26 : 14, opacity: 0.35 },
            {
              y: 0,
              opacity: 1,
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

        // Spatial column counter-shift on 2-column grid (right column trails subtly & locks flush)
        const offerItems = gsap.utils.toArray('.sd-offer__item', offer);
        if (isDesktop && offerItems.length) {
          offerItems.forEach((item, idx) => {
            const isRightCol = idx % 2 === 1;
            gsap.fromTo(
              item,
              { y: isRightCol ? 38 : 16 },
              {
                y: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: item,
                  start: 'top 96%',
                  end: 'top 60%',
                  scrub: 0.45,
                },
              }
            );
          });
        }
      }

      // ==================================================================
      // SEAM 2: 01 WHAT WE OFFER → 02 WHAT YOU GET
      // Inset white editorial sheet physically expands flush to edges via
      // scrubbed clip-path aperture + horizontal eyebrow wipe & rule draws.
      // ==================================================================
      const getHost = rootEl.querySelector('.stp-get-host');
      const getSection = rootEl.querySelector('.sd-get');
      if (getHost && getSection) {
        if (isDesktop) {
          gsap.fromTo(
            getSection,
            {
              clipPath: 'inset(0% 3.5% 0% 3.5% round 20px 20px 0px 0px)',
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
              ease: 'none',
              scrollTrigger: {
                trigger: getHost,
                start: 'top 96%',
                end: 'top 38%',
                scrub: 0.35,
              },
            }
          );
        }

        const getEyebrow = getSection.querySelector('.eyebrow');
        if (getEyebrow) {
          gsap.fromTo(
            getEyebrow,
            { clipPath: 'inset(0% 100% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: getSection,
                start: 'top 86%',
                end: 'top 58%',
                scrub: 0.4,
              },
            }
          );
        }

        const getHeading = getSection.querySelector('.sd-section-head__title');
        if (getHeading) {
          gsap.fromTo(
            getHeading,
            { clipPath: 'inset(0% 0% 100% 0%)', y: isDesktop ? 16 : 8 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: getSection,
                start: 'top 86%',
                end: 'top 54%',
                scrub: 0.4,
              },
            }
          );
        }

        // Scrubbed hairline rules draw across reading order (text stays sharp)
        const getItems = gsap.utils.toArray('.sd-get__item', getSection);
        const getBars = gsap.utils.toArray('.stp-get-bar', getSection);
        if (getBars.length) {
          gsap.fromTo(
            getBars,
            { scaleX: 0 },
            {
              scaleX: 1,
              stagger: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: '.sd-get__grid',
                start: 'top 92%',
                end: 'top 42%',
                scrub: 0.35,
              },
            }
          );
        }
        if (isDesktop && getItems.length) {
          getItems.forEach((item, idx) => {
            const colOffset = (idx % 3) * 14;
            gsap.fromTo(
              item,
              { y: 14 + colOffset },
              {
                y: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: '.sd-get__grid',
                  start: 'top 94%',
                  end: 'top 48%',
                  scrub: 0.45,
                },
              }
            );
          });
        }
      }

      // ==================================================================
      // SEAM 3: 02 WHAT YOU GET → 03 HOW WE DELIVER
      // Aqua studio plane expands out from margin frame, then gently recedes
      // as 04 Our Work approaches. 5 steps physically LEVEL onto one rail
      // with continuous scrubbed teal progress bars (01 → 05).
      // ==================================================================
      const processHost = rootEl.querySelector('.stp-process-host');
      const processSection = rootEl.querySelector('.sd-process');
      if (processHost && processSection) {
        if (isDesktop) {
          const entryTl = gsap.timeline({
            scrollTrigger: {
              trigger: processHost,
              start: 'top 96%',
              end: 'top 30%',
              scrub: 0.35,
            },
          });
          entryTl.fromTo(
            processSection,
            { clipPath: 'inset(1.5% 4% 0% 4% round 22px 22px 0px 0px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'none' }
          );

          // Gentle physical recession on exit as 04 Our Work enters
          gsap.fromTo(
            processSection,
            { scale: 1 },
            {
              scale: 0.985,
              ease: 'none',
              scrollTrigger: {
                trigger: '.sd-projects',
                start: 'top 95%',
                end: 'top 25%',
                scrub: 0.35,
              },
            }
          );
        }

        const pHeading = processSection.querySelector('.sd-section-head__title');
        if (pHeading) {
          gsap.fromTo(
            pHeading,
            { clipPath: 'inset(0% 0% 100% 0%)', y: isDesktop ? 16 : 8 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: processSection,
                start: 'top 84%',
                end: 'top 50%',
                scrub: 0.4,
              },
            }
          );
        }

        // Kinetic horizontal leveling wave: 5 cards align smoothly onto a rail
        const steps = gsap.utils.toArray('.sd-process__step', processSection);
        const stepBars = gsap.utils.toArray('.stp-process-bar', processSection);
        if (isDesktop && steps.length) {
          steps.forEach((step, idx) => {
            gsap.fromTo(
              step,
              { y: idx * 14 + 12 },
              {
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

        // Scrubbed teal progress bars sweep sequentially across steps 01 → 05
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
      }

      // ==================================================================
      // SEAM 4: 03 HOW WE DELIVER → 04 OUR WORK
      // Masked aperture cards + subtle scrubbed internal image counter-shift.
      // Works seamlessly for 1 (App Dev), 2 (Software/AI/Automation/Growth), 3 (Web Dev).
      // ==================================================================
      const workSection = rootEl.querySelector('.sd-projects');
      if (workSection) {
        const wHeading = workSection.querySelector('.sd-section-head__title');
        if (wHeading) {
          gsap.fromTo(
            wHeading,
            { clipPath: 'inset(0% 0% 100% 0%)', y: isDesktop ? 16 : 8 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: workSection,
                start: 'top 88%',
                end: 'top 54%',
                scrub: 0.4,
              },
            }
          );
        }

        const cards = gsap.utils.toArray('.sd-project-card', workSection);
        cards.forEach((card, idx) => {
          const mediaImg = card.querySelector('.sd-project-card__img');
          if (isDesktop) {
            gsap.fromTo(
              card,
              {
                clipPath: 'inset(6% 0% 0% 0% round 12px)',
                y: 22 + (idx % 3) * 14,
              },
              {
                clipPath: 'inset(0% 0% 0% 0% round 10px)',
                y: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 96%',
                  end: 'top 56%',
                  scrub: 0.4,
                },
              }
            );
          }

          // Restrained editorial image counter-shift inside thumbnail frame
          if (mediaImg) {
            gsap.fromTo(
              mediaImg,
              { yPercent: -5, scale: 1.07 },
              {
                yPercent: 5,
                scale: 1.01,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          }
        });
      }

      // ==================================================================
      // SEAM 5: 04 OUR WORK → 05 FAQ
      // Continuous hairline sweep + sticky intro anchor + calibrated rows.
      // ==================================================================
      const faqSection = rootEl.querySelector('.sd-faq');
      if (faqSection) {
        const faqRule = faqSection.querySelector('.stp-faq-rule');
        if (faqRule) {
          gsap.fromTo(
            faqRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: faqSection,
                start: 'top 96%',
                end: 'top 55%',
                scrub: true,
              },
            }
          );
        }

        const fHeading = faqSection.querySelector('.sd-section-head__title');
        if (fHeading) {
          gsap.fromTo(
            fHeading,
            { clipPath: 'inset(0% 0% 100% 0%)', y: isDesktop ? 14 : 8 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: faqSection,
                start: 'top 88%',
                end: 'top 58%',
                scrub: 0.4,
              },
            }
          );
        }

        // Bottom hairline inside each FAQ row draws crisply on scroll
        const itemRules = gsap.utils.toArray('.stp-faq-item-rule', faqSection);
        itemRules.forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0.2 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: rule.parentElement,
                start: 'top 96%',
                end: 'top 68%',
                scrub: 0.3,
              },
            }
          );
        });

        // Subtle physical recession of FAQ bottom as obsidian CTA monolith rises
        if (isDesktop) {
          gsap.to(faqSection, {
            scale: 0.985,
            y: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: '.stp-cta-host',
              start: 'top 96%',
              end: 'top 35%',
              scrub: 0.35,
            },
          });
        }
      }

      // ==================================================================
      // SEAM 6: 05 FAQ → CTA → FOOTER
      // Obsidian monolith expands cleanly from inset frame; shutter headline;
      // Footer wordmark gently settles into place.
      // ==================================================================
      const ctaHost = rootEl.querySelector('.stp-cta-host');
      const ctaSection = rootEl.querySelector('.sd-cta');
      if (ctaHost && ctaSection) {
        if (isDesktop) {
          gsap.fromTo(
            ctaSection,
            { clipPath: 'inset(0% 3.5% 0% 3.5% round 20px 20px 0px 0px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
              ease: 'none',
              scrollTrigger: {
                trigger: ctaHost,
                start: 'top 96%',
                end: 'top 62%',
                scrub: 0.3,
              },
            }
          );
        }

        const ctaTitle = ctaSection.querySelector('.sd-cta__title');
        if (ctaTitle) {
          gsap.fromTo(
            ctaTitle,
            { clipPath: 'inset(0% 0% 100% 0%)', y: isDesktop ? 20 : 10 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: ctaSection,
                start: 'top 92%',
                end: 'top 66%',
                scrub: 0.3,
              },
            }
          );
        }
      }

      const footerRule = rootEl.querySelector('.stp-footer-rule');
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
              end: 'top 62%',
              scrub: true,
            },
          }
        );
      }

      const wordmark = rootEl.querySelector('.site-footer__oversized-wordmark');
      if (wordmark && isDesktop) {
        gsap.fromTo(
          wordmark,
          { y: 28, opacity: 0.65 },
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
      <div className="stp-footer-rule" aria-hidden="true" />
      <div className="container site-footer__inner">
        <div className="site-footer__status-bar">
          <span className="site-footer__studio-tag">scalarow — build · automate · grow</span>
          <span className="site-footer__availability">
            <span className="site-footer__availability-dot" aria-hidden="true" />
            continuous #0E1116 dark canvas into footer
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

export default function ServiceTransitionsPreview() {
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isFramed = params?.get('mode') === 'frame';

  const [selectedSlug, setSelectedSlug] = useState(
    () => params?.get('service') || 'web-development'
  );
  const [motionMode, setMotionMode] = useState(() => {
    const m = params?.get('motion');
    if (m === 'baseline' || m === 'triggered') return m;
    return 'spatial';
  });
  const [viewportMode, setViewportMode] = useState('desktop');
  const [cleanView, setCleanView] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeSeam, setActiveSeam] = useState('hero');

  const pageRef = useRef(null);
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
    const rootEl = pageRef.current;
    if (!rootEl) return undefined;

    let cleanup = () => {};
    const raf = window.requestAnimationFrame(() => {
      if (motionMode === 'spatial') {
        cleanup = registerSpatialEditorialV2(
          rootEl,
          setActiveSeam,
          progressFillRef.current
        );
      } else if (motionMode === 'triggered') {
        cleanup = registerTriggeredV1(rootEl);
      } else {
        cleanup = registerBaselineTransitions(rootEl);
      }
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
  const seamInfo = SEAM_DESCRIPTIONS[activeSeam] || SEAM_DESCRIPTIONS.hero;

  const frameUrl =
    typeof window !== 'undefined'
      ? `${window.location.pathname}?mode=frame&service=${selectedSlug}&motion=${motionMode}`
      : '';

  return (
    <>
      {!isFramed && !cleanView && (
        <header className="stp-hud" aria-label="Transition preview controls">
          <div className="stp-hud__group">
            <span className="stp-hud__brand">
              <span className="stp-hud__dot" aria-hidden="true" />
              Motion v2
            </span>
            {servicesData.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`stp-hud__btn ${selectedSlug === item.slug ? 'is-active' : ''}`}
                onClick={() => setSelectedSlug(item.slug)}
              >
                {SERVICE_SHORT_LABELS[item.slug] || item.title}
              </button>
            ))}
          </div>

          <div className="stp-hud__group">
            <button
              type="button"
              className={`stp-hud__btn stp-hud__btn--mode ${
                motionMode === 'spatial' ? 'is-active' : ''
              }`}
              onClick={() => setMotionMode('spatial')}
            >
              Spatial (v2)
            </button>
            <button
              type="button"
              className={`stp-hud__btn stp-hud__btn--mode ${
                motionMode === 'triggered' ? 'is-active' : ''
              }`}
              onClick={() => setMotionMode('triggered')}
            >
              Triggered (v1)
            </button>
            <button
              type="button"
              className={`stp-hud__btn stp-hud__btn--mode ${
                motionMode === 'baseline' ? 'is-active' : ''
              }`}
              onClick={() => setMotionMode('baseline')}
            >
              Baseline
            </button>
            <button
              type="button"
              className={`stp-hud__btn stp-hud__btn--icon ${
                viewportMode === 'desktop' ? 'is-active' : ''
              }`}
              onClick={() => setViewportMode('desktop')}
              title="Desktop viewport"
            >
              <Monitor size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`stp-hud__btn stp-hud__btn--icon ${
                viewportMode === 'mobile' ? 'is-active' : ''
              }`}
              onClick={() => setViewportMode('mobile')}
              title="Mobile viewport (390px)"
            >
              <Smartphone size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="stp-hud__btn stp-hud__btn--icon"
              onClick={() => scrollToTop(false)}
              title="Scroll back to top"
            >
              <RotateCcw size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="stp-hud__btn stp-hud__btn--icon"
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
          className="stp-hud__restore"
          onClick={() => setCleanView(false)}
        >
          <Eye size={13} aria-hidden="true" />
          Controls
        </button>
      )}

      {!isFramed && viewportMode === 'mobile' ? (
        <div className="stp-frame-shell">
          <div className="stp-mobile-device">
            <iframe key={frameUrl} src={frameUrl} title="Mobile transition preview" />
          </div>
        </div>
      ) : (
        <div
          ref={pageRef}
          key={`${service.slug}-${motionMode}`}
          className={`stp-page stp-page--${motionMode} ${isFramed ? 'stp-page--framed' : ''}`}
        >
          {/* Hero — Receding background depth plane */}
          <ServiceHero service={service} detailContent={detailContent} />

          {/* 01 — What We Offer (Glides over receding hero plane) */}
          <section
            id="what-we-offer"
            className="sd-offer"
            aria-labelledby={`sd-offer-heading-${service.slug}`}
          >
            <div className="stp-offer-rule" aria-hidden="true" />
            <div className="container">
              <header className="sd-offer__header">
                <div className="sd-offer__head-lead">
                  <span className="eyebrow">01 / what we offer</span>
                  <h2 id={`sd-offer-heading-${service.slug}`} className="sd-offer__heading">
                    What We Offer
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

          {/* 02 — What You Get (Expanding white aperture sheet) */}
          <div className="stp-get-host stp-plane-host">
            <section
              id="service-deliverables"
              className="sd-get"
              aria-labelledby={`sd-get-heading-${service.slug}`}
            >
              <div className="container">
                <div className="sd-section-head" data-baseline-reveal>
                  <span className="eyebrow">02 / what you get</span>
                  <h2
                    id={`sd-get-heading-${service.slug}`}
                    className="display-h2 sd-section-head__title"
                  >
                    {whatYouGet?.heading || 'What you get'}
                  </h2>
                  {whatYouGet?.intro && (
                    <p className="sd-section-head__sub">{whatYouGet.intro}</p>
                  )}
                </div>

                <ul className="sd-get__grid" data-baseline-group>
                  {benefitItems.map((item) => (
                    <li key={item.title} className="sd-get__item" data-baseline-item>
                      <span className="stp-get-bar" aria-hidden="true" />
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
          </div>

          {/* 03 — How We Deliver (Expanding aqua studio plane + kinetic rail) */}
          <div className="stp-process-host stp-plane-host">
            <section
              id="how-we-deliver"
              className="sd-process"
              aria-labelledby={`sd-process-heading-${service.slug}`}
            >
              <div className="container">
                <div className="sd-section-head" data-baseline-reveal>
                  <span className="eyebrow">03 / how we deliver</span>
                  <h2
                    id={`sd-process-heading-${service.slug}`}
                    className="display-h2 sd-section-head__title"
                  >
                    {deliveryProcess?.heading || 'How we deliver'}
                  </h2>
                  {deliveryProcess?.intro && (
                    <p className="sd-section-head__sub">{deliveryProcess.intro}</p>
                  )}
                </div>

                <ol className="sd-process__grid" data-baseline-group>
                  {processSteps.map((item) => (
                    <li key={item.step} className="sd-process__step" data-baseline-item>
                      <div className="sd-process__meta">
                        <span className="tabular-num sd-process__num">{item.step}</span>
                        <span className="sd-process__timeline">{item.timeline}</span>
                        <span className="stp-process-bar" aria-hidden="true" />
                      </div>
                      <h3 className="display-h3 sd-process__title">{item.title}</h3>
                      <p className="sd-process__desc">{item.description}</p>
                    </li>
                  ))}
                </ol>

                {deliveryProcess?.note && (
                  <p className="sd-process__note" data-baseline-reveal>
                    {deliveryProcess.note}
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* 04 — Our Work (Masked card apertures + image counter-shift) */}
          {workItems.length > 0 && (
            <section
              id="service-work"
              className="sd-projects"
              aria-labelledby={`sd-work-heading-${service.slug}`}
            >
              <div className="container">
                <div className="sd-section-head" data-baseline-reveal>
                  <span className="eyebrow eyebrow--amber">04 / our work</span>
                  <h2
                    id={`sd-work-heading-${service.slug}`}
                    className="display-h2 sd-section-head__title"
                  >
                    {ourWork?.heading || 'Selected work and concepts'}
                  </h2>
                  {ourWork?.intro && (
                    <p className="sd-section-head__sub">{ourWork.intro}</p>
                  )}
                </div>

                <div
                  className={`sd-projects__grid${
                    workItems.length === 1 ? ' sd-projects__grid--single' : ''
                  }`}
                  data-baseline-group
                >
                  {workItems.map((project) => (
                    <article
                      key={project.key}
                      className="sd-project-card"
                      data-baseline-item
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

          {/* 05 — Frequently Asked Questions (Sticky anchor + scrubbed hairline) */}
          <div className="stp-faq-host stp-plane-host">
            <section
              id="service-faq"
              className="sd-faq"
              aria-labelledby={`sd-faq-heading-${service.slug}`}
            >
              <div className="stp-faq-rule" aria-hidden="true" />
              <div className="container sd-faq__grid">
                <div className="sd-faq__intro" data-baseline-reveal>
                  <span className="eyebrow">05 / frequently asked questions</span>
                  <h2
                    id={`sd-faq-heading-${service.slug}`}
                    className="display-h2 sd-section-head__title"
                  >
                    Common questions
                  </h2>
                  <p className="sd-faq__sub">
                    Clear answers on what is included, pricing, timelines, and support.
                  </p>
                </div>

                <div className="sd-faq__list" data-baseline-reveal>
                  {faqItems.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    const btnId = `preview-faq-btn-${service.slug}-${idx}`;
                    const panelId = `preview-faq-panel-${service.slug}-${idx}`;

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
                        <span className="stp-faq-item-rule" aria-hidden="true" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* Final CTA — Expanding dark obsidian monolith */}
          <div className="stp-cta-host stp-plane-host">
            <section className="sd-cta" aria-labelledby={`sd-cta-heading-${service.slug}`}>
              <div className="container sd-cta__inner" data-baseline-reveal>
                <div className="sd-cta__copy">
                  <h2
                    id={`sd-cta-heading-${service.slug}`}
                    className="display-h2 sd-cta__title"
                  >
                    {cta?.headline ||
                      `Ready to discuss your ${service.title.toLowerCase()} project?`}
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
          </div>

          <PreviewFooter />
        </div>
      )}

      {!isFramed && !cleanView && viewportMode === 'desktop' && motionMode === 'spatial' && (
        <div className="stp-seam-pill" aria-live="polite">
          <span className="stp-seam-pill__tag">{seamInfo.tag}</span>
          <span className="stp-seam-pill__detail">{seamInfo.detail}</span>
          <span className="stp-seam-pill__progress" aria-hidden="true">
            <span ref={progressFillRef} className="stp-seam-pill__progress-fill" />
          </span>
        </div>
      )}
    </>
  );
}
