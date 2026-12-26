import { useEffect, useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import MediaPicture from '../components/work/MediaPicture';
import { getNextProject, projects } from '../data/projects';

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, width: null },
  { id: 'tablet', label: 'Tablet', icon: Tablet, width: 768 },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, width: 390 },
];

/**
 * Clean, quiet editorial browser plate — zero glow, zero tilt, zero ornament.
 * Lets the actual project UI carry full visual weight.
 */
function EditorialPlate({ media, eager = false, sizes = '(max-width: 900px) 94vw, 1240px', tone = 'light', caption }) {
  if (!media) return null;

  return (
    <figure className={`csp-plate csp-plate--${tone}`}>
      <div className="csp-plate__frame">
        <div className="csp-plate__bar" aria-hidden="true">
          <span className="csp-plate__dots">
            <span />
            <span />
            <span />
          </span>
          <span className="csp-plate__url">{media.urlLabel || media.pageLabel || ''}</span>
          <span className="csp-plate__spacer" />
        </div>
        <div className="csp-plate__viewport">
          <MediaPicture
            media={media}
            eager={eager}
            priority={eager}
            sizes={sizes}
            pictureClassName="csp-plate__picture"
            className="csp-plate__img"
          />
        </div>
      </div>
      {caption && <figcaption className="csp-plate__caption">{caption}</figcaption>}
    </figure>
  );
}

/**
 * Clean portrait mobile frame without overlapping drop-shadow clutter.
 */
function PhonePlate({ media, tone = 'light', sizes = '(max-width: 767px) 72vw, 280px' }) {
  if (!media) return null;

  return (
    <figure className={`csp-phone csp-phone--${tone}`}>
      <div className="csp-phone__chassis">
        <span className="csp-phone__notch" aria-hidden="true" />
        <div className="csp-phone__screen">
          <MediaPicture
            media={media}
            sizes={sizes}
            pictureClassName="csp-phone__picture"
            className="csp-phone__img"
          />
        </div>
      </div>
      {media.pageLabel && (
        <figcaption className="csp-phone__caption">{media.pageLabel}</figcaption>
      )}
    </figure>
  );
}

/**
 * Interactive full-width screen gallery with minimal underline tabs.
 */
function ScreenGallery({ gallery }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabPrefix = useId();
  const screens = gallery?.screens?.filter(Boolean) || [];

  useEffect(() => {
    setActiveIdx(0);
  }, [gallery?.title, screens.length]);

  if (screens.length === 0) return null;

  const safeIdx = Math.min(activeIdx, screens.length - 1);
  const current = screens[safeIdx];

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + screens.length) % screens.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % screens.length);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  return (
    <div className="csp-gallery" onKeyDown={handleKeyDown}>
      <div className="csp-gallery__top">
        <div className="csp-gallery__intro">
          <h3 className="csp-gallery__title">{gallery.title || 'Key Interface Views'}</h3>
          {gallery.subtitle && <p className="csp-gallery__sub">{gallery.subtitle}</p>}
        </div>

        <div className="csp-gallery__controls">
          <span className="csp-gallery__counter tabular-num" aria-live="polite">
            {String(safeIdx + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')}
          </span>
          <div className="csp-gallery__arrows">
            <button
              type="button"
              className="csp-gallery__arrow"
              onClick={handlePrev}
              aria-label="Previous screen"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="csp-gallery__arrow"
              onClick={handleNext}
              aria-label="Next screen"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="csp-gallery__tabs" role="tablist" aria-label="Interface screens">
        {screens.map((screen, idx) => {
          const isSelected = idx === safeIdx;
          return (
            <button
              key={`${screen.pageLabel || idx}-${idx}`}
              type="button"
              role="tab"
              id={`${tabPrefix}-tab-${idx}`}
              aria-selected={isSelected}
              aria-controls={`${tabPrefix}-panel`}
              className={`csp-gallery__tab${isSelected ? ' is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="tabular-num csp-gallery__tab-num">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{screen.pageLabel || `Screen ${idx + 1}`}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`${tabPrefix}-panel`}
        role="tabpanel"
        aria-labelledby={`${tabPrefix}-tab-${safeIdx}`}
        className="csp-gallery__stage"
      >
        <EditorialPlate
          media={current}
          tone="light"
          sizes="(max-width: 900px) 94vw, 1280px"
          caption={current.caption || current.alt}
        />
      </div>
    </div>
  );
}

/**
 * Isolated visual redesign preview for `/work/:slug` (Individual Case Study page).
 * Zero production files modified. Reuses all real project content, copy, and imagery.
 */
export default function CaseStudyPreview() {
  const initialParams = useMemo(() => {
    if (typeof window === 'undefined') {
      return { slug: 'hutomate', view: 'desktop', isFrame: false, showBar: true };
    }
    const params = new URLSearchParams(window.location.search);
    const paramSlug = params.get('project');
    const validSlug = projects.some((p) => p.slug === paramSlug)
      ? paramSlug
      : projects[0].slug;
    const paramView = params.get('view');
    const validView = VIEWPORTS.some((v) => v.id === paramView) ? paramView : 'desktop';
    return {
      slug: validSlug,
      view: validView,
      isFrame: params.get('frame') === '1',
      showBar: params.get('bar') !== '0',
    };
  }, []);

  const [activeSlug, setActiveSlug] = useState(initialParams.slug);
  const [viewMode, setViewMode] = useState(initialParams.view);

  const project = useMemo(
    () => projects.find((p) => p.slug === activeSlug) || projects[0],
    [activeSlug]
  );
  const nextProject = useMemo(() => getNextProject(project.slug), [project.slug]);
  const activeViewport = VIEWPORTS.find((v) => v.id === viewMode) || VIEWPORTS[0];

  const heroPrimary = project.heroVisual?.primary || project.thumbnail;
  const heroMobile = project.heroVisual?.mobile;

  // Pick up to 4 most useful metadata items for the clean hero ledger
  const heroMeta = (project.overview?.metadata || []).slice(0, 4);

  const handleSlugChange = (slug) => {
    setActiveSlug(slug);
    if (typeof window !== 'undefined' && !initialParams.isFrame) {
      const url = new URL(window.location.href);
      url.searchParams.set('project', slug);
      window.history.replaceState({}, '', url);
      window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const iframeSrc = `/case-study-preview.html?frame=1&bar=0&project=${encodeURIComponent(activeSlug)}`;

  return (
    <div className={`csp-root${initialParams.isFrame ? ' csp-root--frame' : ''}`}>
      {/* Preview-Only Switcher */}
      {!initialParams.isFrame && initialParams.showBar && (
        <aside className="csp-toolbar" aria-label="Case study preview controls">
          <div className="csp-toolbar__inner">
            <div className="csp-toolbar__group">
              <span className="csp-toolbar__badge">Preview</span>
              <span className="csp-toolbar__name">/work/{project.slug}</span>
            </div>

            <div className="csp-toolbar__group csp-toolbar__tabs" role="tablist" aria-label="Select project">
              {projects.map((item) => {
                const isActive = item.slug === activeSlug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`csp-toolbar__tab${isActive ? ' is-active' : ''}`}
                    onClick={() => handleSlugChange(item.slug)}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            <div className="csp-toolbar__group csp-toolbar__viewports" role="group" aria-label="Viewport preview">
              {VIEWPORTS.map((vp) => {
                const Icon = vp.icon;
                const isActive = viewMode === vp.id;
                return (
                  <button
                    key={vp.id}
                    type="button"
                    className={`csp-toolbar__vp-btn${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => handleViewChange(vp.id)}
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span>{vp.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      )}

      {viewMode !== 'desktop' && !initialParams.isFrame ? (
        <main className="csp-device-stage" aria-label={`${activeViewport.label} preview`}>
          <div
            className="csp-device-frame"
            style={{ '--csp-device-w': `${activeViewport.width}px` }}
          >
            <div className="csp-device-frame__bar" aria-hidden="true">
              <span>
                {activeViewport.width}px · {activeViewport.label} Preview
              </span>
            </div>
            <iframe
              key={`${activeSlug}-${viewMode}`}
              title={`${project.title} ${activeViewport.label} preview`}
              src={iframeSrc}
              className="csp-device-frame__iframe"
            />
          </div>
        </main>
      ) : (
        <article className="csp-article">
          {/* ==============================================================
              CHAPTER I — EDITORIAL HERO & OVERVIEW (#FAFAF8 Warm Paper)
              ============================================================== */}
          <header className="csp-hero">
            <div className="csp-container">
              {/* Quiet top navigation row */}
              <div className="csp-hero__topbar">
                <Link to="/work" className="csp-back-link">
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>All work</span>
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="csp-live-link"
                    aria-label={`Visit live website for ${project.title} (opens in a new tab)`}
                  >
                    <span>{project.domain || 'Visit live website'}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* Clean typographic masthead — zero badge clutter */}
              <div className="csp-hero__masthead">
                <div className="csp-hero__kicker">
                  <span className="tabular-num csp-hero__num">{project.number}</span>
                  <span className="csp-hero__sep" aria-hidden="true">/</span>
                  <span>{project.industry}</span>
                  {project.classification && (
                    <>
                      <span className="csp-hero__sep" aria-hidden="true">·</span>
                      <span className="csp-hero__class">{project.classification}</span>
                    </>
                  )}
                </div>

                <h1 className="csp-hero__title">{project.tagline || project.title}</h1>

                <div className="csp-hero__lead-row">
                  <p className="csp-hero__desc">{project.shortDescription}</p>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="csp-cta-btn"
                      aria-label={`Visit live website for ${project.title} (opens in a new tab)`}
                    >
                      <span>Visit live website</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Hairline-ruled 4-column metadata strip */}
              {heroMeta.length > 0 && (
                <dl className="csp-meta-strip" aria-label="Project details">
                  {heroMeta.map((item) => (
                    <div key={item.label} className="csp-meta-strip__cell">
                      <dt className="csp-meta-strip__term">{item.label}</dt>
                      <dd className="csp-meta-strip__val">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* Full-width dominant hero screenshot stage */}
              <div className={`csp-hero__stage${heroMobile ? ' csp-hero__stage--paired' : ''}`}>
                <div className="csp-hero__primary">
                  <EditorialPlate
                    media={heroPrimary}
                    eager
                    tone="light"
                    sizes="(max-width: 900px) 94vw, 1280px"
                  />
                </div>
                {heroMobile && (
                  <div className="csp-hero__companion">
                    <PhonePlate media={heroMobile} tone="light" />
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Overview flows seamlessly on the same #FAFAF8 canvas */}
          {project.overview && (
            <section className="csp-band csp-band--warm csp-overview" aria-labelledby="csp-overview-title">
              <div className="csp-container">
                <div className="csp-split-editorial">
                  <div className="csp-split-editorial__label">
                    <span className="csp-eyebrow">01 / Overview</span>
                  </div>
                  <div className="csp-split-editorial__content">
                    <h2 id="csp-overview-title" className="csp-h2">
                      {project.overview.heading}
                    </h2>
                    <div className="csp-prose">
                      {project.overview.paragraphs?.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ==============================================================
              CHAPTER II — THE CHALLENGE (#0E1116 Obsidian)
              ============================================================== */}
          {project.challenge && (
            <section className="csp-band csp-band--dark csp-challenge" aria-labelledby="csp-challenge-title">
              <div className="csp-container">
                <div className="csp-split-editorial">
                  <div className="csp-split-editorial__label">
                    <span className="csp-eyebrow csp-eyebrow--dark">
                      {project.challenge.eyebrow || '02 / Design objectives'}
                    </span>
                  </div>

                  <div className="csp-split-editorial__content">
                    <h2 id="csp-challenge-title" className="csp-h2 csp-h2--dark">
                      {project.challenge.heading}
                    </h2>
                    <p className="csp-lead csp-lead--dark">{project.challenge.description}</p>

                    {project.challenge.painPoints?.length > 0 && (
                      <ol className="csp-ledger csp-ledger--dark">
                        {project.challenge.painPoints.map((point, idx) => (
                          <li key={point} className="csp-ledger__row">
                            <span className="csp-ledger__num tabular-num">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="csp-ledger__text">{point}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>

                {/* Full-color, large-scale UI plate (replaces cramped grayscale crop) */}
                {project.challenge.visual && (
                  <div className="csp-visual-block">
                    <EditorialPlate
                      media={project.challenge.visual}
                      tone="dark"
                      caption={project.challenge.visual.caption}
                    />
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ==============================================================
              CHAPTER III — APPROACH & SHOWCASE (#FFFFFF Pure Paper)
              ============================================================== */}
          {project.approach && (
            <section className="csp-band csp-band--white csp-approach" aria-labelledby="csp-approach-title">
              <div className="csp-container">
                <div className="csp-split-editorial">
                  <div className="csp-split-editorial__label">
                    <span className="csp-eyebrow">
                      {project.approach.eyebrow || '03 / Approach'}
                    </span>
                  </div>

                  <div className="csp-split-editorial__content">
                    <h2 id="csp-approach-title" className="csp-h2">
                      {project.approach.heading}
                    </h2>
                    <p className="csp-lead">{project.approach.description}</p>

                    {project.approach.pillars?.length > 0 && (
                      <ul className="csp-pillars">
                        {project.approach.pillars.map((pillar) => (
                          <li key={pillar} className="csp-pillars__item">
                            <span className="csp-pillars__dash" aria-hidden="true" />
                            <span>{pillar}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {project.approach.visual?.primary && (
                  <div className="csp-visual-block">
                    <EditorialPlate
                      media={project.approach.visual.primary}
                      tone="light"
                      caption={project.approach.visual.primary.caption}
                    />
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Experience Showcase flows seamlessly on the SAME #FFFFFF canvas */}
          {project.experienceShowcase && (
            <section className="csp-band csp-band--white csp-showcase" aria-labelledby="csp-showcase-title">
              <div className="csp-container">
                <div className="csp-section-divider" aria-hidden="true" />

                <header className="csp-showcase__head">
                  <span className="csp-eyebrow">
                    {project.experienceShowcase.eyebrow || '04 / Experience showcase'}
                  </span>
                  <div className="csp-showcase__head-grid">
                    <h2 id="csp-showcase-title" className="csp-h2">
                      {project.experienceShowcase.heading}
                    </h2>
                    {project.experienceShowcase.subheading && (
                      <p className="csp-lead csp-lead--compact">
                        {project.experienceShowcase.subheading}
                      </p>
                    )}
                  </div>
                </header>

                {/* Anchor Story — Full-Width Dominant Visual Plate */}
                {project.experienceShowcase.anchorStory && (
                  <div className="csp-anchor">
                    <EditorialPlate
                      media={project.experienceShowcase.anchorStory.screens?.[0]}
                      tone="light"
                    />
                    <div className="csp-anchor__meta">
                      <h3 className="csp-h3">
                        {project.experienceShowcase.anchorStory.title}
                      </h3>
                      <p className="csp-body">
                        {project.experienceShowcase.anchorStory.description}
                      </p>
                    </div>
                  </div>
                )}

                {/* Walkthrough Beats — Screenshot-First Alternating Plates */}
                {project.experienceShowcase.highlights?.length > 0 && (
                  <div className="csp-beats">
                    {project.experienceShowcase.highlights.map((beat, idx) => {
                      const primary = beat.screens?.[0];
                      const secondary = beat.screens?.[1];
                      const isMobileDual = beat.composition === 'mobile-dual';
                      const isReversed = idx % 2 === 1;

                      return (
                        <div
                          key={beat.id || beat.title}
                          className={`csp-beat${isReversed ? ' csp-beat--reversed' : ''}`}
                        >
                          <div className="csp-beat__copy">
                            <span className="csp-beat__num tabular-num">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <h3 className="csp-h3">{beat.title}</h3>
                            <p className="csp-body">{beat.description}</p>
                          </div>

                          <div className="csp-beat__visual">
                            {isMobileDual ? (
                              <div className="csp-beat__phones">
                                <PhonePlate media={primary} tone="light" />
                                {secondary && <PhonePlate media={secondary} tone="light" />}
                              </div>
                            ) : (
                              <div
                                className={
                                  beat.composition === 'browser-with-mobile' && secondary
                                    ? 'csp-beat__hybrid'
                                    : ''
                                }
                              >
                                <EditorialPlate media={primary} tone="light" />
                                {beat.composition === 'browser-with-mobile' && secondary && (
                                  <PhonePlate media={secondary} tone="light" />
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Interactive Gallery */}
                {project.experienceShowcase.gallery?.screens?.length > 0 && (
                  <ScreenGallery gallery={project.experienceShowcase.gallery} />
                )}
              </div>
            </section>
          )}

          {/* ==============================================================
              CHAPTER IV — ARCHITECTURE, SYSTEM & STACK (#FAFAF8 Warm Paper)
              ============================================================== */}
          {(project.features?.items?.length > 0 ||
            project.designSystem ||
            project.techStack?.groups?.length > 0) && (
            <div className="csp-chapter-warm">
              {project.features?.items?.length > 0 && (
                <section className="csp-band csp-band--warm csp-features" aria-labelledby="csp-features-title">
                  <div className="csp-container">
                    <div className="csp-features__layout">
                      <header className="csp-features__aside">
                        <span className="csp-eyebrow">
                          {project.features.eyebrow || '05 / Architecture'}
                        </span>
                        <h2 id="csp-features-title" className="csp-h2">
                          {project.features.heading}
                        </h2>
                        {project.features.intro && (
                          <p className="csp-body">{project.features.intro}</p>
                        )}
                      </header>

                      <ol className="csp-ledger csp-ledger--light">
                        {project.features.items.map((item, idx) => (
                          <li key={item.title} className="csp-ledger__row csp-ledger__row--feature">
                            <span className="csp-ledger__num tabular-num">
                              {item.number || String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="csp-ledger__detail">
                              <div className="csp-ledger__head">
                                <h3 className="csp-ledger__title">{item.title}</h3>
                                {item.tag && (
                                  <span className="csp-ledger__tag">{item.tag}</span>
                                )}
                              </div>
                              <p className="csp-body">{item.description}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </section>
              )}

              {project.designSystem && (
                <section className="csp-band csp-band--warm csp-system" aria-labelledby="csp-system-title">
                  <div className="csp-container">
                    <div className="csp-section-divider csp-section-divider--light" aria-hidden="true" />

                    <header className="csp-system__head">
                      <span className="csp-eyebrow">
                        {project.designSystem.eyebrow || '06 / Visual direction'}
                      </span>
                      <div className="csp-showcase__head-grid">
                        <h2 id="csp-system-title" className="csp-h2">
                          {project.designSystem.heading}
                        </h2>
                        {project.designSystem.description && (
                          <p className="csp-lead csp-lead--compact">
                            {project.designSystem.description}
                          </p>
                        )}
                      </div>
                    </header>

                    {project.designSystem.colors?.length > 0 && (
                      <ul className="csp-swatches" aria-label="Colour palette">
                        {project.designSystem.colors.map((swatch) => (
                          <li key={`${swatch.name}-${swatch.hex}`} className="csp-swatch">
                            <span
                              className="csp-swatch__bar"
                              style={{ backgroundColor: swatch.hex }}
                              aria-hidden="true"
                            />
                            <span className="csp-swatch__name">{swatch.name}</span>
                            <code className="csp-swatch__hex">{swatch.hex}</code>
                            {swatch.role && (
                              <span className="csp-swatch__role">{swatch.role}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}

                    {project.designSystem.typography?.length > 0 && (
                      <div className="csp-type-specimens">
                        {project.designSystem.typography.map((spec) => (
                          <div key={`${spec.role}-${spec.family}`} className="csp-type-row">
                            <div className="csp-type-row__meta">
                              <span className="csp-type-row__role">{spec.role}</span>
                              <span className="csp-type-row__family">{spec.family}</span>
                            </div>
                            <p className="csp-type-row__sample">{spec.sample}</p>
                            {spec.notes && (
                              <p className="csp-type-row__notes">{spec.notes}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              )}

              {project.techStack?.groups?.length > 0 && (
                <section className="csp-band csp-band--warm csp-stack" aria-labelledby="csp-stack-title">
                  <div className="csp-container">
                    <div className="csp-section-divider csp-section-divider--light" aria-hidden="true" />
                    <div className="csp-stack__layout">
                      <div>
                        <span className="csp-eyebrow">
                          {project.techStack.eyebrow || '07 / Technical foundation'}
                        </span>
                        <h2 id="csp-stack-title" className="csp-h3 csp-stack__heading">
                          {project.techStack.heading}
                        </h2>
                      </div>

                      <div className="csp-stack__groups">
                        {project.techStack.groups.map((group) => (
                          <div key={group.category} className="csp-stack__group">
                            <h3 className="csp-stack__cat">{group.category}</h3>
                            <p className="csp-stack__items">{group.items.join(' · ')}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </div>
          )}

          {/* ==============================================================
              CHAPTER V — OUTCOME & NEXT PROJECT (#0E1116 Continuous Finale)
              ============================================================== */}
          <footer className="csp-finale">
            {project.outcome && (
              <section className="csp-container csp-outcome" aria-labelledby="csp-outcome-title">
                <div className={`csp-outcome__layout${project.outcome.visual?.primary ? '' : ' csp-outcome__layout--single'}`}>
                  <div className="csp-outcome__copy">
                    <span className="csp-eyebrow csp-eyebrow--dark">
                      {project.outcome.eyebrow || '08 / Conclusion'}
                    </span>
                    <h2 id="csp-outcome-title" className="csp-h2 csp-h2--dark">
                      {project.outcome.heading}
                    </h2>
                    <p className="csp-lead csp-lead--dark">{project.outcome.summary}</p>
                  </div>

                  {project.outcome.visual?.primary && (
                    <div className="csp-outcome__media">
                      <PhonePlate media={project.outcome.visual.primary} tone="dark" />
                    </div>
                  )}
                </div>
              </section>
            )}

            {nextProject && (
              <section className="csp-container csp-next" aria-label="Next case study">
                <div className="csp-section-divider csp-section-divider--dark" aria-hidden="true" />
                <div className="csp-next__layout">
                  <div className="csp-next__copy">
                    <span className="csp-eyebrow csp-eyebrow--dark">
                      Next case study · {nextProject.number}
                    </span>
                    <h2 className="csp-next__title">
                      <button
                        type="button"
                        className="csp-next__title-btn"
                        onClick={() => handleSlugChange(nextProject.slug)}
                      >
                        {nextProject.title}
                      </button>
                    </h2>
                    <p className="csp-lead csp-lead--dark">{nextProject.shortDescription}</p>
                    <div className="csp-next__actions">
                      <button
                        type="button"
                        className="csp-cta-btn csp-cta-btn--light"
                        onClick={() => handleSlugChange(nextProject.slug)}
                      >
                        <span>View case study</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                      <Link to="/work" className="csp-next__all">
                        <ArrowLeft size={15} aria-hidden="true" />
                        <span>All work</span>
                      </Link>
                    </div>
                  </div>

                  {(nextProject.thumbnail || nextProject.heroVisual?.primary) && (
                    <div className="csp-next__preview">
                      <EditorialPlate
                        media={nextProject.thumbnail || nextProject.heroVisual?.primary}
                        tone="dark"
                        sizes="(max-width: 900px) 92vw, 480px"
                      />
                    </div>
                  )}
                </div>
              </section>
            )}
          </footer>
        </article>
      )}
    </div>
  );
}
