import { useEffect, useId, useMemo, useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import HomeHero from '../pages/Home/sections/HomeHero';
import WhyChooseUsSection from '../pages/Home/sections/WhyChooseUsSection';
import ProjectCard from '../components/work/ProjectCard';
import { projects, workPageContent } from '../data/projects';
import { scheduleScrollTriggerRefresh } from '../utils/motion';

const VARIANTS = [
  {
    id: 'split-horizon',
    label: 'Split Horizon',
    summary:
      'Warm paper continuation (#FAFAF8) bridging cleanly across a solid obsidian plinth (#0E1116) into Why Scalarow (#F08D0C).',
  },
  {
    id: 'aqua-rail',
    label: 'Aqua Left Rail',
    summary:
      'Soft Scalarow aqua canvas (#E9FAF8) pairing an editorial left-rail heading directly beside the project card.',
  },
  {
    id: 'obsidian-chapter',
    label: 'Obsidian Chapter',
    summary:
      'Full obsidian chapter (#0E1116) with a column-aligned split masthead that locks directly to the white Hutomate card.',
  },
];

const { eyebrow, title, description } = workPageContent.hero;

/**
 * Isolated visual preview of the redesigned Our Work section.
 * Reuses the exact unmodified HomeHero, ProjectCard (featured Hutomate),
 * and WhyChooseUsSection components for authentic visual context and transitions.
 */
export default function OurWorkPreview() {
  const headingId = useId();

  const initialParams = useMemo(() => {
    if (typeof window === 'undefined') {
      return { variant: 'split-horizon', view: 'desktop', isFrame: false, showBar: true };
    }
    const params = new URLSearchParams(window.location.search);
    const paramVariant = params.get('variant');
    const validVariant = VARIANTS.some((v) => v.id === paramVariant)
      ? paramVariant
      : 'split-horizon';
    return {
      variant: validVariant,
      view: params.get('view') === 'mobile' ? 'mobile' : 'desktop',
      isFrame: params.get('frame') === '1',
      showBar: params.get('bar') !== '0',
    };
  }, []);

  const [variant, setVariant] = useState(initialParams.variant);
  const [viewMode, setViewMode] = useState(initialParams.view);

  const featuredProject = projects[0];
  const activeMeta = VARIANTS.find((v) => v.id === variant) || VARIANTS[0];

  useEffect(() => {
    scheduleScrollTriggerRefresh();
  }, [variant, viewMode]);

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

  const iframeSrc = `/our-work-preview.html?frame=1&bar=0&variant=${encodeURIComponent(variant)}`;

  return (
    <div className={`owp-root${initialParams.isFrame ? ' owp-root--frame' : ''}`}>
      {/* Minimal preview switcher — not part of the website design */}
      {!initialParams.isFrame && initialParams.showBar && (
        <aside className="owp-toolbar" aria-label="Design preview controls">
          <div className="owp-toolbar__inner">
            <div className="owp-toolbar__group owp-toolbar__group--identity">
              <span className="owp-toolbar__badge">Preview</span>
              <span className="owp-toolbar__name">Our Work Section</span>
            </div>

            <div className="owp-toolbar__group owp-toolbar__tabs" role="tablist" aria-label="Composition direction">
              {VARIANTS.map((item) => {
                const isActive = item.id === variant;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`owp-toolbar__tab${isActive ? ' is-active' : ''}`}
                    onClick={() => handleVariantChange(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="owp-toolbar__group owp-toolbar__viewport" role="group" aria-label="Viewport preview">
              <button
                type="button"
                className={`owp-toolbar__view-btn${viewMode === 'desktop' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'desktop'}
                onClick={() => handleViewChange('desktop')}
              >
                <Monitor size={14} aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                className={`owp-toolbar__view-btn${viewMode === 'mobile' ? ' is-active' : ''}`}
                aria-pressed={viewMode === 'mobile'}
                onClick={() => handleViewChange('mobile')}
              >
                <Smartphone size={14} aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div className="owp-toolbar__note">
            <p>{activeMeta.summary}</p>
          </div>
        </aside>
      )}

      {viewMode === 'mobile' && !initialParams.isFrame ? (
        <main className="owp-device-stage" aria-label="Mobile 390px preview">
          <div className="owp-phone-frame">
            <div className="owp-phone-frame__bar" aria-hidden="true">
              <span className="owp-phone-frame__label">390 × 844 · Mobile Preview</span>
            </div>
            <iframe
              key={variant}
              title={`Our Work mobile preview — ${activeMeta.label}`}
              src={iframeSrc}
              className="owp-phone-frame__iframe"
            />
          </div>
        </main>
      ) : (
        <main className="owp-canvas">
          {/* Authentic Previous Section: HomeHero (compact top framing, full content & 6-service strip) */}
          <div className="owp-hero-context" aria-label="Previous section: Homepage Hero">
            <HomeHero deferEntrance />
          </div>

          {/* ==============================================================
              REDESIGNED OUR WORK SECTION — 3 Editorial Compositions
              (Reuses unmodified <ProjectCard variant="featured" priority />)
              ============================================================== */}
          <section
            id="our-work-preview"
            className={`owp-section owp-section--${variant}`}
            aria-labelledby={headingId}
          >
            {variant === 'split-horizon' && (
              <>
                {/* Top warm band matches hero paper; solid obsidian plinth rises cleanly behind lower card */}
                <div className="owp-split__plinth" aria-hidden="true" />

                <div className="owp-container owp-split__inner">
                  <header className="owp-masthead owp-masthead--light">
                    <div className="owp-masthead__left">
                      <span className="owp-eyebrow">
                        <span className="owp-eyebrow__mark" aria-hidden="true" />
                        <span>{eyebrow}</span>
                      </span>
                      <h2 id={headingId} className="owp-heading">
                        {title}
                      </h2>
                    </div>

                    <div className="owp-masthead__right">
                      <p className="owp-desc">{description}</p>
                      <span className="owp-index tabular-num" aria-hidden="true">
                        01 Featured
                      </span>
                    </div>
                  </header>

                  <div className="owp-card-slot owp-card-slot--bridged">
                    <ProjectCard
                      project={featuredProject}
                      variant="featured"
                      priority
                    />
                  </div>

                  {/* Quiet grounding folio footer inside obsidian plinth before Why Scalarow */}
                  <div className="owp-split__foot">
                    <span className="owp-split__foot-note">
                      Selected live launch · Hutomate
                    </span>
                    <span className="owp-split__foot-next tabular-num">
                      Next — Why Scalarow
                    </span>
                  </div>
                </div>
              </>
            )}

            {variant === 'aqua-rail' && (
              <div className="owp-container owp-rail__inner">
                <header className="owp-rail__aside">
                  <span className="owp-eyebrow owp-eyebrow--teal">
                    <span className="owp-eyebrow__mark owp-eyebrow__mark--teal" aria-hidden="true" />
                    <span>{eyebrow}</span>
                  </span>

                  <h2 id={headingId} className="owp-heading owp-heading--rail">
                    {title}
                  </h2>

                  <div className="owp-rail__rule" aria-hidden="true" />

                  <p className="owp-desc owp-desc--rail">{description}</p>

                  <div className="owp-rail__meta">
                    <span className="owp-rail__meta-label">Featured build</span>
                    <span className="owp-rail__meta-val tabular-num">01 / Hutomate</span>
                  </div>
                </header>

                <div className="owp-rail__stage">
                  <div className="owp-card-slot owp-card-slot--aqua">
                    <ProjectCard
                      project={featuredProject}
                      variant="featured"
                      priority
                    />
                  </div>
                </div>

                <div className="owp-rail__foot">
                  <span className="owp-rail__foot-note">
                    Selected live launch · Hutomate
                  </span>
                  <span className="owp-rail__foot-next tabular-num">
                    Next — Why Scalarow
                  </span>
                </div>
              </div>
            )}

            {variant === 'obsidian-chapter' && (
              <div className="owp-container owp-obsidian__inner">
                <header className="owp-masthead owp-masthead--dark">
                  <div className="owp-masthead__left">
                    <span className="owp-eyebrow owp-eyebrow--dark">
                      <span className="owp-eyebrow__mark" aria-hidden="true" />
                      <span>{eyebrow}</span>
                    </span>
                    <h2 id={headingId} className="owp-heading owp-heading--dark">
                      {title}
                    </h2>
                  </div>

                  <div className="owp-masthead__right owp-masthead__right--dark">
                    <p className="owp-desc owp-desc--dark">{description}</p>
                    <span className="owp-index owp-index--dark tabular-num" aria-hidden="true">
                      01 Featured
                    </span>
                  </div>
                </header>

                <div className="owp-card-slot owp-card-slot--obsidian">
                  <ProjectCard
                    project={featuredProject}
                    variant="featured"
                    priority
                  />
                </div>

                <div className="owp-obsidian__foot">
                  <span className="owp-split__foot-note">
                    Selected live launch · Hutomate
                  </span>
                  <span className="owp-split__foot-next tabular-num">
                    Next — Why Scalarow
                  </span>
                </div>
              </div>
            )}
          </section>

          {/* Subtle solid transition edge into Why Scalarow (#F08D0C) for Aqua Rail only */}
          {variant === 'aqua-rail' && (
            <div className="owp-aqua-to-orange-seam" aria-hidden="true" />
          )}

          {/* Authentic Following Section: WhyChooseUsSection (#F08D0C) */}
          <div className="owp-next-context" aria-label="Following section: Why Scalarow">
            <WhyChooseUsSection id="why-scalarow" seamlessBottom />
          </div>
        </main>
      )}
    </div>
  );
}
