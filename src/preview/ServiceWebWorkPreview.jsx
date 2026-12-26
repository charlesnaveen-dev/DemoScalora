import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Monitor, Smartphone } from 'lucide-react';
import MediaPicture from '../components/work/MediaPicture';
import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';
import { conceptProjects } from '../data/siteData';
import { projects } from '../data/projects';

const VARIANTS = [
  {
    id: 'horizon-bridge',
    label: 'Horizon Bridge',
    summary:
      'Continues #0E1116 from How we deliver behind the heading, then bridges the 3 cards cleanly onto #FAFAF8 warm paper into FAQ (#FFFFFF).',
  },
  {
    id: 'aqua-chapter',
    label: 'Aqua Chapter',
    summary:
      'Gives Our work its own soft Scalarow aqua surface (#E9FAF8) clearly separating dark How we deliver (#0E1116) from white FAQ (#FFFFFF).',
  },
  {
    id: 'obsidian-gallery',
    label: 'Obsidian Gallery',
    summary:
      'Keeps 03 How we deliver and 04 Our work as one uninterrupted #0E1116 chapter before exhaling into white FAQ (#FFFFFF).',
  },
];

// Mirrors ServiceDetailPage.jsx resolveWorkShowcase verbatim (read-only reuse)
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
 * Isolated visual preview strictly for `/services/web-development` -> Section 04 (Our work).
 * Does NOT modify the homepage Our Work section, ServiceDetailPage, or any shared component.
 */
export default function ServiceWebWorkPreview() {
  const detailContent = SERVICE_DETAIL_CONTENT['web-development'];
  const { deliveryProcess, ourWork, faqs } = detailContent;
  const workItems = useMemo(() => resolveWorkShowcase(ourWork?.items), [ourWork]);
  const lastStep = deliveryProcess.steps[deliveryProcess.steps.length - 1];

  const initialParams = useMemo(() => {
    if (typeof window === 'undefined') {
      return { variant: 'horizon-bridge', view: 'desktop', isFrame: false, showBar: true };
    }
    const params = new URLSearchParams(window.location.search);
    const paramVariant = params.get('variant');
    const validVariant = VARIANTS.some((v) => v.id === paramVariant)
      ? paramVariant
      : 'horizon-bridge';
    return {
      variant: validVariant,
      view: params.get('view') === 'mobile' ? 'mobile' : 'desktop',
      isFrame: params.get('frame') === '1',
      showBar: params.get('bar') !== '0',
    };
  }, []);

  const [variant, setVariant] = useState(initialParams.variant);
  const [viewMode, setViewMode] = useState(initialParams.view);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const faqTriggerRefs = useRef([]);

  const activeMeta = VARIANTS.find((v) => v.id === variant) || VARIANTS[0];

  const handleVariantChange = (nextId) => {
    setVariant(nextId);
    if (typeof window !== 'undefined' && !initialParams.isFrame) {
      const url = new URL(window.location.href);
      url.searchParams.set('variant', nextId);
      window.history.replaceState({}, '', url);
    }
  };

  const handleViewChange = (nextView) => {
    setViewMode(nextView);
    if (typeof window !== 'undefined' && !initialParams.isFrame) {
      const url = new URL(window.location.href);
      url.searchParams.set('view', nextView);
      window.history.replaceState({}, '', url);
    }
  };

  const handleFaqKeyDown = (event, idx) => {
    const count = faqs.length;
    if (count === 0) return;
    let nextIdx = null;
    if (event.key === 'ArrowDown') nextIdx = (idx + 1) % count;
    else if (event.key === 'ArrowUp') nextIdx = (idx - 1 + count) % count;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = count - 1;
    if (nextIdx !== null) {
      event.preventDefault();
      faqTriggerRefs.current[nextIdx]?.focus();
    }
  };

  const iframeSrc = `/service-web-work-preview.html?frame=1&bar=0&variant=${encodeURIComponent(variant)}`;

  return (
    <div className={`swwp-root${initialParams.isFrame ? ' swwp-root--frame' : ''}`}>
      {/* Preview-only control bar */}
      {!initialParams.isFrame && initialParams.showBar && (
        <aside className="swwp-toolbar" aria-label="Service page preview controls">
          <div className="swwp-toolbar__inner">
            <div className="swwp-toolbar__group">
              <span className="swwp-toolbar__badge">Preview</span>
              <span className="swwp-toolbar__name">/services/web-development · 04 Our work</span>
            </div>

            <div className="swwp-toolbar__group swwp-toolbar__tabs" role="tablist" aria-label="Composition direction">
              {VARIANTS.map((item) => {
                const isActive = item.id === variant;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`swwp-toolbar__tab${isActive ? ' is-active' : ''}`}
                    onClick={() => handleVariantChange(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="swwp-toolbar__group swwp-toolbar__viewport" role="group" aria-label="Viewport preview">
              <button
                type="button"
                className={`swwp-toolbar__view-btn${viewMode === 'desktop' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'desktop'}
                onClick={() => handleViewChange('desktop')}
              >
                <Monitor size={14} aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                className={`swwp-toolbar__view-btn${viewMode === 'mobile' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'mobile'}
                onClick={() => handleViewChange('mobile')}
              >
                <Smartphone size={14} aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div className="swwp-toolbar__note">
            <p>{activeMeta.summary}</p>
          </div>
        </aside>
      )}

      {viewMode === 'mobile' && !initialParams.isFrame ? (
        <main className="swwp-device-stage" aria-label="Mobile 390px preview">
          <div className="swwp-phone-frame">
            <div className="swwp-phone-frame__bar" aria-hidden="true">
              <span className="swwp-phone-frame__label">390 × 844 · Mobile Preview</span>
            </div>
            <iframe
              key={variant}
              title={`Web Development Our Work mobile preview — ${activeMeta.label}`}
              src={iframeSrc}
              className="swwp-phone-frame__iframe"
            />
          </div>
        </main>
      ) : (
        <main className="swwp-canvas">
          {/* --------------------------------------------------------------
              PREVIOUS SECTION CONTEXT: Bottom of 03 / How we deliver (#0E1116)
              Matches ServiceHowWeDeliver.css typography, palette & 1280px grid
              -------------------------------------------------------------- */}
          <section
            className="swwp-prev-hwd"
            aria-label="Previous section context: How we deliver"
          >
            <div className="container swwp-container">
              <div className="swwp-prev-hwd__grid">
                <div className="swwp-prev-hwd__rail" aria-hidden="true">
                  <span className="tabular-num swwp-prev-hwd__num">{lastStep.step}</span>
                  <div className="swwp-prev-hwd__progress">
                    <span className="tabular-num">05</span>
                    <span className="swwp-prev-hwd__track">
                      <span className="swwp-prev-hwd__fill" />
                    </span>
                    <span className="tabular-num swwp-prev-hwd__muted">05</span>
                  </div>
                </div>

                <div className="swwp-prev-hwd__step-wrap">
                  <div className="swwp-prev-hwd__line" aria-hidden="true" />
                  <div className="swwp-prev-hwd__node" aria-hidden="true" />
                  <div className="swwp-prev-hwd__card">
                    <span className="swwp-prev-hwd__meta">
                      03 / How we deliver · {lastStep.timeline}
                    </span>
                    <h2 className="swwp-prev-hwd__title">{lastStep.title}</h2>
                    <p className="swwp-prev-hwd__desc">{lastStep.description}</p>
                  </div>
                  {deliveryProcess.note && (
                    <p className="swwp-prev-hwd__note">{deliveryProcess.note}</p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* --------------------------------------------------------------
              TARGET: 04 / Our work (Individual Service Page: Web Development)
              Preserves exact .sd-project-card markup, imagery, tags & links
              -------------------------------------------------------------- */}
          <section
            id="service-work"
            className={`swwp-work swwp-work--${variant}`}
            aria-labelledby="swwp-work-heading"
          >
            {variant === 'horizon-bridge' && (
              <div className="swwp-work__dark-band" aria-hidden="true" />
            )}

            <div className="container swwp-container swwp-work__inner">
              <header className="swwp-head">
                <div className="swwp-head__left">
                  <span className="swwp-eyebrow">
                    <span className="swwp-eyebrow__dot" aria-hidden="true" />
                    <span>04 / Our work</span>
                  </span>
                  <h2 id="swwp-work-heading" className="display-h2 swwp-head__title">
                    {ourWork?.heading || 'Recent web projects & concepts'}
                  </h2>
                </div>

                <div className="swwp-head__right">
                  {ourWork?.intro && (
                    <p className="swwp-head__intro">{ourWork.intro}</p>
                  )}
                  <span className="swwp-head__count tabular-num" aria-hidden="true">
                    0{workItems.length} Selected
                  </span>
                </div>
              </header>

              {/* Preserved existing .sd-project-card markup from ServiceDetailPage.jsx */}
              <div className="sd-projects__grid swwp-grid">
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
                          eager
                          sizes="(max-width: 767px) 92vw, (max-width: 1120px) 46vw, 410px"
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

              <div className="swwp-foot">
                <span className="swwp-foot__label">
                  Client work, brand builds &amp; concept demonstrations
                </span>
                <span className="swwp-foot__next tabular-num">
                  Next — 05 Frequently asked questions
                </span>
              </div>
            </div>
          </section>

          {/* --------------------------------------------------------------
              FOLLOWING SECTION CONTEXT: 05 / Frequently asked questions (#FFFFFF)
              Matches ServiceDetailPage.jsx .sd-faq structure verbatim
              -------------------------------------------------------------- */}
          <section
            id="service-faq"
            className="sd-faq swwp-faq"
            aria-labelledby="swwp-faq-heading"
          >
            <div className="container swwp-container sd-faq__grid">
              <div className="sd-faq__intro">
                <span className="eyebrow">05 / Frequently asked questions</span>
                <h2
                  id="swwp-faq-heading"
                  className="display-h2 sd-section-head__title"
                >
                  Common questions
                </h2>
                <p className="sd-faq__sub">
                  Clear answers on what is included, pricing, timelines, and support.
                </p>
              </div>

              <div className="sd-faq__list">
                {faqs.slice(0, 3).map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const btnId = `swwp-faq-btn-${idx}`;
                  const panelId = `swwp-faq-panel-${idx}`;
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
                          onClick={() =>
                            setOpenFaqIndex((prev) => (prev === idx ? -1 : idx))
                          }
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
        </main>
      )}
    </div>
  );
}
