import { useEffect, useId, useRef, useState } from 'react';
import { siteConfig } from '../../../data/siteData';
import { submitEnquiry, validateEnquiry } from '../../../utils/enquiry';
import { homeClosingContent } from '../homeSectionsData';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  website: '',
};

export default function HomeClosingSection({ id = 'start-a-project' }) {
  const headingId = useId();
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const websiteId = useId();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const phoneErrorId = useId();
  const statusId = useId();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const formRef = useRef(null);
  const confirmHeadingRef = useRef(null);
  const startedAtRef = useRef(Date.now());
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (submittedSuccess && confirmHeadingRef.current) {
      confirmHeadingRef.current.focus();
    }
  }, [submittedSuccess]);

  const handleChange = (event) => {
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

  const handleBlur = (event) => {
    const { name } = event.target;
    if (name !== 'fullName' && name !== 'email' && name !== 'phone') return;

    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateEnquiry(values);
    setErrors((prev) => ({
      ...prev,
      [name]: nextErrors[name] || '',
    }));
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
      setSubmittedSuccess(true);
    } catch (err) {
      setSubmitError(
        err?.message ||
          `We could not send your enquiry right now. Please try again or email ${siteConfig.email}.`
      );
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleSendAnother = () => {
    setSubmittedSuccess(false);
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmitError('');
    startedAtRef.current = Date.now();
  };

  return (
    <section id={id} className="home-closing" aria-labelledby={headingId}>
      <div className="container">
        <div className="home-closing__grid" data-reveal>
          <div className="home-closing__intro">
            <h2 id={headingId} className="home-closing__headline">
              {homeClosingContent.headline}
            </h2>
            <p className="home-closing__subtext">{homeClosingContent.subtext}</p>
          </div>

          <div className="home-closing__form-col">
            {!submittedSuccess ? (
              <form
                ref={formRef}
                className="home-closing__form"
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
                    onChange={handleChange}
                  />
                </div>

                <div className="home-closing__field">
                  <label htmlFor={nameId} className="home-closing__label">
                    Full Name
                    <span className="home-closing__required" aria-hidden="true">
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
                    placeholder="Enter your full name"
                    className={`home-closing__input${
                      errors.fullName ? ' is-invalid' : ''
                    }`}
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isSubmitting}
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                    aria-describedby={errors.fullName ? nameErrorId : undefined}
                  />
                  {errors.fullName && (
                    <p
                      id={nameErrorId}
                      className="home-closing__error"
                      role="alert"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="home-closing__field">
                  <label htmlFor={emailId} className="home-closing__label">
                    Email Address
                    <span className="home-closing__required" aria-hidden="true">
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
                    placeholder="Enter your email address"
                    className={`home-closing__input${
                      errors.email ? ' is-invalid' : ''
                    }`}
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isSubmitting}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? emailErrorId : undefined}
                  />
                  {errors.email && (
                    <p
                      id={emailErrorId}
                      className="home-closing__error"
                      role="alert"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="home-closing__field">
                  <label htmlFor={phoneId} className="home-closing__label">
                    Phone Number
                    <span className="home-closing__required" aria-hidden="true">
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
                    placeholder="Enter your phone number"
                    className={`home-closing__input${
                      errors.phone ? ' is-invalid' : ''
                    }`}
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isSubmitting}
                    aria-invalid={errors.phone ? 'true' : 'false'}
                    aria-describedby={errors.phone ? phoneErrorId : undefined}
                  />
                  {errors.phone && (
                    <p
                      id={phoneErrorId}
                      className="home-closing__error"
                      role="alert"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p className="home-closing__error" role="alert">
                    {submitError}
                  </p>
                )}

                <div className="home-closing__actions">
                  <button
                    type="submit"
                    className="home-closing__submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            ) : (
              <div
                className="home-closing__confirmation"
                role="status"
                aria-live="polite"
                aria-labelledby={statusId}
              >
                <h3
                  id={statusId}
                  ref={confirmHeadingRef}
                  tabIndex={-1}
                  className="home-closing__confirm-title"
                >
                  Thank you — we&apos;ve received your enquiry.
                </h3>
                <p className="home-closing__confirm-desc">
                  Your details have been sent to our team at{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="home-closing__inline-email"
                  >
                    {siteConfig.email}
                  </a>
                  . We&apos;ll be in touch shortly.
                </p>

                <button
                  type="button"
                  className="home-closing__reset-link"
                  onClick={handleSendAnother}
                >
                  Send another enquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
