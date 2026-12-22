import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import MagneticButton from '../MagneticButton/MagneticButton';
import MediaPicture from './MediaPicture';
import BrowserMockup, { BrowserComposition } from './BrowserMockup';
import DeviceMockup, { DeviceStage } from './DeviceMockup';
import './CaseStudySections.css';

/* ==========================================================================
   Section 2: Project Overview
   ========================================================================== */
export function CaseStudyOverview({ project }) {
  const overview = project.overview;
  if (
    !overview &&
    !project.industry &&
    !project.classification &&
    !project.client &&
    !project.year
  ) {
    return null;
  }

  const defaultMetadata = [
    project.classification && {
      label: 'Classification',
      value: project.classification,
    },
    project.industry && { label: 'Industry', value: project.industry },
    project.client && { label: 'Client', value: project.client },
    project.location && { label: 'Location', value: project.location },
    project.year && { label: 'Year', value: project.year },
    project.services?.length > 0 && {
      label: 'Disciplines',
      value: project.services.join(', '),
    },
    project.domain && { label: 'Live Platform', value: project.domain },
  ].filter(Boolean);

  const metadata =
    overview?.metadata?.length > 0 ? overview.metadata : defaultMetadata;
  const paragraphs = overview?.paragraphs || [project.shortDescription];

  return (
    <section
      className="cs-section cs-overview"
      aria-labelledby="cs-overview-heading"
    >
      <div className="container cs-overview__grid">
        <div className="cs-overview__narrative" data-reveal="true">
          <span className="eyebrow">01 / PROJECT OVERVIEW</span>
          <h2 id="cs-overview-heading" className="display-h2 cs-overview__heading">
            {overview?.heading || 'Context & objectives'}
          </h2>
          <div className="cs-overview__paragraphs">
            {paragraphs.map((text, idx) => (
              <p key={idx} className="cs-overview__body">
                {text}
              </p>
            ))}
          </div>
        </div>

        {metadata.length > 0 && (
          <aside className="cs-overview__ledger" data-reveal="true" aria-label="Project metadata">
            <dl className="cs-meta-dl">
              {metadata.map((item) => (
                <div key={item.label} className="cs-meta-dl__row">
                  <dt className="cs-meta-dl__term">{item.label}</dt>
                  <dd className="cs-meta-dl__val">{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
   Section 3: The Challenge
   ========================================================================== */
export function CaseStudyChallenge({ challenge }) {
  if (!challenge) return null;

  const hasVisual = Boolean(challenge.visual);

  return (
    <section
      className="cs-section cs-challenge"
      aria-labelledby="cs-challenge-heading"
    >
      <div
        className={`container cs-challenge__grid${
          hasVisual ? '' : ' cs-challenge__grid--split-chips'
        }`}
      >
        <div className="cs-challenge__copy" data-reveal="true">
          <span className="eyebrow cs-eyebrow--warm">
            {challenge.eyebrow || '02 / DESIGN OBJECTIVES'}
          </span>
          <h2 id="cs-challenge-heading" className="display-h2 cs-challenge__heading">
            {challenge.heading}
          </h2>
          <p className="cs-challenge__desc">{challenge.description}</p>

          {hasVisual && challenge.painPoints?.length > 0 && (
            <ul
              className="cs-challenge__chips"
              aria-label="Key design objectives"
              data-reveal-group="true"
            >
              {challenge.painPoints.map((point) => (
                <li
                  key={point}
                  className="cs-challenge__chip"
                  data-reveal-item="true"
                >
                  <span className="cs-challenge__chip-dot" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!hasVisual && challenge.painPoints?.length > 0 && (
          <ul
            className="cs-challenge__chips cs-challenge__chips--aside"
            aria-label="Key design objectives"
            data-reveal-group="true"
          >
            {challenge.painPoints.map((point) => (
              <li
                key={point}
                className="cs-challenge__chip"
                data-reveal-item="true"
              >
                <span className="cs-challenge__chip-dot" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {hasVisual && (
          <div className="cs-challenge__visual" data-reveal="true">
            <div className="cs-challenge__arc" aria-hidden="true" />
            <div className="cs-challenge__frames">
              <div className="cs-challenge__frame cs-challenge__frame--primary">
                <MediaPicture
                  media={challenge.visual}
                  className="cs-challenge__img"
                />
              </div>
              {challenge.secondaryVisual && (
                <div className="cs-challenge__frame cs-challenge__frame--secondary">
                  <MediaPicture
                    media={challenge.secondaryVisual}
                    className="cs-challenge__img"
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
   Section 4: The Approach / Strategy
   ========================================================================== */
export function CaseStudyApproach({ approach }) {
  if (!approach) return null;

  const visual = approach.visual;
  const hasVisual = Boolean(visual?.primary);

  return (
    <section
      className="cs-section cs-approach"
      aria-labelledby="cs-approach-heading"
    >
      <div
        className={`container cs-approach__grid${
          hasVisual ? '' : ' cs-approach__grid--single'
        }`}
      >
        <div className="cs-approach__copy" data-reveal="true">
          <span className="eyebrow">
            {approach.eyebrow || '03 / APPROACH & STRATEGY'}
          </span>
          <h2 id="cs-approach-heading" className="display-h2 cs-approach__heading">
            {approach.heading}
          </h2>
          <p className="cs-approach__desc">{approach.description}</p>

          {approach.pillars?.length > 0 && (
            <ul
              className="cs-approach__pillars"
              aria-label="Strategic pillars"
              data-reveal-group="true"
            >
              {approach.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="cs-approach__pill"
                  data-reveal-item="true"
                >
                  <span className="cs-approach__check" aria-hidden="true">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {hasVisual && (
          <div className="cs-approach__visual" data-reveal="true">
            <div className="cs-approach__orb" aria-hidden="true" />
            {visual.mode === 'mobile-pedestal' ? (
              <DeviceStage mode="pedestal" screens={[visual.primary]} />
            ) : visual.mode === 'browser-with-mobile' ? (
              <BrowserComposition
                mode="hybrid"
                primary={visual.primary}
                mobile={visual.secondary}
              />
            ) : visual.mode === 'image' ? (
              <figure className="cs-approach__raw-figure">
                <MediaPicture
                  media={visual.primary}
                  className="cs-approach__raw-img"
                />
                {visual.primary.caption && (
                  <figcaption className="cs-approach__raw-caption">
                    {visual.primary.caption}
                  </figcaption>
                )}
              </figure>
            ) : (
              <BrowserMockup media={visual.primary} variant="featured" />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
   Section 5: Product / Website Experience Showcase
   ========================================================================== */
function ShowcaseComposition({ composition, screens = [] }) {
  const valid = screens.filter(Boolean);
  if (valid.length === 0) return null;

  const [first, second] = valid;

  if (composition === 'mobile-dual') {
    return (
      <DeviceStage
        mode={second ? 'paired-angle' : 'pedestal'}
        screens={valid}
      />
    );
  }

  if (composition === 'mobile-single') {
    return <DeviceStage mode="pedestal" screens={[first]} />;
  }

  if (composition === 'browser-layered') {
    return (
      <BrowserComposition
        mode={second ? 'layered' : 'single'}
        primary={first}
        secondary={second}
      />
    );
  }

  if (composition === 'browser-with-mobile') {
    return (
      <BrowserComposition mode="hybrid" primary={first} mobile={second} />
    );
  }

  return <BrowserMockup media={first} variant="featured" />;
}

function InteractiveScreenGallery({ gallery }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const screens = gallery?.screens?.filter(Boolean) || [];
  const headingId = useId();

  if (screens.length === 0) return null;

  const currentIndex = Math.min(activeIndex, screens.length - 1);
  const currentScreen = screens[currentIndex];
  const isMobileGallery = gallery.kind === 'mobile';

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + screens.length) % screens.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % screens.length);
  };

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
    <div
      className="cs-gallery"
      aria-labelledby={headingId}
      onKeyDown={handleKeyDown}
    >
      <div className="cs-gallery__header" data-reveal="true">
        {gallery.title && (
          <h3 id={headingId} className="display-h3 cs-gallery__title">
            {gallery.title}
          </h3>
        )}
        {gallery.subtitle && (
          <p className="cs-gallery__subtitle">{gallery.subtitle}</p>
        )}
      </div>

      {isMobileGallery ? (
        <div className="cs-gallery__mobile-stage">
          <div className="cs-gallery__track-wrap" aria-live="polite">
            <div className="cs-gallery__mobile-strip">
              {screens.map((screen, idx) => {
                const offset = idx - currentIndex;
                const isCenter = idx === currentIndex;
                const isVisible = Math.abs(offset) <= 2;

                if (!isVisible) return null;

                return (
                  <button
                    key={`${screen.alt}-${idx}`}
                    type="button"
                    className={`cs-gallery__strip-item${
                      isCenter ? ' is-center' : ''
                    }`}
                    style={{ '--gallery-offset': offset }}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View screen ${idx + 1}: ${
                      screen.pageLabel || screen.alt
                    }`}
                    aria-current={isCenter ? 'true' : undefined}
                  >
                    {isCenter ? (
                      <DeviceMockup
                        media={screen}
                        size="md"
                        angle="upright"
                        priority={false}
                      />
                    ) : (
                      <div className="cs-gallery__side-screen">
                        <MediaPicture
                          media={screen}
                          lowPriority
                          className="cs-gallery__side-img"
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cs-gallery__controls">
            <button
              type="button"
              className="cs-gallery__nav-btn"
              onClick={handlePrev}
              aria-label="Previous screen"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <span className="cs-gallery__counter tabular-num" aria-live="polite">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(screens.length).padStart(2, '0')}
              {currentScreen.pageLabel ? ` — ${currentScreen.pageLabel}` : ''}
            </span>

            <button
              type="button"
              className="cs-gallery__nav-btn"
              onClick={handleNext}
              aria-label="Next screen"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="cs-gallery__browser-stage">
          <div className="cs-gallery__browser-main" aria-live="polite">
            <BrowserMockup media={currentScreen} variant="hero" />
          </div>

          <div className="cs-gallery__browser-controls">
            <div className="cs-gallery__screen-tabs" role="tablist" aria-label="Interface screens">
              {screens.map((screen, idx) => {
                const isSelected = idx === currentIndex;
                return (
                  <button
                    key={`${screen.pageLabel || idx}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`cs-gallery__screen-tab${
                      isSelected ? ' is-selected' : ''
                    }`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="tabular-num cs-gallery__tab-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{screen.pageLabel || `Screen ${idx + 1}`}</span>
                  </button>
                );
              })}
            </div>

            <div className="cs-gallery__arrows">
              <button
                type="button"
                className="cs-gallery__nav-btn"
                onClick={handlePrev}
                aria-label="Previous interface screen"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="cs-gallery__nav-btn"
                onClick={handleNext}
                aria-label="Next interface screen"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CaseStudyExperienceShowcase({ showcase }) {
  if (!showcase) return null;

  const { anchorStory, highlights = [], gallery } = showcase;

  return (
    <section
      className="cs-section cs-showcase"
      aria-labelledby="cs-showcase-heading"
    >
      <div className="cs-showcase__bg-grid" aria-hidden="true" />

      <div className="container cs-showcase__container">
        <header className="cs-showcase__header" data-reveal="true">
          <span className="eyebrow">
            {showcase.eyebrow || '04 / PRODUCT EXPERIENCE'}
          </span>
          <h2 id="cs-showcase-heading" className="display-h2 cs-showcase__heading">
            {showcase.heading || 'Crafted interface & interaction'}
          </h2>
          {showcase.subheading && (
            <p className="cs-showcase__subheading">{showcase.subheading}</p>
          )}
        </header>

        {anchorStory && (
          <div className="cs-anchor-banner" data-reveal="true">
            <div className="cs-anchor-banner__copy">
              <h3 className="display-h3 cs-anchor-banner__title">
                {anchorStory.title}
              </h3>
              <p className="cs-anchor-banner__desc">{anchorStory.description}</p>
            </div>

            <div className="cs-anchor-banner__stage">
              {anchorStory.mode === 'mobile-overlap' ? (
                <DeviceStage
                  mode="banner-overlap"
                  screens={anchorStory.screens}
                  tone="silver"
                />
              ) : anchorStory.mode === 'browser-with-mobile' ? (
                <BrowserComposition
                  mode="hybrid"
                  primary={anchorStory.screens?.[0]}
                  mobile={anchorStory.screens?.[1]}
                  chrome="dark"
                />
              ) : (
                <BrowserComposition
                  mode={anchorStory.screens?.length > 1 ? 'layered' : 'single'}
                  primary={anchorStory.screens?.[0]}
                  secondary={anchorStory.screens?.[1]}
                  chrome="dark"
                />
              )}
            </div>
          </div>
        )}

        {highlights.length > 0 && (
          <div className="cs-walkthrough">
            {highlights.map((beat, idx) => {
              const align =
                beat.align || (idx % 2 === 0 ? 'left' : 'right');

              return (
                <div
                  key={beat.id || beat.title}
                  className={`cs-walkthrough__beat cs-walkthrough__beat--${align}`}
                >
                  <div className="cs-walkthrough__card" data-reveal="true">
                    <span className="cs-walkthrough__index tabular-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="cs-walkthrough__title">{beat.title}</h3>
                    <p className="cs-walkthrough__desc">{beat.description}</p>
                  </div>

                  <div className="cs-walkthrough__visual" data-reveal="true">
                    <ShowcaseComposition
                      composition={beat.composition}
                      screens={beat.screens}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {gallery?.screens?.length > 0 && (
          <InteractiveScreenGallery gallery={gallery} />
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
   Section 6: Features / Functionality (Editorial Index Layout)
   ========================================================================== */
export function CaseStudyFeatures({ features }) {
  if (!features || !features.items?.length) return null;

  return (
    <section
      className="cs-section cs-features"
      aria-labelledby="cs-features-heading"
    >
      <div className="container cs-features__grid">
        <header className="cs-features__intro" data-reveal="true">
          <span className="eyebrow">
            {features.eyebrow || '05 / FEATURES & FUNCTIONALITY'}
          </span>
          <h2 id="cs-features-heading" className="display-h2 cs-features__heading">
            {features.heading || 'Engineered for everyday usability'}
          </h2>
          {features.intro && (
            <p className="cs-features__sub">{features.intro}</p>
          )}
        </header>

        <ol className="cs-features__ledger" data-reveal-group="true">
          {features.items.map((item, idx) => (
            <li
              key={item.title}
              className="cs-features__row"
              data-reveal-item="true"
            >
              <span className="cs-features__num tabular-num">
                {item.number || String(idx + 1).padStart(2, '0')}
              </span>
              <div className="cs-features__content">
                <div className="cs-features__title-row">
                  <h3 className="cs-features__title">{item.title}</h3>
                  {item.tag && (
                    <span className="cs-features__tag">{item.tag}</span>
                  )}
                </div>
                <p className="cs-features__desc">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ==========================================================================
   Section 7: Design System / Visual Direction
   ========================================================================== */
export function CaseStudyDesignSystem({ designSystem }) {
  if (!designSystem) return null;

  const { colors = [], typography = [], principles = [] } = designSystem;

  return (
    <section
      className="cs-section cs-design-system"
      aria-labelledby="cs-ds-heading"
    >
      <div className="container">
        <header className="cs-design-system__header" data-reveal="true">
          <span className="eyebrow">
            {designSystem.eyebrow || '06 / DESIGN SYSTEM'}
          </span>
          <h2 id="cs-ds-heading" className="display-h2 cs-design-system__heading">
            {designSystem.heading || 'Visual direction & tokens'}
          </h2>
          {designSystem.description && (
            <p className="cs-design-system__desc">{designSystem.description}</p>
          )}
        </header>

        <div className="cs-design-system__panels" data-reveal-group="true">
          {colors.length > 0 && (
            <div className="cs-ds-panel" data-reveal-item="true">
              <h3 className="cs-ds-panel__title">Colour Palette</h3>
              <ul className="cs-ds-swatches">
                {colors.map((swatch) => (
                  <li key={`${swatch.name}-${swatch.hex}`} className="cs-ds-swatch">
                    <span
                      className="cs-ds-swatch__chip"
                      style={{ '--swatch-hex': swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="cs-ds-swatch__meta">
                      <span className="cs-ds-swatch__name">{swatch.name}</span>
                      <code className="cs-ds-swatch__hex">{swatch.hex}</code>
                      {swatch.role && (
                        <span className="cs-ds-swatch__role">{swatch.role}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {typography.length > 0 && (
            <div className="cs-ds-panel" data-reveal-item="true">
              <h3 className="cs-ds-panel__title">Typography</h3>
              <ul className="cs-ds-type-list">
                {typography.map((spec) => (
                  <li key={`${spec.role}-${spec.family}`} className="cs-ds-type-item">
                    <div className="cs-ds-type-item__head">
                      <span className="cs-ds-type-item__role">{spec.role}</span>
                      <span className="cs-ds-type-item__family">{spec.family}</span>
                    </div>
                    <p className="cs-ds-type-item__sample">{spec.sample}</p>
                    {spec.notes && (
                      <p className="cs-ds-type-item__notes">{spec.notes}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {principles.length > 0 && (
          <ul className="cs-ds-principles" data-reveal="true">
            {principles.map((rule) => (
              <li key={rule} className="cs-ds-principle">
                <span className="cs-ds-principle__dot" aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
   Section 8: Technology Stack (Minimal Architectural Treatment)
   ========================================================================== */
export function CaseStudyTechStack({ techStack }) {
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const tabIdPrefix = useId();

  if (!techStack || !techStack.groups?.length) return null;

  const groups = techStack.groups;
  const safeIdx = Math.min(activeGroupIdx, groups.length - 1);
  const activeGroup = groups[safeIdx];
  const hasTabs = groups.length > 1;

  const handleTabKeyDown = (event, index) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveGroupIdx((index + 1) % groups.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveGroupIdx((index - 1 + groups.length) % groups.length);
    }
  };

  return (
    <section
      className="cs-section cs-tech"
      aria-labelledby="cs-tech-heading"
    >
      <div className="container">
        <header className="cs-tech__header" data-reveal="true">
          <span className="eyebrow">
            {techStack.eyebrow || '07 / TECHNOLOGY STACK'}
          </span>
          <h2 id="cs-tech-heading" className="display-h2 cs-tech__heading">
            {techStack.heading || 'Tools & architecture'}
          </h2>
          {techStack.description && (
            <p className="cs-tech__desc">{techStack.description}</p>
          )}
        </header>

        {hasTabs && (
          <div
            className="cs-tech__tabs"
            role="tablist"
            aria-label="Technology layers"
            data-reveal="true"
          >
            {groups.map((group, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={group.category}
                  type="button"
                  role="tab"
                  id={`${tabIdPrefix}-tab-${idx}`}
                  aria-selected={isSelected}
                  aria-controls={`${tabIdPrefix}-panel-${idx}`}
                  className={`cs-tech__tab${isSelected ? ' is-selected' : ''}`}
                  onClick={() => setActiveGroupIdx(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {group.category}
                </button>
              );
            })}
          </div>
        )}

        <div
          id={`${tabIdPrefix}-panel-${safeIdx}`}
          role={hasTabs ? 'tabpanel' : undefined}
          aria-labelledby={hasTabs ? `${tabIdPrefix}-tab-${safeIdx}` : undefined}
          className="cs-tech__panel"
          data-reveal="true"
        >
          <ul className="cs-tech__grid" aria-label={`${activeGroup.category} technologies`}>
            {activeGroup.items.map((tech) => (
              <li key={tech} className="cs-tech__item">
                <span className="cs-tech__marker" aria-hidden="true" />
                <span className="cs-tech__name">{tech}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Section 9: Project Outcome (Rendered ONLY with real outcome data)
   ========================================================================== */
export function CaseStudyOutcome({ outcome }) {
  if (!outcome) return null;

  const hasVisual = Boolean(outcome.visual?.primary);

  return (
    <section
      className="cs-section cs-outcome"
      aria-labelledby="cs-outcome-heading"
    >
      <div
        className={`container cs-outcome__grid${
          hasVisual ? '' : ' cs-outcome__grid--single'
        }`}
      >
        <div className="cs-outcome__copy" data-reveal="true">
          <span className="eyebrow eyebrow--on-dark">
            {outcome.eyebrow || '08 / PROJECT OUTCOME'}
          </span>
          <h2 id="cs-outcome-heading" className="display-h2 cs-outcome__heading">
            {outcome.heading}
          </h2>
          <p className="cs-outcome__summary">{outcome.summary}</p>

          {outcome.metrics?.length > 0 && (
            <dl className="cs-outcome__metrics" data-reveal-group="true">
              {outcome.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="cs-outcome__metric"
                  data-reveal-item="true"
                >
                  <dd className="cs-outcome__metric-val tabular-num">
                    {metric.value}
                  </dd>
                  <dt className="cs-outcome__metric-label">{metric.label}</dt>
                </div>
              ))}
            </dl>
          )}
        </div>

        {hasVisual && (
          <div className="cs-outcome__visual" data-reveal="true">
            {outcome.visual.mode === 'mobile-bleed' ? (
              <DeviceStage
                mode="cropped-bleed"
                screens={[outcome.visual.primary]}
              />
            ) : (
              <BrowserMockup
                media={outcome.visual.primary}
                variant="featured"
                chrome="dark"
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
   Section 11: Closing CTA (Shared Work & Case Study Footer Bridge)
   ========================================================================== */
export function WorkClosingCta({ content }) {
  const hasEyebrow = content?.eyebrow !== null;
  const eyebrow = content?.eyebrow || 'START A CONVERSATION';
  const title = content?.title || 'Have something worth building?';
  const description =
    content?.description ||
    'Tell us what you are building or trying to simplify. We will respond with practical perspective on design, architecture, and scope.';
  const primaryLabel = content?.primaryCta?.label || 'Start a Project';
  const primaryHref = content?.primaryCta?.href || '/contact';
  const secondaryLabel = content?.secondaryCta?.label || 'Explore Services';
  const secondaryHref = content?.secondaryCta?.href || '/services';
  const secondaryAsLink = content?.secondaryVariant === 'link';

  return (
    <section className="work-closing-cta" aria-labelledby="work-closing-cta-title">
      <div className="container work-closing-cta__inner" data-reveal="true">
        <div className="work-closing-cta__copy">
          {hasEyebrow && (
            <span className="eyebrow eyebrow--on-dark">{eyebrow}</span>
          )}
          <h2 id="work-closing-cta-title" className="display-h2 work-closing-cta__title">
            {title}
          </h2>
          <p className="work-closing-cta__desc">{description}</p>
        </div>

        <div className="work-closing-cta__actions">
          <MagneticButton
            as={Link}
            to={primaryHref}
            className="btn btn--primary"
          >
            <span>{primaryLabel}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </MagneticButton>

          {secondaryAsLink ? (
            <Link to={secondaryHref} className="work-closing-cta__link">
              <span>{secondaryLabel}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <Link to={secondaryHref} className="btn btn--outline-dark">
              <span>{secondaryLabel}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
