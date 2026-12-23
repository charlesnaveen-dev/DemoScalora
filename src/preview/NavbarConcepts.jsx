import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  Mail,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import { homeContent, siteConfig } from '../data/siteData';
import { ENRICHED_PILLARS, PREVIEW_ROUTES } from './navbarConceptsData';

const BOOK_TOPICS = ['Web & Software', 'Automation & AI', 'Digital Growth'];

function ScalarowWordmark({ className = '' }) {
  return <span className={`nb-wordmark ${className}`}>SCALAROW</span>;
}

/* --------------------------------------------------------------------------
   Shared Book a Call Interactive Preview Popover
   -------------------------------------------------------------------------- */
function BookCallPanel({ open, onClose, variant = 'split' }) {
  const [selectedTopic, setSelectedTopic] = useState(BOOK_TOPICS[0]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setSubmitted(false), 180);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={`nb-book-panel nb-book-panel--${variant}`}
      role="dialog"
      aria-label="Book a discovery call preview"
    >
      <div className="nb-book-panel__head">
        <div className="nb-book-panel__status">
          <span className="nb-book-panel__dot" aria-hidden="true" />
          <span>Now booking · January 2027</span>
        </div>
        <button
          type="button"
          className="nb-book-panel__close"
          onClick={onClose}
          aria-label="Close booking panel"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      {submitted ? (
        <div className="nb-book-panel__confirm">
          <div className="nb-book-panel__confirm-icon" aria-hidden="true">
            <Check size={16} strokeWidth={2.5} />
          </div>
          <p className="nb-book-panel__confirm-title">Request captured</p>
          <p className="nb-book-panel__confirm-sub">
            Preview state only — routes to <code>/contact</code> with{' '}
            <strong>{selectedTopic}</strong> preselected.
          </p>
          <button
            type="button"
            className="nb-book-panel__reset"
            onClick={onClose}
          >
            Done
          </button>
        </div>
      ) : (
        <>
          <p className="nb-book-panel__title">Start a 20-minute discovery call.</p>
          <p className="nb-book-panel__sub">
            Direct, founder-led conversation. Replies within 24 hours.
          </p>

          <div className="nb-book-panel__topics" role="group" aria-label="Project focus">
            {BOOK_TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  className={`nb-book-panel__topic${active ? ' is-selected' : ''}`}
                  aria-pressed={active}
                  onClick={() => setSelectedTopic(topic)}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="nb-book-panel__submit"
            onClick={() => setSubmitted(true)}
          >
            <span>Continue to /contact</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>

          <div className="nb-book-panel__alt">
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={(e) => e.preventDefault()}
              className="nb-book-panel__alt-link"
            >
              <Mail size={13} aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={siteConfig.whatsappUrl}
              onClick={(e) => e.preventDefault()}
              className="nb-book-panel__alt-link"
            >
              <MessageCircle size={13} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Shared Stage Backdrop — Authentic Scalarow Hero / Inner White / Scrolled
   -------------------------------------------------------------------------- */
export function StageBackdrop({ surface, viewportMode }) {
  const isHero = surface === 'hero';
  const isScrolled = surface === 'scrolled';
  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';

  if (!isHero && !isScrolled) {
    return (
      <div className="nb-stage-body nb-stage-body--white" aria-hidden="true">
        <div className="nb-inner-mock">
          <div className="nb-inner-mock__eyebrow">
            <span className="nb-inner-mock__dot" />
            <span>01 / selected work</span>
          </div>
          <p className="nb-inner-mock__title">
            Digital systems built to work in the real world.
          </p>
          <p className="nb-inner-mock__copy">
            Inner routes use a crisp #FFFFFF canvas with subtle hairline borders and
            Satoshi + Inter typographic hierarchy.
          </p>
          <div className="nb-inner-mock__grid">
            <div className="nb-inner-mock__card" />
            <div className="nb-inner-mock__card" />
            {!isMobile && <div className="nb-inner-mock__card" />}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`nb-stage-body nb-stage-body--hero${isScrolled ? ' is-scrolled-preview' : ''}`}
      aria-hidden="true"
    >
      <div className="nb-stage-grain" />
      <div className={`nb-hero-mock${isMobile ? ' is-mobile' : ''}${isTablet ? ' is-tablet' : ''}`}>
        <div className="nb-hero-mock__copy">
          <p className="nb-hero-mock__title">
            Building <span className="nb-hero-mock__accent">solutions</span>
            <br />
            that move
            <br />
            <span className="nb-hero-mock__accent">business forward.</span>
          </p>
          <p className="nb-hero-mock__sub">
            {homeContent.hero.subheadline}
          </p>
          <div className="nb-hero-mock__actions">
            <span className="nb-hero-mock__btn-primary">
              see our work <ArrowRight size={14} />
            </span>
            <span className="nb-hero-mock__btn-secondary">start a project</span>
          </div>
        </div>

        {!isMobile && (
          <div className="nb-hero-mock__art">
            <svg viewBox="0 0 280 240" fill="none" className="nb-hero-art-svg">
              <circle cx="176" cy="96" r="64" fill="#FF9F1C" opacity="0.1" />
              <path
                d="M42 204 C28 134 62 72 126 56"
                stroke="#2EC4B6"
                strokeWidth="1.5"
                opacity="0.55"
              />
              <polygon points="56,204 128,204 92,140" fill="#15171A" opacity="0.92" />
              <polygon points="106,204 190,204 132,118" fill="#2EC4B6" />
              <polygon points="148,144 196,120 222,184 174,204" fill="#FFBF69" />
              <polygon
                points="118,64 166,112 118,160 70,112"
                fill="#F2EEE4"
                stroke="#15171A"
                strokeOpacity="0.12"
              />
              <circle cx="182" cy="84" r="22" fill="#FF9F1C" />
              <circle cx="222" cy="148" r="14" fill="#0B6E65" />
            </svg>
          </div>
        )}
      </div>

      <div className="nb-hero-strip">
        <span className="nb-hero-strip__label">
          <span className="nb-hero-strip__dot" />
          <span>What we build</span>
        </span>
        <span className="nb-hero-strip__items">
          {isMobile
            ? 'Web Dev / Apps / Automation / AI'
            : 'Web Development / Application Development / Software Development / Business Automation / AI Solutions / Digital Growth'}
        </span>
        <ArrowDown size={13} className="nb-hero-strip__arrow" />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Common Dropdown & Keyboard Hook
   -------------------------------------------------------------------------- */
function useConceptNavState({
  controlledDropdownOpen,
  onDropdownOpenChange,
  controlledBookOpen,
  onBookOpenChange,
  controlledMobileOpen,
  onMobileOpenChange,
  viewportMode,
}) {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const hoverPreviewRef = useRef(false);

  const [internalDropdown, setInternalDropdown] = useState(false);
  const [internalBook, setInternalBook] = useState(false);
  const [internalMobile, setInternalMobile] = useState(false);

  const servicesOpen =
    controlledDropdownOpen !== undefined ? controlledDropdownOpen : internalDropdown;
  const setServicesOpen = (val) => {
    const next = typeof val === 'function' ? val(servicesOpen) : val;
    if (onDropdownOpenChange) onDropdownOpenChange(next);
    else setInternalDropdown(next);
  };

  const bookOpen = controlledBookOpen !== undefined ? controlledBookOpen : internalBook;
  const setBookOpen = (val) => {
    const next = typeof val === 'function' ? val(bookOpen) : val;
    if (onBookOpenChange) onBookOpenChange(next);
    else setInternalBook(next);
  };

  const mobileOpen =
    controlledMobileOpen !== undefined ? controlledMobileOpen : internalMobile;
  const setMobileOpen = (val) => {
    const next = typeof val === 'function' ? val(mobileOpen) : val;
    if (onMobileOpenChange) onMobileOpenChange(next);
    else setInternalMobile(next);
  };

  useEffect(() => {
    if (viewportMode !== 'mobile' && mobileOpen) {
      setMobileOpen(false);
    }
  }, [viewportMode]);

  useEffect(() => {
    if (!servicesOpen && !bookOpen && !mobileOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (bookOpen) setBookOpen(false);
        if (servicesOpen) {
          setServicesOpen(false);
          hoverPreviewRef.current = false;
          triggerRef.current?.focus();
        }
        if (mobileOpen) setMobileOpen(false);
      }
    };

    const onPointerDown = (event) => {
      if (
        event.target.closest?.('.pv-dock') ||
        event.target.closest?.('.pv-quick-actions')
      ) {
        return;
      }
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setServicesOpen(false);
        setBookOpen(false);
        hoverPreviewRef.current = false;
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [servicesOpen, bookOpen, mobileOpen]);

  const handleTriggerClick = () => {
    setBookOpen(false);
    if (servicesOpen && hoverPreviewRef.current) {
      hoverPreviewRef.current = false;
      return;
    }
    hoverPreviewRef.current = false;
    setServicesOpen(!servicesOpen);
  };

  const handlePointerEnter = (event) => {
    if (
      viewportMode === 'mobile' ||
      event.pointerType === 'touch' ||
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }
    if (!servicesOpen && !bookOpen) {
      hoverPreviewRef.current = true;
      setServicesOpen(true);
    }
  };

  const handlePointerLeave = (event) => {
    if (viewportMode === 'mobile' || event.pointerType === 'touch') return;
    if (hoverPreviewRef.current) {
      hoverPreviewRef.current = false;
      setServicesOpen(false);
    }
  };

  const toggleBook = () => {
    setServicesOpen(false);
    setMobileOpen(false);
    setBookOpen(!bookOpen);
  };

  return {
    containerRef,
    triggerRef,
    servicesOpen,
    setServicesOpen,
    bookOpen,
    setBookOpen,
    mobileOpen,
    setMobileOpen,
    handleTriggerClick,
    handlePointerEnter,
    handlePointerLeave,
    toggleBook,
  };
}

/* ==========================================================================
   CONCEPT 01 — Architectural Split
   3-column grid (1fr auto 1fr) · Teal square datum marker · Flush full-width ledger
   ========================================================================== */
export function ConceptArchitecturalSplit({
  activeRoute,
  onRouteChange,
  surface,
  viewportMode,
  forceHover,
  controlledDropdownOpen,
  onDropdownOpenChange,
  controlledBookOpen,
  onBookOpenChange,
  controlledMobileOpen,
  onMobileOpenChange,
}) {
  const menuId = useId();
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const state = useConceptNavState({
    controlledDropdownOpen,
    onDropdownOpenChange,
    controlledBookOpen,
    onBookOpenChange,
    controlledMobileOpen,
    onMobileOpenChange,
    viewportMode,
  });

  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';
  const isScrolled = surface === 'scrolled';
  const isServicesActive = activeRoute === 'services';

  return (
    <div
      ref={state.containerRef}
      className={`c1-wrap${isScrolled ? ' is-scrolled' : ''}${isMobile ? ' is-mobile' : ''}${
        isTablet ? ' is-tablet' : ''
      }${surface === 'white' ? ' is-white' : ''}${forceHover ? ' is-hover-demo' : ''}`}
    >
      <header className="c1-header">
        <div className="c1-inner">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="c1-brand"
            onClick={(e) => {
              e.preventDefault();
              onRouteChange('home');
            }}
          >
            <ScalarowWordmark className="c1-wordmark" />
          </a>

          {/* Zone 2: Centered Primary Navigation */}
          {!isMobile && (
            <nav className="c1-nav" aria-label="Architectural Split navigation">
              <ul className="c1-list">
                <li>
                  <a
                    href="#home"
                    className="c1-link"
                    aria-current={activeRoute === 'home' ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onRouteChange('home');
                    }}
                  >
                    <span className="c1-marker" aria-hidden="true" />
                    <span>Home</span>
                  </a>
                </li>

                <li
                  className="c1-dropdown-item"
                  onPointerEnter={state.handlePointerEnter}
                  onPointerLeave={state.handlePointerLeave}
                >
                  <button
                    ref={state.triggerRef}
                    type="button"
                    className={`c1-link c1-trigger${isServicesActive ? ' is-active-parent' : ''}`}
                    aria-expanded={state.servicesOpen}
                    aria-controls={menuId}
                    onClick={state.handleTriggerClick}
                  >
                    <span className="c1-marker" aria-hidden="true" />
                    <span>Services</span>
                    <ChevronDown
                      size={14}
                      strokeWidth={1.9}
                      aria-hidden="true"
                      className={`nb-chevron${state.servicesOpen ? ' is-open' : ''}`}
                    />
                  </button>
                </li>

                <li>
                  <a
                    href="#work"
                    className={`c1-link${forceHover ? ' is-demo-hover' : ''}`}
                    aria-current={activeRoute === 'work' ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onRouteChange('work');
                    }}
                  >
                    <span className="c1-marker" aria-hidden="true" />
                    <span>Work</span>
                  </a>
                </li>

                <li>
                  <a
                    href="#contact"
                    className="c1-link"
                    aria-current={activeRoute === 'contact' ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onRouteChange('contact');
                    }}
                  >
                    <span className="c1-marker" aria-hidden="true" />
                    <span>Contact</span>
                  </a>
                </li>
              </ul>
            </nav>
          )}

          {/* Zone 3: Integrated Split-Cap Book a Call CTA */}
          <div className="c1-actions">
            {!isMobile && (
              <button
                type="button"
                className={`c1-cta${state.bookOpen ? ' is-open' : ''}${
                  forceHover ? ' is-demo-hover' : ''
                }`}
                aria-expanded={state.bookOpen}
                onClick={state.toggleBook}
              >
                <span className="c1-cta__label">Book a Call</span>
                <span className="c1-cta__cap" aria-hidden="true">
                  <span className="c1-cta__dot" />
                  <ArrowRight size={13} strokeWidth={2.2} className="c1-cta__arrow" />
                </span>
              </button>
            )}

            {isMobile && (
              <button
                type="button"
                className="c1-mobile-btn"
                aria-expanded={state.mobileOpen}
                aria-label={state.mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => state.setMobileOpen(!state.mobileOpen)}
              >
                <span>{state.mobileOpen ? 'Close' : 'Menu'}</span>
                {state.mobileOpen ? (
                  <X size={16} aria-hidden="true" />
                ) : (
                  <Menu size={16} aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Full-Width Flush Ledger Dropdown */}
        {!isMobile && state.servicesOpen && (
          <div
            id={menuId}
            className="c1-ledger"
            onPointerEnter={state.handlePointerEnter}
            onPointerLeave={state.handlePointerLeave}
          >
            <div className="c1-ledger__inner">
              <div className="c1-ledger__intro">
                <span className="c1-ledger__eyebrow">
                  <span className="c1-ledger__dot" aria-hidden="true" />
                  <span>capabilities</span>
                </span>
                <p className="c1-ledger__desc">
                  Three integrated disciplines engineered to work as one system.
                </p>
                <a
                  href="#all-services"
                  className="c1-ledger__all"
                  onClick={(e) => {
                    e.preventDefault();
                    onRouteChange('services');
                    state.setServicesOpen(false);
                  }}
                >
                  <span>All Services</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>

              {ENRICHED_PILLARS.map((pillar) => (
                <div key={pillar.key} className="c1-ledger__col">
                  <div className="c1-ledger__pillar-head">
                    <span className="c1-ledger__num tabular-num">{pillar.number}</span>
                    <span className="c1-ledger__pillar-title">{pillar.title}</span>
                  </div>
                  <ul className="c1-ledger__list">
                    {pillar.services.map((service) => {
                      const isCurrent =
                        activeRoute === 'services' &&
                        service.href === '/services/web-development';
                      return (
                        <li key={service.href}>
                          <a
                            href={`#${service.href}`}
                            className="c1-ledger__link"
                            aria-current={isCurrent ? 'page' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              onRouteChange('services');
                              state.setServicesOpen(false);
                            }}
                          >
                            <span>{service.label}</span>
                            <ArrowRight
                              size={13}
                              aria-hidden="true"
                              className="c1-ledger__link-arrow"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      <BookCallPanel
        open={state.bookOpen}
        onClose={() => state.setBookOpen(false)}
        variant="split"
      />

      {/* Mobile Pattern 01: Right-side Architectural Slide-Over Sheet */}
      {isMobile && state.mobileOpen && (
        <div
          className="c1-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) state.setMobileOpen(false);
          }}
        >
          <aside className="c1-drawer" role="dialog" aria-label="Mobile navigation">
            <div className="c1-drawer__head">
              <ScalarowWordmark className="c1-wordmark" />
              <button
                type="button"
                className="c1-drawer__close"
                aria-label="Close navigation menu"
                onClick={() => state.setMobileOpen(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav className="c1-drawer__nav" aria-label="Mobile navigation links">
              <ul className="c1-drawer__list">
                {PREVIEW_ROUTES.map((route, idx) => {
                  const isServices = route.key === 'services';
                  const active = activeRoute === route.key;
                  return (
                    <li key={route.key} className="c1-drawer__item">
                      {isServices ? (
                        <>
                          <button
                            type="button"
                            className={`c1-drawer__link${active ? ' is-active' : ''}`}
                            aria-expanded={mobileServicesOpen}
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                          >
                            <span className="c1-drawer__link-main">
                              <span className="c1-drawer__idx tabular-num">
                                0{idx + 1}
                              </span>
                              <span>{route.label}</span>
                            </span>
                            <ChevronDown
                              size={16}
                              aria-hidden="true"
                              className={`nb-chevron${mobileServicesOpen ? ' is-open' : ''}`}
                            />
                          </button>
                          {mobileServicesOpen && (
                            <div className="c1-drawer__sub">
                              {ENRICHED_PILLARS.map((pillar) => (
                                <div key={pillar.key} className="c1-drawer__pillar">
                                  <span className="c1-drawer__pillar-label">
                                    {pillar.number} · {pillar.title}
                                  </span>
                                  {pillar.services.map((service) => (
                                    <a
                                      key={service.href}
                                      href={`#${service.href}`}
                                      className={`c1-drawer__sublink${
                                        active && service.href === '/services/web-development'
                                          ? ' is-active'
                                          : ''
                                      }`}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        onRouteChange('services');
                                        state.setMobileOpen(false);
                                      }}
                                    >
                                      {service.label}
                                    </a>
                                  ))}
                                </div>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <a
                          href={`#${route.key}`}
                          className={`c1-drawer__link${active ? ' is-active' : ''}`}
                          aria-current={active ? 'page' : undefined}
                          onClick={(e) => {
                            e.preventDefault();
                            onRouteChange(route.key);
                            state.setMobileOpen(false);
                          }}
                        >
                          <span className="c1-drawer__link-main">
                            <span className="c1-drawer__idx tabular-num">
                              0{idx + 1}
                            </span>
                            <span>{route.label}</span>
                          </span>
                          {active && <span className="c1-drawer__active-sq" aria-hidden="true" />}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="c1-drawer__foot">
              <p className="c1-drawer__avail">
                <span className="nb-book-panel__dot" aria-hidden="true" />
                <span>Booking January 2027 · Founder-led</span>
              </p>
              <button
                type="button"
                className="c1-drawer__cta"
                onClick={state.toggleBook}
              >
                <span>Book a Call</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      )}

      <StageBackdrop surface={surface} viewportMode={viewportMode} />
    </div>
  );
}

/* ==========================================================================
   CONCEPT 02 — Index Bar
   Swiss hairline-partitioned cells · Slash-separated links · Full-height action cell
   ========================================================================== */
export function ConceptIndexBar({
  activeRoute,
  onRouteChange,
  surface,
  viewportMode,
  forceHover,
  controlledDropdownOpen,
  onDropdownOpenChange,
  controlledBookOpen,
  onBookOpenChange,
  controlledMobileOpen,
  onMobileOpenChange,
}) {
  const menuId = useId();
  const [activePillarKey, setActivePillarKey] = useState('BUILD');
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  const state = useConceptNavState({
    controlledDropdownOpen,
    onDropdownOpenChange,
    controlledBookOpen,
    onBookOpenChange,
    controlledMobileOpen,
    onMobileOpenChange,
    viewportMode,
  });

  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';
  const isScrolled = surface === 'scrolled';
  const isServicesActive = activeRoute === 'services';
  const selectedPillar =
    ENRICHED_PILLARS.find((p) => p.key === activePillarKey) || ENRICHED_PILLARS[0];

  return (
    <div
      ref={state.containerRef}
      className={`c2-wrap${isScrolled ? ' is-scrolled' : ''}${isMobile ? ' is-mobile' : ''}${
        isTablet ? ' is-tablet' : ''
      }${surface === 'white' ? ' is-white' : ''}${forceHover ? ' is-hover-demo' : ''}`}
    >
      <header className="c2-header">
        <div className="c2-grid">
          {/* Cell 1: Wordmark */}
          <a
            href="#home"
            className="c2-brand-cell"
            onClick={(e) => {
              e.preventDefault();
              onRouteChange('home');
            }}
          >
            <ScalarowWordmark className="c2-wordmark" />
          </a>

          {/* Cell 2: Slash-separated editorial links */}
          {!isMobile && (
            <nav className="c2-nav-cell" aria-label="Index Bar navigation">
              <ul className="c2-list">
                {PREVIEW_ROUTES.map((route, idx) => {
                  const isServices = route.key === 'services';
                  const isCurrent = activeRoute === route.key;
                  return (
                    <li
                      key={route.key}
                      className={`c2-item${isServices ? ' c2-dropdown-item' : ''}`}
                      onPointerEnter={isServices ? state.handlePointerEnter : undefined}
                      onPointerLeave={isServices ? state.handlePointerLeave : undefined}
                    >
                      {isServices ? (
                        <button
                          ref={state.triggerRef}
                          type="button"
                          className={`c2-link${isServicesActive ? ' is-active' : ''}`}
                          aria-expanded={state.servicesOpen}
                          aria-controls={menuId}
                          onClick={state.handleTriggerClick}
                        >
                          <span className="c2-top-tick" aria-hidden="true" />
                          <span>{route.label}</span>
                          <ChevronDown
                            size={13}
                            strokeWidth={2}
                            aria-hidden="true"
                            className={`nb-chevron${state.servicesOpen ? ' is-open' : ''}`}
                          />
                        </button>
                      ) : (
                        <a
                          href={`#${route.key}`}
                          className={`c2-link${isCurrent ? ' is-active' : ''}${
                            forceHover && route.key === 'work' ? ' is-demo-hover' : ''
                          }`}
                          aria-current={isCurrent ? 'page' : undefined}
                          onClick={(e) => {
                            e.preventDefault();
                            onRouteChange(route.key);
                          }}
                        >
                          <span className="c2-top-tick" aria-hidden="true" />
                          <span>{route.label}</span>
                        </a>
                      )}
                      {idx < PREVIEW_ROUTES.length - 1 && (
                        <span className="c2-slash" aria-hidden="true">
                          /
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}

          {/* Cell 3: Flush Full-Height Architectural Action Cell */}
          {!isMobile ? (
            <button
              type="button"
              className={`c2-cta-cell${state.bookOpen ? ' is-open' : ''}${
                forceHover ? ' is-demo-hover' : ''
              }`}
              aria-expanded={state.bookOpen}
              onClick={state.toggleBook}
            >
              <span className="c2-cta-cell__top">
                <span className="c2-cta-cell__label">Book a Call</span>
                <ArrowUpRight size={15} strokeWidth={2} className="c2-cta-cell__icon" aria-hidden="true" />
              </span>
              <span className="c2-cta-cell__meta">jan &apos;27 · 20 min</span>
            </button>
          ) : (
            <button
              type="button"
              className={`c2-mobile-cell${state.mobileOpen ? ' is-open' : ''}`}
              aria-expanded={state.mobileOpen}
              aria-label={state.mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => state.setMobileOpen(!state.mobileOpen)}
            >
              <span>{state.mobileOpen ? 'Close' : 'Index'}</span>
              {state.mobileOpen ? (
                <X size={16} aria-hidden="true" />
              ) : (
                <Menu size={16} aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        {/* Asymmetric Interactive Pillar-Tabbed Dropdown */}
        {!isMobile && state.servicesOpen && (
          <div
            id={menuId}
            className="c2-panel"
            onPointerEnter={state.handlePointerEnter}
            onPointerLeave={state.handlePointerLeave}
          >
            <div className="c2-panel__tabs" role="tablist" aria-label="Service pillars">
              {ENRICHED_PILLARS.map((pillar) => {
                const selected = pillar.key === selectedPillar.key;
                return (
                  <button
                    key={pillar.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`c2-panel__tab${selected ? ' is-selected' : ''}`}
                    onMouseEnter={() => setActivePillarKey(pillar.key)}
                    onClick={() => setActivePillarKey(pillar.key)}
                  >
                    <span className="c2-panel__tab-left">
                      <span className="c2-panel__tab-num tabular-num">{pillar.number}</span>
                      <span className="c2-panel__tab-name">{pillar.title}</span>
                    </span>
                    <ArrowRight size={13} aria-hidden="true" className="c2-panel__tab-arrow" />
                  </button>
                );
              })}

              <a
                href="#all-services"
                className="c2-panel__all"
                onClick={(e) => {
                  e.preventDefault();
                  onRouteChange('services');
                  state.setServicesOpen(false);
                }}
              >
                <span>All 6 services</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="c2-panel__detail">
              <div className="c2-panel__detail-head">
                <span className="c2-panel__detail-tag">
                  {selectedPillar.number} / {selectedPillar.key}
                </span>
                <p className="c2-panel__detail-summary">{selectedPillar.summary}</p>
              </div>

              <ul className="c2-panel__services">
                {selectedPillar.services.map((service) => {
                  const isCurrent =
                    activeRoute === 'services' &&
                    service.href === '/services/web-development';
                  return (
                    <li key={service.href}>
                      <a
                        href={`#${service.href}`}
                        className={`c2-panel__service${isCurrent ? ' is-active' : ''}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          onRouteChange('services');
                          state.setServicesOpen(false);
                        }}
                      >
                        <div className="c2-panel__service-row">
                          <span className="c2-panel__service-title">{service.label}</span>
                          <ArrowUpRight
                            size={14}
                            aria-hidden="true"
                            className="c2-panel__service-icon"
                          />
                        </div>
                        <p className="c2-panel__service-desc">{service.shortSummary}</p>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </header>

      <BookCallPanel
        open={state.bookOpen}
        onClose={() => state.setBookOpen(false)}
        variant="index"
      />

      {/* Mobile Pattern 02: Full-Width Top-Drop Hairline Index Menu */}
      {isMobile && state.mobileOpen && (
        <div className="c2-mobile-menu" role="dialog" aria-label="Mobile navigation">
          <nav aria-label="Mobile index navigation">
            <ul className="c2-mobile-menu__list">
              {PREVIEW_ROUTES.map((route, idx) => {
                const isServices = route.key === 'services';
                const active = activeRoute === route.key;
                return (
                  <li key={route.key} className="c2-mobile-menu__item">
                    {isServices ? (
                      <>
                        <button
                          type="button"
                          className={`c2-mobile-menu__row${active ? ' is-active' : ''}`}
                          aria-expanded={mobileServicesOpen}
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                        >
                          <span className="c2-mobile-menu__label">{route.label}</span>
                          <span className="c2-mobile-menu__meta">
                            <span className="tabular-num">06</span>
                            <ChevronDown
                              size={15}
                              aria-hidden="true"
                              className={`nb-chevron${mobileServicesOpen ? ' is-open' : ''}`}
                            />
                          </span>
                        </button>
                        {mobileServicesOpen && (
                          <div className="c2-mobile-menu__services">
                            {ENRICHED_PILLARS.map((pillar) => (
                              <div key={pillar.key} className="c2-mobile-menu__pillar">
                                <span className="c2-mobile-menu__pillar-head">
                                  {pillar.number} / {pillar.key}
                                </span>
                                {pillar.services.map((s) => (
                                  <a
                                    key={s.href}
                                    href={`#${s.href}`}
                                    className="c2-mobile-menu__sublink"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      onRouteChange('services');
                                      state.setMobileOpen(false);
                                    }}
                                  >
                                    <span>{s.label}</span>
                                    <ArrowUpRight size={13} aria-hidden="true" />
                                  </a>
                                ))}
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <a
                        href={`#${route.key}`}
                        className={`c2-mobile-menu__row${active ? ' is-active' : ''}`}
                        aria-current={active ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          onRouteChange(route.key);
                          state.setMobileOpen(false);
                        }}
                      >
                        <span className="c2-mobile-menu__label">{route.label}</span>
                        <span className="c2-mobile-menu__meta tabular-num">
                          0{idx + 1}
                        </span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="c2-mobile-menu__actions">
            <a
              href={siteConfig.whatsappUrl}
              className="c2-mobile-menu__wa"
              onClick={(e) => e.preventDefault()}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              className="c2-mobile-menu__cta"
              onClick={state.toggleBook}
            >
              <span>Book a Call</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <StageBackdrop surface={surface} viewportMode={viewportMode} />
    </div>
  );
}

/* ==========================================================================
   CONCEPT 03 — Segmented Instrument
   Decoupled left wordmark · Right matte segmented rail + integrated terminus CTA
   ========================================================================== */
export function ConceptSegmentedInstrument({
  activeRoute,
  onRouteChange,
  surface,
  viewportMode,
  forceHover,
  controlledDropdownOpen,
  onDropdownOpenChange,
  controlledBookOpen,
  onBookOpenChange,
  controlledMobileOpen,
  onMobileOpenChange,
}) {
  const menuId = useId();
  const [mobilePillar, setMobilePillar] = useState('BUILD');
  const state = useConceptNavState({
    controlledDropdownOpen,
    onDropdownOpenChange,
    controlledBookOpen,
    onBookOpenChange,
    controlledMobileOpen,
    onMobileOpenChange,
    viewportMode,
  });

  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';
  const isScrolled = surface === 'scrolled';
  const isServicesActive = activeRoute === 'services';
  const activeMobilePillar =
    ENRICHED_PILLARS.find((p) => p.key === mobilePillar) || ENRICHED_PILLARS[0];

  return (
    <div
      ref={state.containerRef}
      className={`c3-wrap${isScrolled ? ' is-scrolled' : ''}${isMobile ? ' is-mobile' : ''}${
        isTablet ? ' is-tablet' : ''
      }${surface === 'white' ? ' is-white' : ''}${forceHover ? ' is-hover-demo' : ''}`}
    >
      <header className="c3-header">
        <div className="c3-inner">
          {/* Anchor 1: Standalone Wordmark */}
          <a
            href="#home"
            className="c3-brand"
            onClick={(e) => {
              e.preventDefault();
              onRouteChange('home');
            }}
          >
            <ScalarowWordmark className="c3-wordmark" />
          </a>

          {/* Anchor 2: Unified Matte Segmented Instrument */}
          {!isMobile ? (
            <div className="c3-instrument">
              <nav className="c3-rail" aria-label="Segmented Instrument navigation">
                <ul className="c3-list">
                  {PREVIEW_ROUTES.map((route) => {
                    const isServices = route.key === 'services';
                    const isCurrent = activeRoute === route.key;
                    return (
                      <li
                        key={route.key}
                        className="c3-item"
                        onPointerEnter={isServices ? state.handlePointerEnter : undefined}
                        onPointerLeave={isServices ? state.handlePointerLeave : undefined}
                      >
                        {isServices ? (
                          <button
                            ref={state.triggerRef}
                            type="button"
                            className={`c3-pill-link${isServicesActive ? ' is-active' : ''}`}
                            aria-expanded={state.servicesOpen}
                            aria-controls={menuId}
                            onClick={state.handleTriggerClick}
                          >
                            {isServicesActive && (
                              <span className="c3-active-dot" aria-hidden="true" />
                            )}
                            <span>{route.label}</span>
                            <ChevronDown
                              size={13}
                              strokeWidth={2}
                              aria-hidden="true"
                              className={`nb-chevron${state.servicesOpen ? ' is-open' : ''}`}
                            />
                          </button>
                        ) : (
                          <a
                            href={`#${route.key}`}
                            className={`c3-pill-link${isCurrent ? ' is-active' : ''}${
                              forceHover && route.key === 'work' ? ' is-demo-hover' : ''
                            }`}
                            aria-current={isCurrent ? 'page' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              onRouteChange(route.key);
                            }}
                          >
                            {isCurrent && (
                              <span className="c3-active-dot" aria-hidden="true" />
                            )}
                            <span>{route.label}</span>
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <button
                type="button"
                className={`c3-cta${state.bookOpen ? ' is-open' : ''}${
                  forceHover ? ' is-demo-hover' : ''
                }`}
                aria-expanded={state.bookOpen}
                onClick={state.toggleBook}
              >
                <span className="c3-cta__beacon" aria-hidden="true" />
                <span>Book a Call</span>
                <ArrowRight size={13} strokeWidth={2.2} className="c3-cta__arrow" aria-hidden="true" />
              </button>

              {/* Compact Rail-Aligned Services Matrix Dropdown */}
              {state.servicesOpen && (
                <div
                  id={menuId}
                  className="c3-matrix"
                  onPointerEnter={state.handlePointerEnter}
                  onPointerLeave={state.handlePointerLeave}
                >
                  <div className="c3-matrix__grid">
                    {ENRICHED_PILLARS.flatMap((pillar) =>
                      pillar.services.map((service) => {
                        const isCurrent =
                          activeRoute === 'services' &&
                          service.href === '/services/web-development';
                        return (
                          <a
                            key={service.href}
                            href={`#${service.href}`}
                            className={`c3-matrix__item${isCurrent ? ' is-active' : ''}`}
                            aria-current={isCurrent ? 'page' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              onRouteChange('services');
                              state.setServicesOpen(false);
                            }}
                          >
                            <div className="c3-matrix__meta">
                              <span className="c3-matrix__num tabular-num">
                                {service.number}
                              </span>
                              <span className="c3-matrix__pillar">{pillar.title}</span>
                            </div>
                            <div className="c3-matrix__title-row">
                              <span className="c3-matrix__title">{service.label}</span>
                              <ArrowRight
                                size={13}
                                aria-hidden="true"
                                className="c3-matrix__arrow"
                              />
                            </div>
                            <p className="c3-matrix__desc">{service.shortSummary}</p>
                          </a>
                        );
                      })
                    )}
                  </div>

                  <div className="c3-matrix__foot">
                    <span className="c3-matrix__hint">
                      Not sure which discipline fits first?
                    </span>
                    <a
                      href="#all-services"
                      className="c3-matrix__all"
                      onClick={(e) => {
                        e.preventDefault();
                        onRouteChange('services');
                        state.setServicesOpen(false);
                      }}
                    >
                      <span>View All Services</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="c3-mobile-bar">
              <button
                type="button"
                className="c3-mobile-book"
                aria-expanded={state.bookOpen}
                onClick={state.toggleBook}
                aria-label="Book a Call"
              >
                <Calendar size={14} aria-hidden="true" />
                <span>Call</span>
              </button>
              <button
                type="button"
                className="c3-mobile-toggle"
                aria-expanded={state.mobileOpen}
                aria-label={state.mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => state.setMobileOpen(!state.mobileOpen)}
              >
                {state.mobileOpen ? (
                  <X size={16} aria-hidden="true" />
                ) : (
                  <Menu size={16} aria-hidden="true" />
                )}
              </button>
            </div>
          )}
        </div>
      </header>

      <BookCallPanel
        open={state.bookOpen}
        onClose={() => state.setBookOpen(false)}
        variant="instrument"
      />

      {/* Mobile Pattern 03: Bottom-Anchored Thumb Sheet */}
      {isMobile && state.mobileOpen && (
        <div
          className="c3-sheet-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) state.setMobileOpen(false);
          }}
        >
          <div className="c3-sheet" role="dialog" aria-label="Mobile navigation">
            <div className="c3-sheet__handle" aria-hidden="true" />
            <div className="c3-sheet__head">
              <ScalarowWordmark className="c3-wordmark" />
              <button
                type="button"
                className="c3-sheet__close"
                aria-label="Close navigation menu"
                onClick={() => state.setMobileOpen(false)}
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <nav className="c3-sheet__nav" aria-label="Mobile bottom sheet navigation">
              <div className="c3-sheet__routes">
                {PREVIEW_ROUTES.filter((r) => r.key !== 'services').map((route) => {
                  const active = activeRoute === route.key;
                  return (
                    <a
                      key={route.key}
                      href={`#${route.key}`}
                      className={`c3-sheet__route${active ? ' is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        onRouteChange(route.key);
                        state.setMobileOpen(false);
                      }}
                    >
                      {active && <span className="c3-active-dot" aria-hidden="true" />}
                      <span>{route.label}</span>
                    </a>
                  );
                })}
              </div>

              <div className="c3-sheet__services-box">
                <span className="c3-sheet__label">Services</span>
                <div className="c3-sheet__tabs" role="tablist">
                  {ENRICHED_PILLARS.map((pillar) => (
                    <button
                      key={pillar.key}
                      type="button"
                      role="tab"
                      aria-selected={pillar.key === mobilePillar}
                      className={`c3-sheet__tab${
                        pillar.key === mobilePillar ? ' is-selected' : ''
                      }`}
                      onClick={() => setMobilePillar(pillar.key)}
                    >
                      {pillar.title}
                    </button>
                  ))}
                </div>
                <div className="c3-sheet__service-list">
                  {activeMobilePillar.services.map((s) => (
                    <a
                      key={s.href}
                      href={`#${s.href}`}
                      className="c3-sheet__service-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onRouteChange('services');
                        state.setMobileOpen(false);
                      }}
                    >
                      <span>{s.label}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </nav>

            <button
              type="button"
              className="c3-sheet__cta"
              onClick={state.toggleBook}
            >
              <span className="c3-cta__beacon" aria-hidden="true" />
              <span>Book a Call</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <StageBackdrop surface={surface} viewportMode={viewportMode} />
    </div>
  );
}

/* ==========================================================================
   BASELINE — Current Website Navbar (Read-Only Visual Reference)
   ========================================================================== */
export function BaselineNavbarPreview({ activeRoute, surface, viewportMode }) {
  const isMobile = viewportMode === 'mobile';
  const isScrolled = surface === 'scrolled';

  return (
    <div
      className={`c0-wrap${isScrolled ? ' is-scrolled' : ''}${
        surface === 'white' ? ' is-white' : ''
      }`}
    >
      <header className="c0-header">
        <div className="c0-inner">
          <span className="c0-wordmark">SCALAROW</span>

          {!isMobile ? (
            <>
              <nav className="c0-nav" aria-label="Current baseline navigation">
                <ul className="c0-list">
                  {PREVIEW_ROUTES.map((r) => (
                    <li key={r.key}>
                      <span
                        className={`c0-link${activeRoute === r.key ? ' is-active' : ''}`}
                      >
                        {r.label}
                        {r.key === 'services' && <ChevronDown size={15} aria-hidden="true" />}
                      </span>
                    </li>
                  ))}
                </ul>
              </nav>
              <span className="c0-cta">
                <span>Book a Call</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </>
          ) : (
            <span className="c0-mobile-btn" aria-hidden="true">
              <Menu size={20} />
            </span>
          )}
        </div>
      </header>
      <div className="c0-caption">
        Current baseline (unchanged in website code) — oversized wordmark, auto-margin
        link push, basic orange underline, bordered capsule button, blur scroll bar.
      </div>
    </div>
  );
}
