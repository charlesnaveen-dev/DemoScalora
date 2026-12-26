import { useEffect, useId, useRef, useState } from 'react';
import { siteConfig } from '../../../data/siteData';
import { homeClosingContent } from '../homeSectionsData';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  return errors;
}

function buildEnquiryText(data) {
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone Number: ${data.phone}` : null,
    data.message ? '' : null,
    data.message ? 'Project Details:' : null,
    data.message ? data.message : null,
  ].filter((line) => line !== null);

  return lines.join('\n');
}

export default function HomeClosingSection({ id = 'start-a-project' }) {
  const headingId = useId();
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const messageId = useId();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const statusId = useId();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef(null);
  const confirmHeadingRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    if (submittedData && confirmHeadingRef.current) {
      confirmHeadingRef.current.focus();
    }
  }, [submittedData]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setSubmitError('');

    if (touched[name]) {
      const nextErrors = validateFields(nextValues);
      setErrors((prev) => ({
        ...prev,
        [name]: nextErrors[name] || '',
      }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    if (name !== 'name' && name !== 'email') return;

    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateFields(values);
    setErrors((prev) => ({
      ...prev,
      [name]: nextErrors[name] || '',
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setTouched({ name: true, email: true });
    setSubmitError('');

    const validationErrors = validateFields(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstFieldName = validationErrors.name ? 'name' : 'email';
      const target = formRef.current?.elements?.[firstFieldName];
      target?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
      };

      setSubmittedData(payload);
      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
      setCopied(false);
    } catch {
      setSubmitError(
        'We could not prepare your message right now. Please try again or email us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData || typeof navigator === 'undefined' || !navigator.clipboard) {
      setSubmitError('Unable to copy automatically. Please use email or WhatsApp below.');
      return;
    }

    try {
      await navigator.clipboard.writeText(buildEnquiryText(submittedData));
      setCopied(true);
      setSubmitError('');
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setSubmitError('Unable to copy automatically. Please use email or WhatsApp below.');
    }
  };

  const handleSendAnother = () => {
    setSubmittedData(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmitError('');
    setCopied(false);
  };

  const summaryText = submittedData ? buildEnquiryText(submittedData) : '';
  const mailtoHref = submittedData
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        `Project Enquiry — ${submittedData.name}`
      )}&body=${encodeURIComponent(summaryText)}`
    : '';
  const whatsappHref = submittedData
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        `Hi SCALAROW, here are my project enquiry details:\n\n${summaryText}`
      )}`
    : siteConfig.whatsappUrl;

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
            {!submittedData ? (
              <form
                ref={formRef}
                className="home-closing__form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="home-closing__field">
                  <label htmlFor={nameId} className="home-closing__label">
                    Name
                    <span className="home-closing__required" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your name"
                    className={`home-closing__input${
                      errors.name ? ' is-invalid' : ''
                    }`}
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? nameErrorId : undefined}
                  />
                  {errors.name && (
                    <p
                      id={nameErrorId}
                      className="home-closing__error"
                      role="alert"
                    >
                      {errors.name}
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
                    <span className="home-closing__optional">(Optional)</span>
                  </label>
                  <input
                    id={phoneId}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="Enter your phone number"
                    className="home-closing__input"
                    value={values.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="home-closing__field">
                  <label htmlFor={messageId} className="home-closing__label">
                    Tell us about your project
                    <span className="home-closing__optional">(Optional)</span>
                  </label>
                  <textarea
                    id={messageId}
                    name="message"
                    rows={4}
                    placeholder="Tell us a little about your project..."
                    className="home-closing__textarea"
                    value={values.message}
                    onChange={handleChange}
                  />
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
                    {isSubmitting ? 'Preparing...' : 'Send Message'}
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
                  Your message is ready to send.
                </h3>
                <p className="home-closing__confirm-desc">
                  This site runs as a static frontend with no automatic mail
                  server, so nothing has been transmitted yet. Send your
                  pre-filled details directly via email or WhatsApp below.
                </p>

                <dl className="home-closing__summary">
                  <div className="home-closing__summary-row">
                    <dt>Name</dt>
                    <dd>{submittedData.name}</dd>
                  </div>
                  <div className="home-closing__summary-row">
                    <dt>Email</dt>
                    <dd>{submittedData.email}</dd>
                  </div>
                  {submittedData.phone && (
                    <div className="home-closing__summary-row">
                      <dt>Phone</dt>
                      <dd>{submittedData.phone}</dd>
                    </div>
                  )}
                  {submittedData.message && (
                    <div className="home-closing__summary-row">
                      <dt>Project</dt>
                      <dd>{submittedData.message}</dd>
                    </div>
                  )}
                </dl>

                {submitError && (
                  <p className="home-closing__error" role="alert">
                    {submitError}
                  </p>
                )}

                <div className="home-closing__confirm-actions">
                  <a href={mailtoHref} className="home-closing__submit">
                    Open pre-filled email
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-closing__secondary-btn"
                  >
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    className="home-closing__secondary-btn"
                    onClick={handleCopySummary}
                  >
                    {copied ? 'Copied summary' : 'Copy summary'}
                  </button>
                </div>

                <button
                  type="button"
                  className="home-closing__reset-link"
                  onClick={handleSendAnother}
                >
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
