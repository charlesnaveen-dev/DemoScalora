import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import { servicesData, siteConfig } from '../data/siteData';

const BUDGET_OPTIONS = [
  'Under $5k',
  '$5k–$15k',
  '$15k–$35k',
  '$35k+',
  'Not sure yet',
];

const SERVICE_OPTIONS = [
  ...servicesData.map((service) => ({
    id: service.id,
    label: service.title,
  })),
  {
    id: 'multiple-not-sure',
    label: 'Multiple Services / Not Sure Yet',
  },
];

const INITIAL_VALUES = {
  name: '',
  email: '',
  company: '',
  service: '',
  budget: '',
  description: '',
};

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/web-development' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '#enquiry-section', current: true },
];

function getSpokenLabel(control) {
  const label = control.labels?.[0];
  if (!label) return '';
  const clone = label.cloneNode(true);
  clone.querySelectorAll('[aria-hidden="true"]').forEach((el) => el.remove());
  return clone.textContent.replace(/\s+/g, ' ').trim();
}

function getSpokenError(control) {
  const errorId = control.dataset?.error;
  if (!errorId) return '';
  const errorEl = document.getElementById(errorId);
  if (!errorEl) return '';
  const clone = errorEl.cloneNode(true);
  clone.querySelectorAll('[aria-hidden="true"]').forEach((el) => el.remove());
  clone
    .querySelectorAll('[role="img"][aria-label]')
    .forEach((el) => el.replaceWith(`${el.getAttribute('aria-label')}: `));
  return clone.textContent.replace(/\s+/g, ' ').trim();
}

function linkErrorToControl(control, shown) {
  const errorId = control.dataset?.error;
  if (!errorId) return;
  const ids = (control.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) {
    control.setAttribute('aria-describedby', ids.join(' '));
  } else {
    control.removeAttribute('aria-describedby');
  }
}

function buildEnquiryText(data) {
  const lines = [
    `Name: ${data.name}`,
    `Work Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : null,
    `Service Required: ${data.service}`,
    data.budget ? `Project Budget: ${data.budget}` : null,
    '',
    'Project Description:',
    data.description,
  ].filter((line) => line !== null);
  return lines.join('\n');
}

export default function ContactPreview() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [submittedData, setSubmittedData] = useState(null);
  const [announcement, setAnnouncement] = useState('');
  const [copied, setCopied] = useState(false);
  const [serviceErrorVisible, setServiceErrorVisible] = useState(false);
  const [navTheme, setNavTheme] = useState('dark');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const [closingInView, setClosingInView] = useState(false);

  const heroRef = useRef(null);
  const formSectionRef = useRef(null);
  const closingSectionRef = useRef(null);
  const formRef = useRef(null);
  const serviceFieldsetRef = useRef(null);
  const firstServiceRadioRef = useRef(null);
  const confirmationHeadingRef = useRef(null);
  const drawerRef = useRef(null);
  const drawerSheetRef = useRef(null);
  const mobileToggleRef = useRef(null);

  const dirtyStateRef = useRef(new WeakMap());
  const flaggedRef = useRef(new WeakSet());
  const announcedRef = useRef(new WeakSet());
  const announceTimerRef = useRef(null);
  const announcedFieldRef = useRef(null);
  const submitFocusScheduledRef = useRef(false);

  const supportsUserInvalid =
    typeof window !== 'undefined' &&
    typeof CSS !== 'undefined' &&
    CSS.supports('selector(:user-invalid)');

  // Respect prefers-reduced-motion for scroll-reveal observers
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setFormInView(true);
      setClosingInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === formSectionRef.current) {
            setFormInView(true);
            observer.unobserve(entry.target);
          } else if (entry.target === closingSectionRef.current) {
            setClosingInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    if (formSectionRef.current) observer.observe(formSectionRef.current);
    if (closingSectionRef.current) observer.observe(closingSectionRef.current);

    return () => observer.disconnect();
  }, []);

  // Track which surface sits under the fixed transparent navbar
  useEffect(() => {
    const handleScroll = () => {
      const heroRect = heroRef.current?.getBoundingClientRect();
      const closingRect = closingSectionRef.current?.getBoundingClientRect();

      if (closingRect && closingRect.top <= 72) {
        setNavTheme('closing');
      } else if (heroRect && heroRect.bottom <= 72) {
        setNavTheme('light');
      } else {
        setNavTheme('dark');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Close mobile drawer when resizing up to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = (e) => {
      if (e.matches && drawerRef.current?.open) {
        drawerRef.current.close();
        setDrawerOpen(false);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const announceText = useCallback((text) => {
    if (!text) return;
    clearTimeout(announceTimerRef.current);
    setAnnouncement('');
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(text);
    }, 300);
  }, []);

  const announceFieldError = useCallback((control) => {
    const errorText = getSpokenError(control);
    if (!errorText) return;
    const label = getSpokenLabel(control);
    const prefix = label ? `${label}: ` : '';

    clearTimeout(announceTimerRef.current);
    setAnnouncement('');
    announcedFieldRef.current = control;

    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(`${prefix}${errorText}`);
    }, 500);
  }, []);

  const syncControlState = useCallback(
    (control, { announce = false, forceFallback = false } = {}) => {
      if (!control?.matches?.('input[type="text"], input[type="email"], textarea')) {
        return;
      }

      const isValid = control.validity.valid;

      if (!supportsUserInvalid) {
        const state = dirtyStateRef.current.get(control);
        const shouldShowFallback =
          forceFallback || Boolean(state?.hasInteracted && state?.hasBlurred);

        if (shouldShowFallback) {
          control.classList.toggle('cp-user-invalid-fallback', !isValid);
          control.classList.toggle('cp-user-valid-fallback', isValid);
        }
      }

      const isVisuallyInvalid = supportsUserInvalid
        ? control.matches(':user-invalid')
        : control.classList.contains('cp-user-invalid-fallback');

      if (isVisuallyInvalid) {
        if (announce && !announcedRef.current.has(control)) {
          announceFieldError(control);
          announcedRef.current.add(control);
        }
        control.setAttribute('aria-invalid', 'true');
        linkErrorToControl(control, true);
        flaggedRef.current.add(control);
      } else if (
        flaggedRef.current.has(control) ||
        control.getAttribute('aria-invalid') !== 'true'
      ) {
        control.setAttribute('aria-invalid', 'false');
        linkErrorToControl(control, false);
        flaggedRef.current.delete(control);
        announcedRef.current.delete(control);

        if (announcedFieldRef.current === control) {
          clearTimeout(announceTimerRef.current);
          setAnnouncement('');
        }
      }
    },
    [announceFieldError, supportsUserInvalid]
  );

  // Initialize aria-invalid="false" on text inputs & textarea
  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl || submittedData) return;
    formEl
      .querySelectorAll('input[type="text"], input[type="email"], textarea')
      .forEach((el) => syncControlState(el));
  }, [submittedData, syncControlState]);

  useEffect(() => {
    return () => {
      clearTimeout(announceTimerRef.current);
    };
  }, []);

  // Move focus to confirmation heading when summary panel opens
  useEffect(() => {
    if (submittedData && confirmationHeadingRef.current) {
      confirmationHeadingRef.current.focus();
    }
  }, [submittedData]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    const control = event.target;
    if (!supportsUserInvalid) {
      const state = dirtyStateRef.current.get(control) || {
        hasInteracted: false,
        hasBlurred: false,
      };
      state.hasInteracted = true;
      dirtyStateRef.current.set(control, state);
    }

    if (control.hasAttribute('aria-invalid')) {
      syncControlState(control);
    }
  };

  const handleServiceChange = (label) => {
    setValues((prev) => ({ ...prev, service: label }));
    if (serviceErrorVisible) {
      setServiceErrorVisible(false);
      setAnnouncement('');
    }
  };

  const handleBudgetClick = (option) => {
    // Budget is optional: clicking an already-selected pill clears the selection
    setValues((prev) => ({
      ...prev,
      budget: prev.budget === option ? '' : option,
    }));
  };

  const handleFieldBlur = (event) => {
    const control = event.target;
    if (!control?.matches?.('input[type="text"], input[type="email"], textarea')) {
      return;
    }

    if (!supportsUserInvalid) {
      const state = dirtyStateRef.current.get(control) || {
        hasInteracted: false,
        hasBlurred: false,
      };
      state.hasBlurred = true;
      if (control.value !== '') {
        state.hasInteracted = true;
      }
      dirtyStateRef.current.set(control, state);
    }

    syncControlState(control, { announce: true });
  };

  const handleInvalidCapture = (event) => {
    event.preventDefault();
    const control = event.target;

    if (control?.name === 'service') {
      setServiceErrorVisible(true);
      announceText('Service Required: Please select a service area.');
    } else if (
      control?.matches?.('input[type="text"], input[type="email"], textarea')
    ) {
      if (!supportsUserInvalid) {
        dirtyStateRef.current.set(control, {
          hasInteracted: true,
          hasBlurred: true,
        });
      }
      announcedRef.current.add(control);
      syncControlState(control, { forceFallback: true });
    }

    if (!submitFocusScheduledRef.current && formRef.current) {
      submitFocusScheduledRef.current = true;
      requestAnimationFrame(() => {
        submitFocusScheduledRef.current = false;
        const firstInvalid = formRef.current?.querySelector(':invalid');
        if (firstInvalid?.name === 'service') {
          firstServiceRadioRef.current?.focus();
        } else {
          firstInvalid?.focus();
        }
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formEl = formRef.current;
    if (!formEl) return;

    const serviceMissing = !values.service;
    if (serviceMissing) {
      setServiceErrorVisible(true);
    }

    if (!formEl.checkValidity() || serviceMissing) {
      const firstInvalid = formEl.querySelector(':invalid');
      if (firstInvalid?.name === 'service' || (!firstInvalid && serviceMissing)) {
        firstServiceRadioRef.current?.focus();
      } else {
        firstInvalid?.focus();
      }
      return;
    }

    setServiceErrorVisible(false);
    setSubmittedData({ ...values });
  };

  const handleEditForm = () => {
    setCopied(false);
    setSubmittedData(null);
  };

  const handleResetForm = () => {
    setValues(INITIAL_VALUES);
    setSubmittedData(null);
    setServiceErrorVisible(false);
    setCopied(false);
    setAnnouncement('');
    dirtyStateRef.current = new WeakMap();
    flaggedRef.current = new WeakSet();
    announcedRef.current = new WeakSet();
  };

  const handleCopySummary = async () => {
    if (
      !submittedData ||
      typeof navigator === 'undefined' ||
      !navigator.clipboard
    ) {
      return;
    }
    try {
      await navigator.clipboard.writeText(buildEnquiryText(submittedData));
      setCopied(true);
      setAnnouncement('Project enquiry summary copied to clipboard.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable; mailto and WhatsApp links remain available
    }
  };

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = drawerRef.current;
    if (dialog?.open) dialog.close();
    setDrawerOpen(false);
    mobileToggleRef.current?.focus();
  };

  const handleDrawerBackdropClick = (event) => {
    if (
      drawerSheetRef.current &&
      !drawerSheetRef.current.contains(event.target)
    ) {
      closeDrawer();
    }
  };

  const mailtoHref = submittedData
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        `Project Enquiry — ${submittedData.service} (${submittedData.name})`
      )}&body=${encodeURIComponent(buildEnquiryText(submittedData))}`
    : '';

  const whatsappHref = submittedData
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        `Hi SCALAROW, here are my project enquiry details:\n\n${buildEnquiryText(
          submittedData
        )}`
      )}`
    : siteConfig.whatsappUrl;

  const descriptionLength = values.description.length;
  const minMet = descriptionLength >= 20;

  return (
    <div className="cp-root">
      <a href="#cp-main" className="cp-skip-link">
        Skip to main content
      </a>

      {/* Transparent Fixed Navbar over Dark Hero */}
      <header
        className={`cp-nav cp-nav--${navTheme}`}
        aria-label="Primary navigation"
      >
        <div className="cp-nav__inner">
          <a href="/" className="cp-nav__brand">
            SCALAROW
          </a>

          <nav className="cp-nav__links" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="cp-nav__link"
                aria-current={link.current ? 'page' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            ref={mobileToggleRef}
            type="button"
            className="cp-nav__menu-btn"
            aria-expanded={drawerOpen}
            aria-controls="cp-mobile-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={drawerOpen ? closeDrawer : openDrawer}
          >
            <span>Menu</span>
            <Menu size={16} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <dialog
        id="cp-mobile-drawer"
        ref={drawerRef}
        className="cp-drawer"
        aria-label="Mobile navigation"
        onCancel={(event) => {
          event.preventDefault();
          closeDrawer();
        }}
        onClick={handleDrawerBackdropClick}
      >
        <div ref={drawerSheetRef} className="cp-drawer__sheet">
          <div className="cp-drawer__head">
            <span className="cp-nav__brand">SCALAROW</span>
            <button
              type="button"
              className="cp-drawer__close"
              aria-label="Close navigation menu"
              onClick={closeDrawer}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <nav className="cp-drawer__nav" aria-label="Mobile links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="cp-drawer__link"
                aria-current={link.current ? 'page' : undefined}
                onClick={link.current ? closeDrawer : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </dialog>

      <main id="cp-main">
        {/* SECTION 01 — HERO */}
        <section ref={heroRef} className="cp-hero" aria-labelledby="cp-hero-title">
          <div className="cp-hero__gradient" aria-hidden="true" />
          <div className="cp-hero__grain" aria-hidden="true" />

          <div className="cp-hero__inner">
            <p className="cp-label cp-hero__label">Contact Scalarow</p>

            <h1 id="cp-hero-title" className="cp-hero__headline">
              <span className="cp-line-mask">
                <span className="cp-line cp-line--1">let&apos;s talk about</span>
              </span>
              <span className="cp-line-mask">
                <span className="cp-line cp-line--2">
                  what you&apos;re{' '}
                  <em className="cp-hero__serif">building.</em>
                </span>
              </span>
            </h1>

            <div className="cp-hero__footer">
              <a href="#enquiry-section" className="cp-hero__scroll">
                <span>Start a project brief</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <span className="cp-hero__meta">{siteConfig.location}</span>
            </div>
          </div>
        </section>

        {/* SECTION 02 — CONTACT FORM */}
        <section
          id="enquiry-section"
          ref={formSectionRef}
          className={`cp-form-section${formInView ? ' is-in-view' : ''}`}
          aria-labelledby="cp-enquiry-heading"
        >
          <div className="cp-form-section__grid">
            {/* Left Column — Sticky Intro + WhatsApp Link */}
            <aside className="cp-intro" aria-label="Direct studio contact">
              <div className="cp-intro__sticky">
                <p className="cp-label cp-label--on-light">Project Enquiry</p>
                <h2 id="cp-enquiry-heading" className="cp-intro__title">
                  Tell us about what you need to build or streamline.
                </h2>
                <p className="cp-intro__copy">
                  Share a short brief and we&apos;ll prepare a structured summary
                  you can send directly via email or WhatsApp.
                </p>

                <div className="cp-intro__divider" aria-hidden="true" />

                <div className="cp-direct">
                  <p className="cp-label cp-label--on-light">Direct Line</p>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cp-whatsapp-link"
                  >
                    <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                    <span>{siteConfig.whatsappDisplay}</span>
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Column — Editorial Form / Confirmation Summary */}
            <div className="cp-form-col">
              <div aria-live="polite" className="visually-hidden">
                {announcement}
              </div>

              {!submittedData ? (
                <form
                  ref={formRef}
                  className="cp-form"
                  onSubmit={handleSubmit}
                  onInvalidCapture={handleInvalidCapture}
                  onBlurCapture={handleFieldBlur}
                >
                  {/* GROUP 01 — YOU */}
                  <fieldset className="cp-group">
                    <legend className="cp-group__legend">
                      <span className="cp-label cp-label--on-light">
                        01 — You
                      </span>
                    </legend>

                    <div className="cp-group__fields">
                      <div className="cp-row-two">
                        <div className="cp-field">
                          <label htmlFor="cp-name" className="cp-field__label">
                            Name
                            <span className="cp-field__req" aria-hidden="true">
                              *
                            </span>
                          </label>
                          <div className="cp-input-wrap">
                            <input
                              id="cp-name"
                              name="name"
                              type="text"
                              required
                              autoComplete="name"
                              enterKeyHint="next"
                              placeholder="Your full name"
                              className="cp-input"
                              value={values.name}
                              onChange={handleFieldChange}
                              data-error="cp-name-error"
                            />
                            <span className="cp-underline" aria-hidden="true" />
                          </div>
                          <div id="cp-name-error" className="cp-error">
                            <AlertCircle size={15} role="img" aria-label="Error" />
                            <span>Please enter your name.</span>
                          </div>
                        </div>

                        <div className="cp-field">
                          <label htmlFor="cp-email" className="cp-field__label">
                            Work Email
                            <span className="cp-field__req" aria-hidden="true">
                              *
                            </span>
                          </label>
                          <div className="cp-input-wrap">
                            <input
                              id="cp-email"
                              name="email"
                              type="email"
                              required
                              autoComplete="email"
                              autoCorrect="off"
                              autoCapitalize="none"
                              spellCheck={false}
                              enterKeyHint="next"
                              placeholder="you@company.com"
                              className="cp-input"
                              value={values.email}
                              onChange={handleFieldChange}
                              data-error="cp-email-error"
                            />
                            <span className="cp-underline" aria-hidden="true" />
                          </div>
                          <div id="cp-email-error" className="cp-error">
                            <AlertCircle size={15} role="img" aria-label="Error" />
                            <span>
                              Enter an email address in the format you@company.com.
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="cp-field">
                        <label htmlFor="cp-company" className="cp-field__label">
                          Company
                          <span className="cp-field__opt">Optional</span>
                        </label>
                        <div className="cp-input-wrap">
                          <input
                            id="cp-company"
                            name="company"
                            type="text"
                            autoComplete="organization"
                            enterKeyHint="next"
                            placeholder="Organization or team name"
                            className="cp-input"
                            value={values.company}
                            onChange={handleFieldChange}
                          />
                          <span className="cp-underline" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </fieldset>

                  {/* GROUP 02 — THE PROJECT */}
                  <fieldset
                    ref={serviceFieldsetRef}
                    className="cp-group"
                  >
                    <legend className="cp-group__legend">
                      <span className="cp-label cp-label--on-light">
                        02 — The Project
                      </span>
                    </legend>

                    <div className="cp-group__fields">
                      <div
                        className="cp-field"
                        role="radiogroup"
                        aria-labelledby="cp-service-label"
                        aria-required="true"
                        aria-invalid={serviceErrorVisible ? 'true' : 'false'}
                        aria-describedby={
                          serviceErrorVisible ? 'cp-service-error' : undefined
                        }
                      >
                        <span id="cp-service-label" className="cp-field__label">
                          Service Required
                          <span className="cp-field__req" aria-hidden="true">
                            *
                          </span>
                        </span>

                        <div className="cp-pills">
                          {SERVICE_OPTIONS.map((option, index) => {
                            const selected = values.service === option.label;
                            return (
                              <label
                                key={option.id}
                                className={`cp-pill${selected ? ' is-selected' : ''}`}
                              >
                                <input
                                  ref={index === 0 ? firstServiceRadioRef : undefined}
                                  type="radio"
                                  name="service"
                                  value={option.label}
                                  required={index === 0}
                                  checked={selected}
                                  onChange={() => handleServiceChange(option.label)}
                                  className="cp-pill__input"
                                />
                                <span className="cp-pill__label">{option.label}</span>
                              </label>
                            );
                          })}
                        </div>

                        {serviceErrorVisible && (
                          <div
                            id="cp-service-error"
                            className="cp-error cp-error--visible"
                          >
                            <AlertCircle size={15} role="img" aria-label="Error" />
                            <span>Please select a service area.</span>
                          </div>
                        )}
                      </div>

                      <div className="cp-field">
                        <div className="cp-field__label-row">
                          <label
                            htmlFor="cp-description"
                            className="cp-field__label"
                          >
                            Project Description
                            <span className="cp-field__req" aria-hidden="true">
                              *
                            </span>
                          </label>
                          <span
                            className={`cp-counter tabular-num${
                              minMet ? ' is-met' : ''
                            }`}
                            aria-live="polite"
                          >
                            {descriptionLength} / 20 min
                          </span>
                        </div>
                        <div className="cp-input-wrap">
                          <textarea
                            id="cp-description"
                            name="description"
                            required
                            minLength={20}
                            rows={4}
                            enterKeyHint="done"
                            placeholder="Share your goals, current bottleneck, or target timeline"
                            className="cp-input cp-textarea"
                            value={values.description}
                            onChange={handleFieldChange}
                            data-error="cp-description-error"
                          />
                          <span className="cp-underline" aria-hidden="true" />
                        </div>
                        <div id="cp-description-error" className="cp-error">
                          <AlertCircle size={15} role="img" aria-label="Error" />
                          <span>
                            Please describe your project in at least 20 characters
                            so we can prepare a useful response.
                          </span>
                        </div>
                      </div>
                    </div>
                  </fieldset>

                  {/* GROUP 03 — BUDGET */}
                  <fieldset className="cp-group">
                    <legend className="cp-group__legend">
                      <span className="cp-label cp-label--on-light">
                        03 — Budget
                      </span>
                    </legend>

                    <div className="cp-group__fields">
                      <div
                        className="cp-field"
                        role="radiogroup"
                        aria-labelledby="cp-budget-label"
                      >
                        <span id="cp-budget-label" className="cp-field__label">
                          Project Budget
                          <span className="cp-field__opt">Optional</span>
                        </span>

                        <div className="cp-pills">
                          {BUDGET_OPTIONS.map((option) => {
                            const selected = values.budget === option;
                            return (
                              <label
                                key={option}
                                className={`cp-pill${selected ? ' is-selected' : ''}`}
                              >
                                <input
                                  type="radio"
                                  name="budget"
                                  value={option}
                                  checked={selected}
                                  onChange={() =>
                                    setValues((prev) => ({
                                      ...prev,
                                      budget: option,
                                    }))
                                  }
                                  onClick={(event) => {
                                    if (values.budget === option) {
                                      event.preventDefault();
                                      handleBudgetClick(option);
                                    }
                                  }}
                                  className="cp-pill__input"
                                />
                                <span className="cp-pill__label">{option}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </fieldset>

                  {/* Submit Action */}
                  <div className="cp-submit-row">
                    <button type="submit" className="cp-submit-btn">
                      <span className="cp-submit-btn__fill" aria-hidden="true" />
                      <span className="cp-submit-btn__content">
                        <span>Prepare Enquiry</span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="cp-confirmation">
                  <p className="cp-label cp-label--on-light">
                    Enquiry Summary Ready
                  </p>
                  <h3
                    ref={confirmationHeadingRef}
                    tabIndex={-1}
                    className="cp-confirmation__title"
                  >
                    Review &amp; send your enquiry
                  </h3>
                  <p className="cp-confirmation__desc">
                    This site runs as a static frontend with no automatic mail
                    server, so nothing has been transmitted yet. Use one of the
                    direct channels below to send your pre-filled brief straight
                    to our studio.
                  </p>

                  <dl className="cp-summary">
                    <div className="cp-summary__row">
                      <dt>Name</dt>
                      <dd>{submittedData.name}</dd>
                    </div>
                    <div className="cp-summary__row">
                      <dt>Work Email</dt>
                      <dd>{submittedData.email}</dd>
                    </div>
                    {submittedData.company && (
                      <div className="cp-summary__row">
                        <dt>Company</dt>
                        <dd>{submittedData.company}</dd>
                      </div>
                    )}
                    <div className="cp-summary__row">
                      <dt>Service Required</dt>
                      <dd>{submittedData.service}</dd>
                    </div>
                    {submittedData.budget && (
                      <div className="cp-summary__row">
                        <dt>Project Budget</dt>
                        <dd>{submittedData.budget}</dd>
                      </div>
                    )}
                    <div className="cp-summary__row">
                      <dt>Project Description</dt>
                      <dd>{submittedData.description}</dd>
                    </div>
                  </dl>

                  <div className="cp-confirmation__actions">
                    <a href={mailtoHref} className="cp-submit-btn">
                      <span className="cp-submit-btn__fill" aria-hidden="true" />
                      <span className="cp-submit-btn__content">
                        <Mail size={16} aria-hidden="true" />
                        <span>Open Pre-filled Email</span>
                      </span>
                    </a>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cp-secondary-btn"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      className="cp-secondary-btn"
                      onClick={handleCopySummary}
                    >
                      {copied ? (
                        <Check size={16} aria-hidden="true" />
                      ) : (
                        <Copy size={16} aria-hidden="true" />
                      )}
                      <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                    </button>
                  </div>

                  <div className="cp-confirmation__links">
                    <button
                      type="button"
                      className="cp-text-link"
                      onClick={handleEditForm}
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      className="cp-text-link"
                      onClick={handleResetForm}
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 03 — CLOSING */}
        <section
          ref={closingSectionRef}
          className={`cp-closing${closingInView ? ' is-in-view' : ''}`}
          aria-labelledby="cp-closing-label"
        >
          <div className="cp-closing__inner">
            <p id="cp-closing-label" className="cp-label cp-closing__label">
              Or write directly
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="cp-closing__email"
            >
              <span>{siteConfig.email}</span>
              <ArrowUpRight
                className="cp-closing__arrow"
                aria-hidden="true"
                strokeWidth={1.25}
              />
            </a>
            <div className="cp-closing__bottom">
              <span className="cp-closing__meta">{siteConfig.brand}</span>
              <span className="cp-closing__meta">{siteConfig.location}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
