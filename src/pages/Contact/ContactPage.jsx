import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react';
import SeoHead from '../../components/SeoHead/SeoHead';
import { siteConfig } from '../../data/siteData';
import { prefersReducedMotion } from '../../utils/motion';
import './ContactPage.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  description: '',
};

/**
 * Extracts readable label text from a form control's label element,
 * excluding decorative/required markers.
 */
function getSpokenLabel(control) {
  const label = control.labels?.[0];
  if (!label) return '';
  const clone = label.cloneNode(true);
  clone.querySelectorAll('[aria-hidden="true"]').forEach((el) => el.remove());
  return clone.textContent.replace(/\s+/g, ' ').trim();
}

/**
 * Extracts readable error text from the control's associated error element.
 */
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

/**
 * Lists the error element ID in aria-describedby only while invalid,
 * preserving any existing hint IDs.
 */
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

export default function ContactPage() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [submittedData, setSubmittedData] = useState(null);
  const [announcement, setAnnouncement] = useState('');
  const [copied, setCopied] = useState(false);

  const pageRef = useRef(null);
  const formRef = useRef(null);
  const confirmationHeadingRef = useRef(null);

  // Subtle entrance choreography matching Scalarow's restrained motion language
  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 640px)', () => {
        gsap.from('[data-contact-anim]', {
          y: 16,
          opacity: 0,
          duration: 0.56,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });

      mm.add('(max-width: 639px)', () => {
        gsap.from('[data-contact-anim]', {
          y: 12,
          opacity: 0,
          duration: 0.46,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
    }, pageEl);

    return () => ctx.revert();
  }, []);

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

  const announceFieldError = useCallback((control) => {
    const errorText = getSpokenError(control);
    if (!errorText) return;
    const label = getSpokenLabel(control);
    const prefix = label ? `${label}: ` : '';

    clearTimeout(announceTimerRef.current);
    setAnnouncement('');
    announcedFieldRef.current = control;

    // Delay announcement slightly so screen readers finish announcing the next focused field
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(`${prefix}${errorText}`);
    }, 500);
  }, []);

  const syncControlState = useCallback(
    (control, { announce = false, forceFallback = false } = {}) => {
      if (!control?.matches?.('input, select, textarea')) return;

      const isValid = control.validity.valid;

      if (!supportsUserInvalid) {
        const state = dirtyStateRef.current.get(control);
        const shouldShowFallback =
          forceFallback || Boolean(state?.hasInteracted && state?.hasBlurred);

        if (shouldShowFallback) {
          control.classList.toggle('user-invalid-fallback', !isValid);
          control.classList.toggle('user-valid-fallback', isValid);
        }
      }

      const isVisuallyInvalid = supportsUserInvalid
        ? control.matches(':user-invalid')
        : control.classList.contains('user-invalid-fallback');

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

  // Initialize aria-invalid="false" on form controls when form mounts
  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl || submittedData) return;

    formEl
      .querySelectorAll('input, select, textarea')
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

  const handleFieldBlur = (event) => {
    const control = event.target;
    if (!control?.matches?.('input, select, textarea')) return;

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
    // Prevent native browser tooltip bubble so our inline error message is shown cleanly
    event.preventDefault();
    const control = event.target;
    if (!control?.matches?.('input, select, textarea')) return;

    if (!supportsUserInvalid) {
      dirtyStateRef.current.set(control, {
        hasInteracted: true,
        hasBlurred: true,
      });
    }

    announcedRef.current.add(control);
    syncControlState(control, { forceFallback: true });

    // Focus the first invalid control once per failed submit attempt
    if (!submitFocusScheduledRef.current && formRef.current) {
      submitFocusScheduledRef.current = true;
      requestAnimationFrame(() => {
        submitFocusScheduledRef.current = false;
        const firstInvalid = formRef.current?.querySelector(':invalid');
        firstInvalid?.focus();
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formEl = formRef.current;
    if (!formEl) return;

    if (!formEl.checkValidity()) {
      const firstInvalid = formEl.querySelector(':invalid');
      firstInvalid?.focus();
      return;
    }

    setSubmittedData({ ...values });
  };

  const handleEditForm = () => {
    setCopied(false);
    setSubmittedData(null);
  };

  const handleResetForm = () => {
    setValues(INITIAL_VALUES);
    setSubmittedData(null);
    setCopied(false);
    setAnnouncement('');
    dirtyStateRef.current = new WeakMap();
    flaggedRef.current = new WeakSet();
    announcedRef.current = new WeakSet();
  };

  const buildEnquiryText = (data) => {
    const lines = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone Number: ${data.phone}` : null,
      '',
      'Project Description:',
      data.description,
    ].filter((line) => line !== null);
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedData || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(buildEnquiryText(submittedData));
      setCopied(true);
      setAnnouncement('Project enquiry summary copied to clipboard.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard permission denied; fallback is mailto/WhatsApp links
    }
  };

  const mailtoHref = submittedData
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        `Project Enquiry — ${submittedData.name}`
      )}&body=${encodeURIComponent(buildEnquiryText(submittedData))}`
    : '';

  const whatsappHref = submittedData
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        `Hi SCALAROW, here are my project enquiry details:\n\n${buildEnquiryText(
          submittedData
        )}`
      )}`
    : siteConfig.whatsappUrl;

  return (
    <div ref={pageRef} className="contact-page">
      <SeoHead route="/contact" />

      <div className="contact-container">
        <header className="contact-hero">
          <span className="contact-eyebrow" data-contact-anim>
            GET IN TOUCH
          </span>
          <h1 className="contact-hero__title" data-contact-anim>
            Let&apos;s talk about your next project.
          </h1>
          <p className="contact-hero__desc" data-contact-anim>
            Tell us a little about what you&apos;re looking to build. We&apos;ll get back to
            you shortly.
          </p>
        </header>

        <section
          className="contact-form-section"
          aria-labelledby="enquiry-heading"
          data-contact-anim
        >
          {/* Single polite live region for field validation announcements */}
          <div aria-live="polite" className="visually-hidden">
            {announcement}
          </div>

          {!submittedData ? (
            <>
              <h2 id="enquiry-heading" className="contact-form__heading">
                Tell us about your project.
              </h2>

              <form
                ref={formRef}
                className="contact-form"
                onSubmit={handleSubmit}
                onInvalidCapture={handleInvalidCapture}
                onBlurCapture={handleFieldBlur}
              >
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name" className="contact-field__label">
                      Name
                      <span className="contact-field__required" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      className="contact-input"
                      value={values.name}
                      onChange={handleFieldChange}
                      data-error="name-error"
                    />
                    <div id="name-error" className="contact-field__error">
                      <AlertCircle size={16} role="img" aria-label="Error" />
                      <span>Please enter your name.</span>
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email" className="contact-field__label">
                      Email
                      <span className="contact-field__required" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      className="contact-input"
                      value={values.email}
                      onChange={handleFieldChange}
                      data-error="email-error"
                    />
                    <div id="email-error" className="contact-field__error">
                      <AlertCircle size={16} role="img" aria-label="Error" />
                      <span>Enter an email address in the format you@company.com.</span>
                    </div>
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone" className="contact-field__label">
                    Phone Number
                    <span className="contact-field__optional">(Optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    enterKeyHint="next"
                    className="contact-input"
                    value={values.phone}
                    onChange={handleFieldChange}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-description" className="contact-field__label">
                    Project Description
                    <span className="contact-field__required" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    required
                    minLength={20}
                    rows={5}
                    enterKeyHint="done"
                    className="contact-textarea"
                    value={values.description}
                    onChange={handleFieldChange}
                    data-error="description-error"
                  />
                  <div id="description-error" className="contact-field__error">
                    <AlertCircle size={16} role="img" aria-label="Error" />
                    <span>
                      Please describe your project in at least 20 characters.
                    </span>
                  </div>
                </div>

                <div className="contact-form__actions">
                  <button type="submit" className="contact-submit-btn">
                    <span>Send Enquiry</span>
                    <span className="contact-submit-btn__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="contact-confirmation">
              <div className="contact-confirmation__header">
                <span className="contact-confirmation__badge">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>Enquiry Summary Ready</span>
                </span>
                <h2
                  id="enquiry-heading"
                  ref={confirmationHeadingRef}
                  tabIndex={-1}
                  className="contact-form__heading"
                >
                  Review &amp; send your enquiry
                </h2>
                <p className="contact-confirmation__desc">
                  This site runs as a static frontend with no automatic mail server, so nothing
                  has been transmitted yet. Use one of the direct channels below to send your
                  pre-filled brief straight to our studio.
                </p>
              </div>

              <dl className="contact-summary-list">
                <div className="contact-summary-item">
                  <dt>Name</dt>
                  <dd>{submittedData.name}</dd>
                </div>
                <div className="contact-summary-item">
                  <dt>Email</dt>
                  <dd>{submittedData.email}</dd>
                </div>
                {submittedData.phone && (
                  <div className="contact-summary-item">
                    <dt>Phone Number</dt>
                    <dd>{submittedData.phone}</dd>
                  </div>
                )}
                <div className="contact-summary-item">
                  <dt>Project Description</dt>
                  <dd>{submittedData.description}</dd>
                </div>
              </dl>

              <div className="contact-confirmation__actions">
                <a href={mailtoHref} className="contact-submit-btn">
                  <Mail size={17} aria-hidden="true" />
                  <span>Open Pre-filled Email</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-btn"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={handleCopySummary}
                >
                  {copied ? (
                    <Check size={17} aria-hidden="true" />
                  ) : (
                    <Copy size={17} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                </button>
              </div>

              <div className="contact-confirmation__secondary">
                <button
                  type="button"
                  className="contact-text-btn"
                  onClick={handleEditForm}
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  className="contact-text-btn"
                  onClick={handleResetForm}
                >
                  Reset Form
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
