import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';

const PREVIEW_VIEWPORTS = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'mobile', label: 'Mobile' },
];

export default function ServiceSectionsPreview() {
  const [viewport, setViewport] = useState('desktop');
  const [activeStep, setActiveStep] = useState(0);

  const webDev = SERVICE_DETAIL_CONTENT['web-development'];
  const { whatYouGet, deliveryProcess } = webDev;
  const deliverables = whatYouGet.items;
  const steps = deliveryProcess.steps;

  // Progress width for the continuous horizontal teal connector line (0% to 100%)
  const progressRatio =
    steps.length > 1 ? activeStep / (steps.length - 1) : 0;

  return (
    <div className="ssp-shell">
      {/* Real existing Scalarow Navbar for accurate context */}
      <Navbar />

      {/* Quiet standalone preview toolbar */}
      <div className="ssp-toolbar" role="region" aria-label="Design preview controls">
        <div className="container ssp-toolbar__inner">
          <p className="ssp-toolbar__meta">
            <span className="ssp-toolbar__label">Standalone Preview</span>
            <span className="ssp-toolbar__sep" aria-hidden="true">/</span>
            <span className="ssp-toolbar__context">
              Web Development · Sections 03 &amp; 04
            </span>
          </p>

          <div
            className="ssp-viewport-switch"
            role="group"
            aria-label="Preview viewport width"
          >
            {PREVIEW_VIEWPORTS.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={`ssp-viewport-btn${
                  viewport === mode.id ? ' is-active' : ''
                }`}
                aria-pressed={viewport === mode.id}
                onClick={() => setViewport(mode.id)}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preview stage — full-width on Desktop, framed on Tablet / Mobile */}
      <main
        className={`ssp-stage ssp-stage--${viewport}`}
        aria-label="Redesigned service page sections"
      >
        <div
          className={`ssp-frame ssp-frame--${viewport}`}
          data-viewport={viewport}
        >
          {/* ================================================================
              SECTION 03 — WHAT YOU GET
              Editorial 3×2 unified matrix, no checkmarks, no rounded cards
              ================================================================ */}
          <section
            id="preview-what-you-get"
            className="ssp-get"
            aria-labelledby="ssp-get-heading"
          >
            <div className="ssp-container">
              <header className="ssp-head">
                <div className="ssp-head__left">
                  <span className="eyebrow">03 / what you get</span>
                  <h2 id="ssp-get-heading" className="display-h2 ssp-head__title">
                    {whatYouGet.heading}
                  </h2>
                </div>
                <p className="ssp-head__intro">{whatYouGet.intro}</p>
              </header>

              <ol className="ssp-get__grid">
                {deliverables.map((item, idx) => {
                  const num = String(idx + 1).padStart(2, '0');
                  return (
                    <li key={item.title} className="ssp-get__item">
                      <div className="ssp-get__rule" aria-hidden="true">
                        <span className="ssp-get__rule-accent" />
                      </div>
                      <div className="ssp-get__meta">
                        <span className="tabular-num ssp-get__num">{num}</span>
                      </div>
                      <h3 className="ssp-get__title">{item.title}</h3>
                      <p className="ssp-get__desc">{item.description}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          {/* ================================================================
              SECTION 04 — HOW WE DELIVER
              Connected horizontal 5-step timeline on soft mint background
              ================================================================ */}
          <section
            id="preview-how-we-deliver"
            className="ssp-process"
            aria-labelledby="ssp-process-heading"
          >
            <div className="ssp-container">
              <header className="ssp-head">
                <div className="ssp-head__left">
                  <span className="eyebrow">04 / how we deliver</span>
                  <h2
                    id="ssp-process-heading"
                    className="display-h2 ssp-head__title"
                  >
                    {deliveryProcess.heading}
                  </h2>
                </div>
                <p className="ssp-head__intro">{deliveryProcess.intro}</p>
              </header>

              <div
                className="ssp-timeline"
                style={{ '--ssp-progress': progressRatio }}
                onMouseLeave={() => setActiveStep(0)}
              >
                {/* Continuous horizontal track (desktop) / vertical rail (mobile) */}
                <div className="ssp-timeline__track" aria-hidden="true">
                  <span className="ssp-timeline__track-fill" />
                </div>

                <ol className="ssp-timeline__list">
                  {steps.map((item, idx) => {
                    const isActive = idx === activeStep;
                    const isReached = idx <= activeStep;

                    return (
                      <li
                        key={item.step}
                        className={`ssp-step${isActive ? ' is-active' : ''}${
                          isReached ? ' is-reached' : ''
                        }`}
                        tabIndex={0}
                        onMouseEnter={() => setActiveStep(idx)}
                        onFocus={() => setActiveStep(idx)}
                        onClick={() => setActiveStep(idx)}
                      >
                        <div className="ssp-step__top">
                          <span className="tabular-num ssp-step__num">
                            {item.step}
                          </span>
                          <span className="ssp-step__duration">
                            {item.timeline}
                          </span>
                        </div>

                        <div className="ssp-step__rail" aria-hidden="true">
                          <span className="ssp-step__node" />
                        </div>

                        <div className="ssp-step__body">
                          <h3 className="ssp-step__title">{item.title}</h3>
                          <p className="ssp-step__desc">{item.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <footer className="ssp-process__foot">
                <p className="ssp-process__note">{deliveryProcess.note}</p>
              </footer>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
