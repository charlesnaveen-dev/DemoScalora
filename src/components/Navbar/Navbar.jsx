import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import MagneticButton from '../MagneticButton/MagneticButton';
import scalarowLogoWebp from '../../assets/scalarow-logo.webp';
import scalarowLogoPng from '../../assets/scalarow-logo.png';
import './Navbar.css';

const SERVICE_COLUMNS = [
  {
    key: 'BUILD',
    number: '01',
    title: 'Build',
    services: [
      {
        label: 'Web Development',
        href: '/services/web-development',
        description: 'Fast, search-ready websites built for clarity and conversion.',
      },
      {
        label: 'Application Development',
        href: '/services/application-development',
        description: 'Web and mobile apps engineered around real user workflows.',
      },
      {
        label: 'Software Development',
        href: '/services/software-development',
        description: 'Custom backend systems, internal tools, and API integrations.',
      },
    ],
  },
  {
    key: 'AUTOMATE',
    number: '02',
    title: 'Automate',
    services: [
      {
        label: 'Business Automation',
        href: '/services/business-automation',
        description: 'Connected workflows that remove repetitive manual tasks.',
      },
      {
        label: 'AI Solutions',
        href: '/services/ai-solutions',
        description: 'Practical AI assistants and triage grounded in your data.',
      },
    ],
  },
  {
    key: 'GROW',
    number: '03',
    title: 'Grow',
    services: [
      {
        label: 'Digital Growth',
        href: '/services/digital-growth',
        description: 'Technical SEO, speed, and conversion improvements that compound.',
      },
    ],
  },
];

function ScalarowLogo({ className = '' }) {
  return (
    <picture className={`navbar-logo${className ? ` ${className}` : ''}`}>
      <source srcSet={scalarowLogoWebp} type="image/webp" />
      <img
        src={scalarowLogoPng}
        alt="SCALAROW Digital Technology Agency"
        width="991"
        height="185"
        decoding="async"
        fetchPriority="high"
        className="navbar-logo__img"
      />
    </picture>
  );
}

export default function Navbar() {
  const location = useLocation();
  const servicesMenuId = useId();
  const mobileServicesId = useId();
  const mobileDrawerId = 'mobile-nav-drawer';

  const [servicesOpen, setServicesOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  const hoverPreviewRef = useRef(false);
  const hoverCloseTimerRef = useRef(null);
  const headerRef = useRef(null);
  const dropdownRef = useRef(null);
  const ledgerRef = useRef(null);
  const servicesTriggerRef = useRef(null);
  const drawerRef = useRef(null);
  const drawerSheetRef = useRef(null);
  const mobileToggleRef = useRef(null);

  const isServicesActive = location.pathname.startsWith('/services/');
  const isWorkActive =
    location.pathname === '/work' ||
    location.pathname.startsWith('/work/') ||
    location.pathname === '/projects' ||
    location.pathname.startsWith('/projects/');

  // Match header ground seamlessly to the route's top canvas color
  const isWarmSurface =
    location.pathname === '/' ||
    location.pathname.startsWith('/services/') ||
    location.pathname === '/work' ||
    location.pathname === '/projects';

  const clearHoverCloseTimer = useCallback(() => {
    if (hoverCloseTimerRef.current) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const closeServicesDropdown = useCallback(
    (restoreFocus = false) => {
      clearHoverCloseTimer();
      setServicesOpen(false);
      hoverPreviewRef.current = false;
      if (restoreFocus) {
        servicesTriggerRef.current?.focus();
      }
    },
    [clearHoverCloseTimer]
  );

  const closeDrawer = useCallback(() => {
    const dialog = drawerRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setDrawerOpen(false);
    setMobileServicesOpen(false);
    mobileToggleRef.current?.focus();
  }, []);

  const openDrawer = useCallback(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    closeServicesDropdown(false);
    if (!dialog.open) {
      dialog.showModal();
    }
    setDrawerOpen(true);
    setMobileServicesOpen(location.pathname.startsWith('/services/'));
  }, [closeServicesDropdown, location.pathname]);

  // Clear pending timers on unmount
  useEffect(() => () => clearHoverCloseTimer(), [clearHoverCloseTimer]);

  // Close menus on route navigation
  useEffect(() => {
    clearHoverCloseTimer();
    setServicesOpen(false);
    hoverPreviewRef.current = false;
    if (drawerRef.current?.open) {
      drawerRef.current.close();
    }
    setDrawerOpen(false);
    setMobileServicesOpen(false);
  }, [clearHoverCloseTimer, location.pathname]);

  // Track scroll state and hide-on-scroll-down behavior
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let accumulatedDelta = 0;
    const scrollThreshold = 10;

    const onScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const delta = currentScrollY - lastScrollY;

      setScrolled(currentScrollY > 12);

      if (currentScrollY <= 12 || servicesOpen || drawerOpen) {
        setNavHidden(false);
        accumulatedDelta = 0;
      } else if (delta !== 0) {
        if (Math.sign(delta) !== Math.sign(accumulatedDelta)) {
          accumulatedDelta = delta;
        } else {
          accumulatedDelta += delta;
        }

        if (accumulatedDelta >= scrollThreshold) {
          setNavHidden(true);
        } else if (accumulatedDelta <= -scrollThreshold) {
          setNavHidden(false);
        }
      }

      lastScrollY = currentScrollY;
    };

    const onPointerMove = (event) => {
      const supportsDesktopHover = window.matchMedia(
        '(hover: hover) and (pointer: fine) and (min-width: 960px)'
      ).matches;

      if (
        event.pointerType === 'mouse' &&
        supportsDesktopHover &&
        event.clientY <= 16
      ) {
        setNavHidden(false);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [drawerOpen, servicesOpen]);

  // Close mobile drawer if viewport expands to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px)');
    const handleChange = (e) => {
      if (e.matches && drawerRef.current?.open) {
        drawerRef.current.close();
        setDrawerOpen(false);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Outside click & Escape handling for desktop Services ledger
  useEffect(() => {
    if (!servicesOpen) return undefined;

    const handlePointerDown = (event) => {
      const inTrigger = dropdownRef.current?.contains(event.target);
      const inLedger = ledgerRef.current?.contains(event.target);
      if (!inTrigger && !inLedger) {
        closeServicesDropdown(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeServicesDropdown(true);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [servicesOpen, closeServicesDropdown]);

  const canHoverPreview = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    window.matchMedia('(min-width: 960px)').matches;

  const handleDropdownPointerEnter = (event) => {
    if (event.pointerType === 'touch' || !canHoverPreview()) return;
    clearHoverCloseTimer();
    if (!servicesOpen) {
      hoverPreviewRef.current = true;
      setServicesOpen(true);
    }
  };

  const handleDropdownPointerLeave = (event) => {
    if (event.pointerType === 'touch' || !canHoverPreview()) return;
    if (hoverPreviewRef.current) {
      clearHoverCloseTimer();
      hoverCloseTimerRef.current = window.setTimeout(() => {
        hoverPreviewRef.current = false;
        setServicesOpen(false);
      }, 140);
    }
  };

  const handleHeaderBlur = (event) => {
    const nextFocused = event.relatedTarget;
    if (
      servicesOpen &&
      nextFocused &&
      !headerRef.current?.contains(nextFocused)
    ) {
      closeServicesDropdown(false);
    }
  };

  const handleServicesTriggerClick = () => {
    clearHoverCloseTimer();
    if (servicesOpen && hoverPreviewRef.current) {
      // Clicking while hover-previewing pins the menu open
      hoverPreviewRef.current = false;
      return;
    }
    hoverPreviewRef.current = false;
    setServicesOpen((prev) => !prev);
  };

  const handleDrawerCancel = (event) => {
    event.preventDefault();
    closeDrawer();
  };

  const handleDrawerBackdropClick = (event) => {
    if (
      drawerSheetRef.current &&
      !drawerSheetRef.current.contains(event.target)
    ) {
      closeDrawer();
    }
  };

  return (
    <header
      ref={headerRef}
      data-surface={isWarmSurface ? 'warm' : 'white'}
      className={`site-header${scrolled ? ' is-scrolled' : ''}${
        navHidden ? ' is-hidden' : ''
      }${servicesOpen ? ' is-menu-open' : ''}`}
      onFocusCapture={() => setNavHidden(false)}
      onBlur={handleHeaderBlur}
    >
      <div className="site-header__inner">
        {/* LEFT — Brand Wordmark */}
        <Link to="/" className="navbar-brand">
          <ScalarowLogo />
        </Link>

        {/* CENTRE — Balanced Primary Navigation */}
        <nav className="navbar-desktop" aria-label="Primary navigation">
          <ul className="navbar-list">
            <li>
              <NavLink to="/" end className="navbar-link">
                <span className="navbar-marker" aria-hidden="true" />
                <span>Home</span>
              </NavLink>
            </li>
            <li
              ref={dropdownRef}
              className="navbar-dropdown"
              onPointerEnter={handleDropdownPointerEnter}
              onPointerLeave={handleDropdownPointerLeave}
            >
              <button
                ref={servicesTriggerRef}
                type="button"
                className={`navbar-link navbar-dropdown__trigger${
                  isServicesActive ? ' is-active-parent' : ''
                }`}
                aria-expanded={servicesOpen}
                aria-controls={servicesMenuId}
                onClick={handleServicesTriggerClick}
              >
                <span className="navbar-marker" aria-hidden="true" />
                <span>Services</span>
                <ChevronDown
                  size={14}
                  strokeWidth={1.9}
                  aria-hidden="true"
                  className={`navbar-chevron${servicesOpen ? ' is-open' : ''}`}
                />
              </button>
            </li>
            <li>
              <NavLink
                to="/work"
                className={`navbar-link${isWorkActive ? ' is-active-parent' : ''}`}
              >
                <span className="navbar-marker" aria-hidden="true" />
                <span>Work</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="navbar-link">
                <span className="navbar-marker" aria-hidden="true" />
                <span>Contact</span>
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* RIGHT — Book a Call CTA & Mobile Trigger */}
        <div className="navbar-actions">
          <MagneticButton
            as={Link}
            to="/contact"
            className="navbar-cta"
          >
            <span className="navbar-cta__label">Book a call</span>
            <span className="navbar-cta__cap" aria-hidden="true">
              <span className="navbar-cta__dot" />
              <ArrowRight
                size={13}
                strokeWidth={2.2}
                className="navbar-cta__arrow"
              />
            </span>
          </MagneticButton>

          <button
            ref={mobileToggleRef}
            type="button"
            className="navbar-mobile-toggle"
            aria-expanded={drawerOpen}
            aria-controls={mobileDrawerId}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={drawerOpen ? closeDrawer : openDrawer}
          >
            <span>{drawerOpen ? 'Close' : 'Menu'}</span>
            {drawerOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Width Borderless Ledger Dropdown (BUILD / AUTOMATE / GROW) */}
      <div
        id={servicesMenuId}
        ref={ledgerRef}
        className={`navbar-ledger${servicesOpen ? ' is-open' : ''}`}
        aria-hidden={!servicesOpen}
        inert={!servicesOpen ? true : undefined}
        onPointerEnter={handleDropdownPointerEnter}
        onPointerLeave={handleDropdownPointerLeave}
      >
        <div className="navbar-ledger__inner">
          {SERVICE_COLUMNS.map((column) => (
            <div key={column.key} className="navbar-ledger__col">
              <div className="navbar-ledger__head">
                <span className="navbar-ledger__num tabular-num">
                  {column.number}
                </span>
                <span className="navbar-ledger__title">{column.title}</span>
              </div>

              <ul className="navbar-ledger__list">
                {column.services.map((service) => (
                  <li key={service.href}>
                    <NavLink
                      to={service.href}
                      className="navbar-ledger__item"
                    >
                      <span className="navbar-ledger__item-top">
                        <span className="navbar-ledger__item-label">
                          {service.label}
                        </span>
                        <ArrowRight
                          size={14}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="navbar-ledger__item-arrow"
                        />
                      </span>
                      <span className="navbar-ledger__item-desc">
                        {service.description}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Navigation Slide-Over Drawer (<dialog> top-layer) */}
      <dialog
        id={mobileDrawerId}
        ref={drawerRef}
        className="mobile-drawer"
        aria-label="Mobile navigation"
        onCancel={handleDrawerCancel}
        onClick={handleDrawerBackdropClick}
      >
        <div ref={drawerSheetRef} className="mobile-drawer__sheet">
          <div className="mobile-drawer__header">
            <Link to="/" className="navbar-brand" onClick={closeDrawer}>
              <ScalarowLogo className="navbar-logo--drawer" />
            </Link>
            <button
              type="button"
              className="mobile-drawer__close"
              aria-label="Close navigation menu"
              onClick={closeDrawer}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <nav
            className="mobile-drawer__nav"
            aria-label="Mobile navigation links"
          >
            <ul className="mobile-drawer__list">
              <li className="mobile-drawer__row">
                <NavLink to="/" end className="mobile-drawer__link">
                  <span className="mobile-drawer__link-main">
                    <span className="mobile-drawer__idx tabular-num">01</span>
                    <span>Home</span>
                  </span>
                  <span className="mobile-drawer__active-sq" aria-hidden="true" />
                </NavLink>
              </li>

              <li className="mobile-drawer__row">
                <button
                  type="button"
                  className={`mobile-drawer__link mobile-drawer__accordion-btn${
                    isServicesActive ? ' is-active-parent' : ''
                  }`}
                  aria-expanded={mobileServicesOpen}
                  aria-controls={mobileServicesId}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <span className="mobile-drawer__link-main">
                    <span className="mobile-drawer__idx tabular-num">02</span>
                    <span>Services</span>
                  </span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={`navbar-chevron${
                      mobileServicesOpen ? ' is-open' : ''
                    }`}
                  />
                </button>

                <div
                  id={mobileServicesId}
                  className="mobile-drawer__submenu"
                  hidden={!mobileServicesOpen}
                >
                  {SERVICE_COLUMNS.map((column) => (
                    <div key={column.key} className="mobile-drawer__pillar">
                      <span className="mobile-drawer__pillar-label">
                        {column.number} · {column.title}
                      </span>
                      <ul className="mobile-drawer__pillar-list">
                        {column.services.map((service) => (
                          <li key={service.href}>
                            <NavLink
                              to={service.href}
                              className="mobile-drawer__sublink"
                            >
                              <span className="mobile-drawer__sublink-label">
                                {service.label}
                              </span>
                              <span className="mobile-drawer__sublink-desc">
                                {service.description}
                              </span>
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>

              <li className="mobile-drawer__row">
                <NavLink
                  to="/work"
                  className={`mobile-drawer__link${
                    isWorkActive ? ' is-active-parent' : ''
                  }`}
                >
                  <span className="mobile-drawer__link-main">
                    <span className="mobile-drawer__idx tabular-num">03</span>
                    <span>Work</span>
                  </span>
                  <span className="mobile-drawer__active-sq" aria-hidden="true" />
                </NavLink>
              </li>

              <li className="mobile-drawer__row">
                <NavLink to="/contact" className="mobile-drawer__link">
                  <span className="mobile-drawer__link-main">
                    <span className="mobile-drawer__idx tabular-num">04</span>
                    <span>Contact</span>
                  </span>
                  <span className="mobile-drawer__active-sq" aria-hidden="true" />
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <p className="mobile-drawer__avail">
              <span className="mobile-drawer__avail-dot" aria-hidden="true" />
              <span>Booking January 2027 · Founder-led</span>
            </p>
            <Link to="/contact" className="mobile-drawer__cta">
              <span>Book a call</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
