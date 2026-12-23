import { useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import {
  BaselineNavbarPreview,
  ConceptArchitecturalSplit,
  ConceptIndexBar,
  ConceptSegmentedInstrument,
} from './NavbarConcepts';
import {
  BASELINE_CRITIQUE,
  CONCEPT_META,
  PREVIEW_ROUTES,
} from './navbarConceptsData';

const VIEWPORT_OPTIONS = [
  { key: 'desktop', label: 'Desktop', icon: Monitor },
  { key: 'tablet', label: 'Tablet', icon: Tablet },
  { key: 'mobile', label: 'Mobile', icon: Smartphone },
];

const SURFACE_OPTIONS = [
  { key: 'hero', label: 'Hero' },
  { key: 'white', label: 'White' },
  { key: 'scrolled', label: 'Scrolled' },
];

const STATE_OPTIONS = [
  { key: 'default', label: 'Default' },
  { key: 'hover', label: 'Hover' },
  { key: 'dropdown', label: 'Dropdown' },
  { key: 'book', label: 'Book Call' },
];

const CONCEPT_COMPONENTS = {
  'architectural-split': ConceptArchitecturalSplit,
  'index-bar': ConceptIndexBar,
  'segmented-instrument': ConceptSegmentedInstrument,
};

export default function NavbarPreview() {
  const [viewMode, setViewMode] = useState('all'); // 'all' | concept.id
  const [activeRoute, setActiveRoute] = useState('home');
  const [surface, setSurface] = useState('hero');
  const [viewportMode, setViewportMode] = useState('desktop');
  const [statePreset, setStatePreset] = useState('default');
  const [showBaseline, setShowBaseline] = useState(true);

  // Per-concept overrides when user interacts directly with a concept's dropdown/book/mobile menu
  const [openDropdowns, setOpenDropdowns] = useState({});
  const [openBooks, setOpenBooks] = useState({});
  const [openMobiles, setOpenMobiles] = useState({});

  const applyPreset = (nextPreset) => {
    setStatePreset(nextPreset);
    if (nextPreset === 'dropdown') {
      if (viewportMode === 'mobile') {
        setOpenMobiles({
          'architectural-split': true,
          'index-bar': true,
          'segmented-instrument': true,
        });
        setOpenDropdowns({});
        setOpenBooks({});
      } else {
        setOpenDropdowns({
          'architectural-split': true,
          'index-bar': true,
          'segmented-instrument': true,
        });
        setOpenBooks({});
        setOpenMobiles({});
      }
    } else if (nextPreset === 'book') {
      setOpenBooks({
        'architectural-split': true,
        'index-bar': true,
        'segmented-instrument': true,
      });
      setOpenDropdowns({});
      setOpenMobiles({});
    } else {
      setOpenDropdowns({});
      setOpenBooks({});
      setOpenMobiles({});
    }
  };

  const handleViewportChange = (nextViewport) => {
    setViewportMode(nextViewport);
    if (nextViewport !== 'mobile') {
      setOpenMobiles({});
    } else if (statePreset === 'dropdown') {
      setOpenDropdowns({});
      setOpenMobiles({
        'architectural-split': true,
        'index-bar': true,
        'segmented-instrument': true,
      });
    }
  };

  const visibleConcepts =
    viewMode === 'all'
      ? CONCEPT_META
      : CONCEPT_META.filter((c) => c.id === viewMode);

  const frameClass =
    viewportMode === 'mobile'
      ? 'pv-frame pv-frame--mobile'
      : viewportMode === 'tablet'
      ? 'pv-frame pv-frame--tablet'
      : 'pv-frame pv-frame--desktop';

  return (
    <div className="pv-shell">
      {/* Intro Header */}
      <header className="pv-top">
        <div className="pv-top__inner">
          <div className="pv-top__title-block">
            <span className="pv-eyebrow">
              <span className="pv-eyebrow__dot" aria-hidden="true" />
              <span>scalarow · standalone navbar study</span>
            </span>
            <h1 className="pv-heading">Three navigation directions.</h1>
            <p className="pv-subtitle">
              Built in isolation using Scalarow’s actual Satoshi + Inter typography,
              light surfaces, teal/orange accents, and live route taxonomy. No main
              website files have been modified.
            </p>
          </div>

          <button
            type="button"
            className={`pv-baseline-toggle${showBaseline ? ' is-on' : ''}`}
            aria-pressed={showBaseline}
            onClick={() => setShowBaseline((prev) => !prev)}
          >
            {showBaseline ? 'Hide current navbar' : 'Show current navbar'}
          </button>
        </div>
      </header>

      {/* Sticky Compact Control Dock */}
      <div className="pv-dock" role="region" aria-label="Preview controls">
        <div className="pv-dock__inner">
          <div className="pv-dock__group">
            <span className="pv-dock__label">Concept</span>
            <div className="pv-seg">
              <button
                type="button"
                className={`pv-seg__btn${viewMode === 'all' ? ' is-active' : ''}`}
                onClick={() => setViewMode('all')}
              >
                All 3
              </button>
              {CONCEPT_META.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`pv-seg__btn${viewMode === c.id ? ' is-active' : ''}`}
                  onClick={() => setViewMode(c.id)}
                >
                  {c.index}
                </button>
              ))}
            </div>
          </div>

          <div className="pv-dock__group">
            <span className="pv-dock__label">Route</span>
            <div className="pv-seg">
              {PREVIEW_ROUTES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  className={`pv-seg__btn${activeRoute === r.key ? ' is-active' : ''}`}
                  onClick={() => setActiveRoute(r.key)}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pv-dock__group">
            <span className="pv-dock__label">Surface</span>
            <div className="pv-seg">
              {SURFACE_OPTIONS.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className={`pv-seg__btn${surface === s.key ? ' is-active' : ''}`}
                  onClick={() => setSurface(s.key)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pv-dock__group">
            <span className="pv-dock__label">State</span>
            <div className="pv-seg">
              {STATE_OPTIONS.map((st) => (
                <button
                  key={st.key}
                  type="button"
                  className={`pv-seg__btn${statePreset === st.key ? ' is-active' : ''}`}
                  onClick={() => applyPreset(st.key)}
                >
                  {st.key === 'dropdown' && viewportMode === 'mobile'
                    ? 'Mobile Menu'
                    : st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pv-dock__group">
            <span className="pv-dock__label">Viewport</span>
            <div className="pv-seg">
              {VIEWPORT_OPTIONS.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  className={`pv-seg__btn pv-seg__btn--icon${
                    viewportMode === key ? ' is-active' : ''
                  }`}
                  onClick={() => handleViewportChange(key)}
                  aria-label={`${label} viewport`}
                  title={label}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span className="pv-seg__text">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Showcase Area */}
      <main className="pv-main">
        {/* Optional Current Baseline Reference */}
        {showBaseline && (
          <section className="pv-section pv-section--baseline" aria-labelledby="baseline-heading">
            <div className="pv-section__head">
              <div className="pv-section__meta">
                <span className="pv-badge pv-badge--muted">Current</span>
                <h2 id="baseline-heading" className="pv-section__title">
                  Existing Navbar (Reference)
                </h2>
              </div>
              <span className="pv-section__note">Unchanged · Shown for proportion &amp; contrast comparison</span>
            </div>
            <div className={frameClass}>
              <BaselineNavbarPreview
                activeRoute={activeRoute}
                surface={surface}
                viewportMode={viewportMode}
              />
            </div>
          </section>
        )}

        {/* Three Distinct Concepts */}
        <div className="pv-concepts">
          {visibleConcepts.map((concept) => {
            const ConceptComp = CONCEPT_COMPONENTS[concept.id];
            const isDropdownOpen = Boolean(openDropdowns[concept.id]);
            const isBookOpen = Boolean(openBooks[concept.id]);
            const isMobileOpen = Boolean(openMobiles[concept.id]);

            return (
              <section
                key={concept.id}
                className="pv-section"
                aria-labelledby={`heading-${concept.id}`}
              >
                <div className="pv-section__head">
                  <div className="pv-section__meta">
                    <span className="pv-badge tabular-num">{concept.index}</span>
                    <div>
                      <h2 id={`heading-${concept.id}`} className="pv-section__title">
                        {concept.name}
                      </h2>
                      <p className="pv-section__tagline">{concept.tagline}</p>
                    </div>
                  </div>

                  <div className="pv-quick-actions">
                    <button
                      type="button"
                      className={`pv-chip${isDropdownOpen && viewportMode !== 'mobile' ? ' is-active' : ''}`}
                      onClick={() => {
                        if (viewportMode === 'mobile') {
                          setOpenMobiles((prev) => ({
                            ...prev,
                            [concept.id]: !prev[concept.id],
                          }));
                        } else {
                          setOpenBooks((prev) => ({ ...prev, [concept.id]: false }));
                          setOpenDropdowns((prev) => ({
                            ...prev,
                            [concept.id]: !prev[concept.id],
                          }));
                        }
                      }}
                    >
                      {viewportMode === 'mobile'
                        ? isMobileOpen
                          ? 'Close menu'
                          : 'Open menu'
                        : isDropdownOpen
                        ? 'Close Services'
                        : 'Open Services'}
                    </button>
                    <button
                      type="button"
                      className={`pv-chip${isBookOpen ? ' is-active' : ''}`}
                      onClick={() => {
                        setOpenDropdowns((prev) => ({ ...prev, [concept.id]: false }));
                        setOpenMobiles((prev) => ({ ...prev, [concept.id]: false }));
                        setOpenBooks((prev) => ({
                          ...prev,
                          [concept.id]: !prev[concept.id],
                        }));
                      }}
                    >
                      {isBookOpen ? 'Close Call' : 'Test Book a Call'}
                    </button>
                  </div>
                </div>

                {/* Live Interactive Concept Stage */}
                <div className={frameClass}>
                  <ConceptComp
                    activeRoute={activeRoute}
                    onRouteChange={setActiveRoute}
                    surface={surface}
                    viewportMode={viewportMode}
                    forceHover={statePreset === 'hover'}
                    controlledDropdownOpen={isDropdownOpen}
                    onDropdownOpenChange={(next) =>
                      setOpenDropdowns((prev) => ({ ...prev, [concept.id]: next }))
                    }
                    controlledBookOpen={isBookOpen}
                    onBookOpenChange={(next) =>
                      setOpenBooks((prev) => ({ ...prev, [concept.id]: next }))
                    }
                    controlledMobileOpen={isMobileOpen}
                    onMobileOpenChange={(next) =>
                      setOpenMobiles((prev) => ({ ...prev, [concept.id]: next }))
                    }
                  />
                </div>

                {/* Structured Rationale Row */}
                <dl className="pv-specs">
                  <div className="pv-spec">
                    <dt>Composition</dt>
                    <dd>{concept.composition}</dd>
                  </div>
                  <div className="pv-spec">
                    <dt>Active Indicator</dt>
                    <dd>{concept.activeIndicator}</dd>
                  </div>
                  <div className="pv-spec">
                    <dt>Book a Call</dt>
                    <dd>{concept.ctaTreatment}</dd>
                  </div>
                  <div className="pv-spec">
                    <dt>Services Dropdown</dt>
                    <dd>{concept.dropdownPattern}</dd>
                  </div>
                  <div className="pv-spec">
                    <dt>Mobile Menu</dt>
                    <dd>{concept.mobilePattern}</dd>
                  </div>
                </dl>
                <p className="pv-why">{concept.whyItFits}</p>
              </section>
            );
          })}
        </div>

        {/* Concise Design Audit Ledger */}
        <section className="pv-audit" aria-labelledby="audit-heading">
          <div className="pv-audit__head">
            <span className="pv-eyebrow">
              <span className="pv-eyebrow__dot pv-eyebrow__dot--orange" aria-hidden="true" />
              <span>design language analysis</span>
            </span>
            <h2 id="audit-heading" className="pv-audit__title">
              What changed from the existing navbar.
            </h2>
          </div>

          <div className="pv-audit__table">
            <div className="pv-audit__row pv-audit__row--head">
              <span>Dimension</span>
              <span>Current website navbar</span>
              <span>Redesign direction</span>
            </div>
            {BASELINE_CRITIQUE.map((item) => (
              <div key={item.area} className="pv-audit__row">
                <span className="pv-audit__area">{item.area}</span>
                <span className="pv-audit__current">{item.current}</span>
                <span className="pv-audit__direction">{item.direction}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
