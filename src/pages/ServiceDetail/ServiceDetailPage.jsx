import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import SeoHead from '../../components/SeoHead/SeoHead';
import MagneticButton from '../../components/MagneticButton/MagneticButton';
import MediaPicture from '../../components/work/MediaPicture';
import ServiceHero from './ServiceHero';
import ServiceOfferings from './ServiceOfferings';
import ServiceWhatYouGet from './ServiceWhatYouGet';
import ServiceHowWeDeliver from './ServiceHowWeDeliver';
import { SERVICE_DETAIL_CONTENT } from './serviceDetailContent';
import { conceptProjects, servicesData } from '../../data/siteData';
import { projects } from '../../data/projects';
import {
  prefersReducedMotion,
  scheduleScrollTriggerRefresh,
  scrollToTarget,
  useGsapReveal,
} from '../../utils/motion';
import './ServiceDetailPage.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function resolveWorkShowcase(workConfig = []) {
  return workConfig
    .map((entry) => {
      if (entry.source === 'project') {
        const match = projects.find((item) => item.slug === entry.slug);
        if (!match) return null;
        return {
          key: `project-${match.slug}`,
          slug: match.slug,
          title: match.cardTitle || match.title,
          summary: entry.summary || match.cardDescription || match.shortDescription,
          liveUrl: match.liveUrl || null,
          thumbnail: match.thumbnail || null,
        };
      }

      const concept = conceptProjects.find((item) => item.slug === entry.slug);
      if (!concept) return null;
      return {
        key: `concept-${concept.slug}`,
        slug: concept.slug,
        title: entry.title || concept.title,
        summary: entry.summary || concept.summary,
        liveUrl: null,
        thumbnail: null,
      };
    })
    .filter(Boolean);
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const heroTransitionRef = useRef(null);
  const apertureSeamRef = useRef(null);
  const apertureRuleRef = useRef(null);
  const apertureShellRef = useRef(null);
  const faqTriggerRefs = useRef([]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const service = servicesData.find((item) => item.slug === slug);
  const detailContent = service ? SERVICE_DETAIL_CONTENT[service.slug] : null;

  useEffect(() => {
    setOpenFaqIndex(0);
    faqTriggerRefs.current = [];
  }, [slug]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return undefined;
    const hashId = window.location.hash.slice(1);
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const target = document.getElementById(hashId);
      if (!target) return;
      const header = document.querySelector('.site-header');
      const headerH = header ? Math.round(header.getBoundingClientRect().height) : 76;
      scrollToTarget(target, { offset: -(headerH + 16), immediate: false });
    }, 180);

    return () => window.clearTimeout(timer);
  }, [slug]);

  useGsapReveal(pageRef);

  // Reuses the exact Homepage Hero -> Section 2 scroll transition across all six service pages
  useEffect(() => {
    const transitionEl = heroTransitionRef.current;
    if (!transitionEl || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia(transitionEl);

    const registerTransition = (isDesktop) => {
      const offerEl = transitionEl.querySelector('#what-we-offer');
      const heroStack = transitionEl.querySelector('.sd-hero__content');
      const heroStage = transitionEl.querySelector('.shc-stage');
      const heroSlots = transitionEl.querySelectorAll('.shc-slot');
      const heroGrid = transitionEl.querySelector('.sd-hero__grid-svg');

      if (!offerEl) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: offerEl,
          start: 'top bottom',
          end: 'top top',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });

      if (heroGrid) {
        tl.to(
          heroGrid,
          { y: isDesktop ? -28 : -12, duration: 0.85, ease: 'none' },
          0
        );
      }

      if (isDesktop && heroStage) {
        tl.to(
          heroStage,
          {
            y: -78,
            scale: 0.955,
            opacity: 0.2,
            duration: 0.82,
            ease: 'none',
          },
          0
        );
      } else if (!isDesktop && heroSlots.length > 0) {
        tl.to(
          heroSlots,
          {
            y: -22,
            opacity: 0.45,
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
            y: isDesktop ? -134 : -38,
            opacity: isDesktop ? 0.14 : 0.38,
            duration: 0.78,
            ease: 'none',
          },
          0
        );
      }
    };

    mm.add('(min-width: 1024px) and (min-height: 740px)', () => {
      registerTransition(true);
    });

    mm.add('(max-width: 1023px), (max-height: 739px)', () => {
      registerTransition(false);
    });

    scheduleScrollTriggerRefresh();

    return () => {
      mm.revert();
    };
  }, [slug]);

  // Approved Section 2 -> Section 3 transition: Option 1 — Dark Aperture Horizon
  useEffect(() => {
    const seamEl = apertureSeamRef.current;
    const ruleEl = apertureRuleRef.current;
    const shellEl = apertureShellRef.current;
    const heroTransitionEl = heroTransitionRef.current;
    if (!shellEl || prefersReducedMotion()) return undefined;

    const wygEl = shellEl.querySelector('#service-deliverables');
    const offerInnerEl = heroTransitionEl?.querySelector('#what-we-offer .container');
    if (!wygEl) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        if (ruleEl) {
          gsap.fromTo(
            ruleEl,
            { scaleX: 0.08, opacity: 0.35 },
            {
              scaleX: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: seamEl || wygEl,
                start: 'top 92%',
                end: 'top 42%',
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (offerInnerEl) {
          gsap.fromTo(
            offerInnerEl,
            { y: 0, opacity: 1 },
            {
              y: -22,
              opacity: 0.58,
              ease: 'none',
              scrollTrigger: {
                trigger: wygEl,
                start: 'top 94%',
                end: 'top 28%',
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        gsap.fromTo(
          wygEl,
          { clipPath: 'inset(0px 28px 0px 28px round 22px 22px 0px 0px)' },
          {
            clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: wygEl,
              start: 'top 94%',
              end: 'top 42%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      mm.add('(max-width: 767px)', () => {
        if (ruleEl) {
          gsap.fromTo(
            ruleEl,
            { scaleX: 0.16, opacity: 0.4 },
            {
              scaleX: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: wygEl,
                start: 'top 94%',
                end: 'top 56%',
                scrub: 0.35,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (offerInnerEl) {
          gsap.fromTo(
            offerInnerEl,
            { y: 0, opacity: 1 },
            {
              y: -12,
              opacity: 0.72,
              ease: 'none',
              scrollTrigger: {
                trigger: wygEl,
                start: 'top 94%',
                end: 'top 40%',
                scrub: 0.35,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        gsap.fromTo(
          wygEl,
          { clipPath: 'inset(0px 14px 0px 14px round 16px 16px 0px 0px)' },
          {
            clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: wygEl,
              start: 'top 94%',
              end: 'top 54%',
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });

    scheduleScrollTriggerRefresh();

    return () => {
      ctx.revert();
    };
  }, [slug]);

  if (!service || !detailContent) {
    return (
      <div className="service-not-found">
        <SeoHead route="/404" title="Service Not Found | SCALAROW" />
        <div className="container service-not-found__inner">
          <span className="eyebrow eyebrow--amber">404 / Service not found</span>
          <h1 className="display-h1 service-not-found__title">
            We couldn&apos;t find that service page.
          </h1>
          <p className="lead-text service-not-found__desc">
            Explore all six SCALAROW capabilities across Build, Automate, and Grow.
          </p>
          <div className="service-not-found__actions">
            <MagneticButton as={Link} to="/" className="btn btn--primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to home
            </MagneticButton>
          </div>
        </div>
      </div>
    );
  }

  const {
    whatWeOffer,
    whatYouGet,
    deliveryProcess,
    ourWork,
    faqs,
    cta,
  } = detailContent;

  const workItems =
    service.slug === 'web-development'
      ? resolveWorkShowcase(ourWork?.items)
      : [];
  const showOurWork = service.slug === 'web-development' && workItems.length > 0;
  const faqItems = faqs || [];

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  const handleFaqKeyDown = (event, idx) => {
    const count = faqItems.length;
    if (count === 0) return;

    let nextIdx = null;
    if (event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % count;
    } else if (event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      faqTriggerRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div ref={pageRef} key={service.slug} className="service-detail-page">
      <SeoHead
        route={`/services/${service.slug}`}
        title={detailContent.seo?.title}
        description={detailContent.seo?.description}
      />

      {/* Hero -> 01 What We Offer (exact Homepage sticky parallax transition) */}
      <div ref={heroTransitionRef} className="sd-hero-transition">
        <ServiceHero service={service} detailContent={detailContent} />

        {/* 01 — What We Offer */}
        <ServiceOfferings serviceSlug={service.slug} offerings={whatWeOffer} />
      </div>

      {/* Approved Section 2 -> Section 3 transition: Dark Aperture Horizon */}
      <div ref={apertureSeamRef} className="sd-aperture-seam" aria-hidden="true">
        <div className="container sd-aperture-seam__wrap">
          <div ref={apertureRuleRef} className="sd-aperture-seam__rule">
            <span className="sd-aperture-seam__tip sd-aperture-seam__tip--teal" />
            <span className="sd-aperture-seam__tip sd-aperture-seam__tip--orange" />
          </div>
        </div>
      </div>

      {/* 02 — What You Get (aperture target — clip-path stays scoped above sticky timeline) */}
      <div ref={apertureShellRef} className="sd-aperture-shell">
        <ServiceWhatYouGet serviceSlug={service.slug} whatYouGet={whatYouGet} />
      </div>

      {/* 03 — How We Deliver (continuous #0E1116 dark ground, native sticky numeral reel) */}
      <ServiceHowWeDeliver
        serviceSlug={service.slug}
        deliveryProcess={deliveryProcess}
      />

      {/* 04 — Our Work (Web Development only) */}
      {showOurWork && (
        <section
          id="service-work"
          className="sd-projects"
          aria-labelledby={`sd-work-heading-${service.slug}`}
        >
          <div className="container">
            <div className="sd-section-head" data-reveal>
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
              data-reveal-group
            >
              {workItems.map((project) => (
                <article
                  key={project.key}
                  className="sd-project-card"
                  data-reveal-item
                >
                  {project.thumbnail &&
                    (project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sd-project-card__media"
                        aria-label={`Open ${project.title} live website (opens in a new tab)`}
                      >
                        <MediaPicture
                          media={project.thumbnail}
                          sizes="(max-width: 767px) 92vw, 480px"
                          className="sd-project-card__img"
                        />
                      </a>
                    ) : (
                      <Link
                        to={`/work/${project.slug}`}
                        className="sd-project-card__media"
                        aria-label={`View ${project.title}`}
                      >
                        <MediaPicture
                          media={project.thumbnail}
                          sizes="(max-width: 767px) 92vw, 480px"
                          className="sd-project-card__img"
                        />
                      </Link>
                    ))}

                  <div className="sd-project-card__body">
                    <h3 className="display-h3 sd-project-card__title">
                      {project.title}
                    </h3>
                    <p className="sd-project-card__summary">{project.summary}</p>

                    <div className="sd-project-card__footer">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sd-project-card__cta"
                          aria-label={`View ${project.title} website (opens in a new tab)`}
                        >
                          <span>View Website</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={`/work/${project.slug}`}
                          className="sd-project-card__cta"
                        >
                          <span>View Project</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Frequently Asked Questions (Exactly 6) */}
      <section
        id="service-faq"
        className="sd-faq"
        aria-labelledby={`sd-faq-heading-${service.slug}`}
      >
        <div className="container sd-faq__grid">
          <div className="sd-faq__intro" data-reveal>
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

          <div className="sd-faq__list" data-reveal>
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const btnId = `faq-btn-${service.slug}-${idx}`;
              const panelId = `faq-panel-${service.slug}-${idx}`;

              return (
                <div
                  key={item.question}
                  className={`sd-faq__item ${isOpen ? 'is-open' : ''}`}
                >
                  <h3 className="sd-faq__q-wrap">
                    <button
                      ref={(el) => {
                        faqTriggerRefs.current[idx] = el;
                      }}
                      type="button"
                      id={btnId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="sd-faq__trigger"
                      onClick={() => toggleFaq(idx)}
                      onKeyDown={(e) => handleFaqKeyDown(e, idx)}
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

      {/* Final — Call to Action */}
      <section className="sd-cta" aria-labelledby={`sd-cta-heading-${service.slug}`}>
        <div className="container sd-cta__inner" data-reveal>
          <div className="sd-cta__copy">
            <h2
              id={`sd-cta-heading-${service.slug}`}
              className="display-h2 sd-cta__title"
            >
              {cta?.headline || `Ready to discuss your ${service.title.toLowerCase()} project?`}
            </h2>
            {cta?.description && (
              <p className="sd-cta__desc">{cta.description}</p>
            )}
          </div>
          <div className="sd-cta__actions">
            <MagneticButton as={Link} to="/contact" className="btn btn--primary">
              <span>{cta?.primaryLabel || 'Start a conversation'}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton as={Link} to="/work" className="btn btn--outline-dark">
              View our work
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
