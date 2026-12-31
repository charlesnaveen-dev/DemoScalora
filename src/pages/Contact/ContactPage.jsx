import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import SeoHead from '../../components/SeoHead/SeoHead';
import { siteConfig } from '../../data/siteData';
import { submitEnquiry, validateEnquiry } from '../../utils/enquiry';
import { prefersReducedMotion } from '../../utils/motion';
import './ContactPage.css';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  website: '',
};

export default function ContactPage() {
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const websiteId = useId();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const phoneErrorId = useId();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const pageRef = useRef(null);
  const formRef = useRef(null);
  const confirmationHeadingRef = useRef(null);
  const startedAtRef = useRef(Date.now());
  const inFlightRef = useRef(false);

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

  useEffect(() => {
    if (submittedSuccess && confirmationHeadingRef.current) {
      confirmationHeadingRef.current.focus();
    }
  }, [submittedSuccess]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setSubmitError('');

    if (touched[name]) {
      const nextErrors = validateEnquiry(nextValues);
      setErrors((prev) => ({
        ...prev,
        [name]: nextErrors[name] || '',
      }));
    }
  };

  const handleFieldBlur = (event) => {
    const { name } = event.target;
    if (name !== 'fullName' && name !== 'email' && name !== 'phone') return;

    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateEnquiry(values);
    setErrors((prev) => ({
      ...prev,
      [name]: nextErrors[name] || '',
    }));

    if (nextErrors[name]) {
      setAnnouncement(nextErrors[name]);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting || inFlightRef.current) return;

    setTouched({ fullName: true, email: true, phone: true });
    setSubmitError('');

    const validationErrors = validateEnquiry(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstFieldName = validationErrors.fullName
        ? 'fullName'
        : validationErrors.email
          ? 'email'
          : 'phone';
      const target = formRef.current?.elements?.[firstFieldName];
      setAnnouncement(validationErrors[firstFieldName]);
      target?.focus();
      return;
    }

    inFlightRef.current = true;
    setIsSubmitting(true);

    try {
      await submitEnquiry({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        website: values.website,
        startedAt: startedAtRef.current,
      });

      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
      startedAtRef.current = Date.now();
      setAnnouncement('Thank you. Your enquiry has been sent.');
      setSubmittedSuccess(true);
    } catch (err) {
      const message =
        err?.message ||
        `We could not send your enquiry right now. Please try again or email ${siteConfig.email}.`;
      setSubmitError(message);
      setAnnouncement(message);
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleSendAnother = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmitError('');
    setSubmittedSuccess(false);
    setAnnouncement('');
    startedAtRef.current = Date.now();
  };

  return (
    <div ref={pageRef} className="contact-page">
      <SeoHead route="/contact" />

      <div className="contact-container">
        <header className="contact-hero">
          <span className="eyebrow" data-contact-anim>
            Get in touch
          </span>
          <h1 className="contact-hero__title" data-contact-anim>
            Let&apos;s talk about your next project.
          </h1>
          <p className="contact-hero__desc" data-contact-anim>
            Leave your details below and we&apos;ll get back to you shortly.
          </p>
        </header>

        <section
          className="contact-form-section"
          aria-labelledby="enquiry-heading"
          data-contact-anim
        >
          <div aria-live="polite" className="visually-hidden">
            {announcement}
          </div>

          {!submittedSuccess ? (
            <>
              <h2 id="enquiry-heading" className="contact-form__heading">
                Send an enquiry
              </h2>

              <form
                ref={formRef}
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
              >
                {/* Honeypot anti-spam field */}
                <div className="enquiry-honeypot" aria-hidden="true">
                  <label htmlFor={websiteId}>Website</label>
                  <input
                    id={websiteId}
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={handleFieldChange}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor={nameId} className="contact-field__label">
                    Full Name
                    <span className="contact-field__required" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id={nameId}
                    name="fullName"
                    type="text"
                    required
                    aria-required="true"
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Enter your full name"
                    className={`contact-input${
                      errors.fullName ? ' is-invalid' : ''
                    }`}
                    value={values.fullName}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    disabled={isSubmitting}
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                    aria-describedby={errors.fullName ? nameErrorId : undefined}
                  />
                  {errors.fullName && (
                    <div
                      id={nameErrorId}
                      className="contact-field__error is-visible"
                      role="alert"
                    >
                      <AlertCircle size={16} aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </div>
                  )}
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor={emailId} className="contact-field__label">
                      Email Address
                      <span className="contact-field__required" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id={emailId}
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      placeholder="you@company.com"
                      className={`contact-input${
                        errors.email ? ' is-invalid' : ''
                      }`}
                      value={values.email}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      disabled={isSubmitting}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? emailErrorId : undefined}
                    />
                    {errors.email && (
                      <div
                        id={emailErrorId}
                        className="contact-field__error is-visible"
                        role="alert"
                      >
                        <AlertCircle size={16} aria-hidden="true" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor={phoneId} className="contact-field__label">
                      Phone Number
                      <span className="contact-field__required" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id={phoneId}
                      name="phone"
                      type="tel"
                      required
                      aria-required="true"
                      autoComplete="tel"
                      inputMode="tel"
                      enterKeyHint="done"
                      placeholder="Enter your phone number"
                      className={`contact-input${
                        errors.phone ? ' is-invalid' : ''
                      }`}
                      value={values.phone}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      disabled={isSubmitting}
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? phoneErrorId : undefined}
                    />
                    {errors.phone && (
                      <div
                        id={phoneErrorId}
                        className="contact-field__error is-visible"
                        role="alert"
                      >
                        <AlertCircle size={16} aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                {submitError && (
                  <div className="contact-submit-error" role="alert">
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="contact-form__actions">
                  <button
                    type="submit"
                    className="contact-submit-btn"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send enquiry'}</span>
                    {!isSubmitting && (
                      <span className="contact-submit-btn__arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="contact-confirmation" role="status" aria-live="polite">
              <div className="contact-confirmation__header">
                <span className="contact-confirmation__badge">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>Enquiry sent</span>
                </span>
                <h2
                  id="enquiry-heading"
                  ref={confirmationHeadingRef}
                  tabIndex={-1}
                  className="contact-form__heading"
                >
                  Thank you — we&apos;ve received your enquiry.
                </h2>
                <p className="contact-confirmation__desc">
                  Your details have been delivered to{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="contact-text-btn"
                  >
                    {siteConfig.email}
                  </a>
                  . We&apos;ll get back to you shortly.
                </p>
              </div>

              <div className="contact-confirmation__secondary">
                <button
                  type="button"
                  className="contact-text-btn"
                  onClick={handleSendAnother}
                >
                  Send another enquiry
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
