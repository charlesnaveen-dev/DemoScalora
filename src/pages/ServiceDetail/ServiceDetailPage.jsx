import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react';
import SeoHead from '../../components/SeoHead/SeoHead';
import MagneticButton from '../../components/MagneticButton/MagneticButton';
import MediaPicture from '../../components/work/MediaPicture';
import ServiceHero from './ServiceHero';
import ServiceOfferings from './ServiceOfferings';
import ServiceProblemStory from './ServiceProblemStory';
import { SERVICE_DETAIL_CONTENT } from './serviceDetailContent';
import { conceptProjects, servicesData } from '../../data/siteData';
import { projects } from '../../data/projects';
import { scrollToTarget, useGsapReveal } from '../../utils/motion';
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

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const pageRef = useRef(null);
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

  if (!service || !detailContent) {
    return (
      <div className="service-not-found">
        <SeoHead route="/services" title="Service Not Found | SCALAROW" />
        <div className="container service-not-found__inner">
          <span className="eyebrow eyebrow--amber">404 / SERVICE NOT FOUND</span>
          <h1 className="display-h1 service-not-found__title">
            We couldn&apos;t find that service page.
          </h1>
          <p className="lead-text service-not-found__desc">
            Explore all six SCALAROW capabilities across Build, Automate, and Grow.
          </p>
          <div className="service-not-found__actions">
            <MagneticButton as={Link} to="/services" className="btn btn--primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to All Services
            </MagneticButton>
          </div>
        </div>
      </div>
    );
  }

  const {
    whatWeOffer,
    problemStory,
    whatYouGet,
    deliveryProcess,
    ourWork,
    faqs,
    cta,
  } = detailContent;

  const workItems = resolveWorkShowcase(ourWork?.items);
  const faqItems = faqs || [];
  const processSteps = deliveryProcess?.steps || [];
  const benefitItems = whatYouGet?.items || [];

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

      {/* Hero — Service Introduction */}
      <ServiceHero service={service} detailContent={detailContent} />

      {/* 01 — What We Offer */}
      <ServiceOfferings serviceSlug={service.slug} offerings={whatWeOffer} />

      {/* 02 — Service-Specific Problem Storytelling */}
      <ServiceProblemStory serviceSlug={service.slug} problemStory={problemStory} />

      {/* 03 — What You Get (Consolidated Deliverables & Benefits) */}
      <section
        id="service-deliverables"
        className="sd-get"
        aria-labelledby={`sd-get-heading-${service.slug}`}
      >
        <div className="container">
          <div className="sd-section-head" data-reveal>
            <span className="eyebrow">03 / what you get</span>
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

          <ul className="sd-get__grid" data-reveal-group>
            {benefitItems.map((item) => (
              <li key={item.title} className="sd-get__item" data-reveal-item>
                <div className="sd-get__head">
                  <Check
                    size={17}
                    className="sd-get__icon"
                    aria-hidden="true"
                  />
                  <h3 className="display-h3 sd-get__title">{item.title}</h3>
                </div>
                <p className="sd-get__desc">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — How We Deliver */}
      <section
        id="how-we-deliver"
        className="sd-process"
        aria-labelledby={`sd-process-heading-${service.slug}`}
      >
        <div className="container">
          <div className="sd-section-head" data-reveal>
            <span className="eyebrow">04 / how we deliver</span>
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

          <ol className="sd-process__grid" data-reveal-group>
            {processSteps.map((item) => (
              <li
                key={item.step}
                className="sd-process__step"
                data-reveal-item
              >
                <div className="sd-process__meta">
                  <span className="tabular-num sd-process__num">{item.step}</span>
                  <span className="sd-process__timeline">{item.timeline}</span>
                </div>
                <h3 className="display-h3 sd-process__title">{item.title}</h3>
                <p className="sd-process__desc">{item.description}</p>
              </li>
            ))}
          </ol>

          {deliveryProcess?.note && (
            <p className="sd-process__note" data-reveal>
              {deliveryProcess.note}
            </p>
          )}
        </div>
      </section>

      {/* 05 — Our Work */}
      {workItems.length > 0 && (
        <section
          id="service-work"
          className="sd-projects"
          aria-labelledby={`sd-work-heading-${service.slug}`}
        >
          <div className="container">
            <div className="sd-section-head" data-reveal>
              <span className="eyebrow eyebrow--amber">05 / our work</span>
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

      {/* 06 — Frequently Asked Questions (Exactly 6) */}
      <section
        id="service-faq"
        className="sd-faq"
        aria-labelledby={`sd-faq-heading-${service.slug}`}
      >
        <div className="container sd-faq__grid">
          <div className="sd-faq__intro" data-reveal>
            <span className="eyebrow">06 / frequently asked questions</span>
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
              <span>{cta?.primaryLabel || 'Start a Conversation'}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton as={Link} to="/services" className="btn btn--outline-dark">
              Explore Other Services
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
