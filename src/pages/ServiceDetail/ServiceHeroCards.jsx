import './ServiceHeroCards.css';

/**
 * Renders one abstract, visual-only interface graphic for a floating hero card.
 * Strictly zero readable text, labels, numbers, or invented metrics.
 */
function CardGraphic({ slug, slot }) {
  switch (slug) {
    /* ----------------------------------------------------------------------
       1. APPLICATION DEVELOPMENT (with approved refinements)
       ---------------------------------------------------------------------- */
    case 'application-development':
      if (slot === 'tl') {
        // Standalone teal toggle switch only — no grey track beside it
        return (
          <div className="shc-app-toggle">
            <span className="shc-toggle-track">
              <span className="shc-toggle-thumb" />
            </span>
          </div>
        );
      }
      if (slot === 'bl') {
        // Compact analytics chart — ONE teal line only, NO bars
        return (
          <div className="shc-line-chart">
            <svg viewBox="0 0 112 48" fill="none" className="shc-chart-svg">
              <path
                d="M6 38 L28 29 L48 33 L72 16 L90 21 L106 8"
                stroke="#2EC4B6"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="106" cy="8" r="3.5" fill="#2EC4B6" />
              <circle cx="6" cy="38" r="2.5" fill="#2EC4B6" fillOpacity="0.45" />
            </svg>
          </div>
        );
      }
      if (slot === 'tr') {
        // Avatar + grey placeholder lines + three typing dots
        return (
          <div className="shc-chat">
            <div className="shc-chat__row">
              <span className="shc-avatar" />
              <div className="shc-lines">
                <span className="shc-bar shc-bar--w80" />
                <span className="shc-bar shc-bar--w55 shc-bar--muted" />
              </div>
            </div>
            <div className="shc-typing">
              <span className="shc-typing-dot" />
              <span className="shc-typing-dot" />
              <span className="shc-typing-dot" />
            </div>
          </div>
        );
      }
      // Four-icon app grid with small orange notification dot
      return (
        <div className="shc-app-grid">
          <span className="shc-app-tile shc-app-tile--dark">
            <span className="shc-tile-glyph shc-tile-glyph--light" />
          </span>
          <span className="shc-app-tile shc-app-tile--soft">
            <span className="shc-tile-glyph shc-tile-glyph--teal" />
            <span className="shc-notify-dot" />
          </span>
          <span className="shc-app-tile shc-app-tile--soft">
            <span className="shc-tile-glyph shc-tile-glyph--bar" />
          </span>
          <span className="shc-app-tile shc-app-tile--teal">
            <span className="shc-tile-glyph shc-tile-glyph--ring" />
          </span>
        </div>
      );

    /* ----------------------------------------------------------------------
       2. WEB DEVELOPMENT
       ---------------------------------------------------------------------- */
    case 'web-development':
      if (slot === 'tl') {
        // Minimal browser frame
        return (
          <div className="shc-browser">
            <div className="shc-win-dots">
              <span className="shc-win-dot" />
              <span className="shc-win-dot" />
              <span className="shc-win-dot" />
            </div>
            <div className="shc-browser__body">
              <span className="shc-block shc-block--hero" />
              <div className="shc-browser__cols">
                <span className="shc-block" />
                <span className="shc-block shc-block--teal" />
              </div>
            </div>
          </div>
        );
      }
      if (slot === 'bl') {
        // Colour swatches
        return (
          <div className="shc-swatches">
            <span className="shc-swatch shc-swatch--charcoal" />
            <span className="shc-swatch shc-swatch--teal" />
            <span className="shc-swatch shc-swatch--orange" />
            <span className="shc-swatch shc-swatch--neutral" />
          </div>
        );
      }
      if (slot === 'tr') {
        // Cursor pointer near a minimal button pill
        return (
          <div className="shc-cursor-scene">
            <span className="shc-pill-mock" />
            <svg viewBox="0 0 28 32" fill="none" className="shc-cursor-svg">
              <path
                d="M5 4L22 16.5L13.5 18L10.5 26.5L5 4Z"
                fill="#0E1116"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        );
      }
      // Website layout blocks
      return (
        <div className="shc-layout-blocks">
          <div className="shc-layout-row">
            <span className="shc-block shc-block--wide" />
            <span className="shc-block shc-block--sq" />
          </div>
          <div className="shc-layout-row">
            <span className="shc-block shc-block--half" />
            <span className="shc-block shc-block--half shc-block--soft" />
          </div>
        </div>
      );

    /* ----------------------------------------------------------------------
       3. SOFTWARE DEVELOPMENT
       ---------------------------------------------------------------------- */
    case 'software-development':
      if (slot === 'tl') {
        // Minimal code editor representation
        return (
          <div className="shc-code">
            <div className="shc-win-dots">
              <span className="shc-win-dot" />
              <span className="shc-win-dot" />
              <span className="shc-win-dot" />
            </div>
            <div className="shc-code__lines">
              <div className="shc-code__row">
                <span className="shc-tok shc-tok--teal shc-tok--s" />
                <span className="shc-tok shc-tok--l" />
              </div>
              <div className="shc-code__row shc-code__row--indent">
                <span className="shc-tok shc-tok--m" />
                <span className="shc-tok shc-tok--orange shc-tok--xs" />
              </div>
              <div className="shc-code__row shc-code__row--indent">
                <span className="shc-tok shc-tok--l" />
              </div>
            </div>
          </div>
        );
      }
      if (slot === 'bl') {
        // Data table with grey placeholder rows
        return (
          <div className="shc-table">
            <div className="shc-table__head">
              <span className="shc-bar shc-bar--w40 shc-bar--dark" />
              <span className="shc-bar shc-bar--w25 shc-bar--dark" />
            </div>
            {[0, 1, 2].map((row) => (
              <div key={row} className="shc-table__row">
                <span className="shc-bar shc-bar--w55" />
                <span
                  className={`shc-status-pip${
                    row === 0 ? ' is-teal' : row === 2 ? ' is-orange' : ''
                  }`}
                />
              </div>
            ))}
          </div>
        );
      }
      if (slot === 'tr') {
        // Dashboard interface blocks
        return (
          <div className="shc-dash">
            <span className="shc-dash__side" />
            <div className="shc-dash__main">
              <div className="shc-dash__top">
                <span className="shc-block shc-block--teal" />
                <span className="shc-block" />
              </div>
              <span className="shc-block shc-block--wide-tall" />
            </div>
          </div>
        );
      }
      // Small system status indicator
      return (
        <div className="shc-status">
          <div className="shc-status__row">
            <span className="shc-status-pip is-teal" />
            <span className="shc-bar shc-bar--w70" />
          </div>
          <div className="shc-status__row">
            <span className="shc-status-pip is-teal" />
            <span className="shc-bar shc-bar--w55 shc-bar--muted" />
          </div>
        </div>
      );

    /* ----------------------------------------------------------------------
       4. BUSINESS AUTOMATION
       ---------------------------------------------------------------------- */
    case 'business-automation':
      if (slot === 'tl') {
        // Connected workflow nodes
        return (
          <div className="shc-nodes">
            <span className="shc-node shc-node--teal" />
            <span className="shc-node-link" />
            <span className="shc-node shc-node--dark" />
          </div>
        );
      }
      if (slot === 'bl') {
        // Simple trigger indicator
        return (
          <div className="shc-trigger">
            <span className="shc-trigger__dot" />
            <div className="shc-lines">
              <span className="shc-bar shc-bar--w80" />
              <span className="shc-bar shc-bar--w45 shc-bar--muted" />
            </div>
          </div>
        );
      }
      if (slot === 'tr') {
        // Process blocks
        return (
          <div className="shc-process">
            <span className="shc-proc-step shc-proc-step--done" />
            <span className="shc-proc-step shc-proc-step--active" />
            <span className="shc-proc-step" />
          </div>
        );
      }
      // Directional connection lines
      return (
        <div className="shc-flow-svg-wrap">
          <svg viewBox="0 0 112 52" fill="none" className="shc-flow-svg">
            <path
              d="M12 26 H44 C56 26 56 12 68 12 H96"
              stroke="rgba(14,17,22,0.24)"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M44 26 C56 26 56 40 68 40 H96"
              stroke="#2EC4B6"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="12" cy="26" r="4" fill="#0E1116" />
            <circle cx="96" cy="12" r="3.5" fill="rgba(14,17,22,0.28)" />
            <circle cx="96" cy="40" r="3.5" fill="#FF9F1C" />
          </svg>
        </div>
      );

    /* ----------------------------------------------------------------------
       5. AI SOLUTIONS
       ---------------------------------------------------------------------- */
    case 'ai-solutions':
      if (slot === 'tl') {
        // Abstract prompt field
        return (
          <div className="shc-prompt">
            <span className="shc-prompt__cursor" />
            <span className="shc-bar shc-bar--w65 shc-bar--muted" />
            <span className="shc-prompt__send" />
          </div>
        );
      }
      if (slot === 'bl') {
        // Processing indicator
        return (
          <div className="shc-processing">
            <span className="shc-proc-dot is-teal" />
            <span className="shc-proc-dot is-mid" />
            <span className="shc-proc-dot" />
          </div>
        );
      }
      if (slot === 'tr') {
        // Minimal response interface
        return (
          <div className="shc-response">
            <span className="shc-response__mark" />
            <div className="shc-lines">
              <span className="shc-bar shc-bar--w90" />
              <span className="shc-bar shc-bar--w70 shc-bar--muted" />
              <span className="shc-bar shc-bar--w45 shc-bar--muted" />
            </div>
          </div>
        );
      }
      // Small insight / result card
      return (
        <div className="shc-insight">
          <div className="shc-insight__top">
            <span className="shc-status-pip is-orange" />
            <span className="shc-bar shc-bar--w45 shc-bar--dark" />
          </div>
          <span className="shc-bar shc-bar--w85 shc-bar--muted" />
          <span className="shc-bar shc-bar--w60 shc-bar--muted" />
        </div>
      );

    /* ----------------------------------------------------------------------
       6. DIGITAL GROWTH
       ---------------------------------------------------------------------- */
    case 'digital-growth':
    default:
      if (slot === 'tl') {
        // Simplified analytics chart
        return (
          <div className="shc-line-chart">
            <svg viewBox="0 0 112 48" fill="none" className="shc-chart-svg">
              <path
                d="M6 39 L30 31 L52 34 L76 19 L92 22 L106 9"
                stroke="#2EC4B6"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="106" cy="9" r="3.5" fill="#2EC4B6" />
            </svg>
          </div>
        );
      }
      if (slot === 'bl') {
        // Conversion funnel representation
        return (
          <div className="shc-funnel">
            <span className="shc-funnel__bar shc-funnel__bar--1" />
            <span className="shc-funnel__bar shc-funnel__bar--2" />
            <span className="shc-funnel__bar shc-funnel__bar--3" />
          </div>
        );
      }
      if (slot === 'tr') {
        // Performance indicator (minimal semicircle gauge)
        return (
          <div className="shc-gauge">
            <svg viewBox="0 0 92 50" fill="none" className="shc-gauge-svg">
              <path
                d="M10 44 A36 36 0 0 1 82 44"
                stroke="rgba(14,17,22,0.12)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M10 44 A36 36 0 0 1 68 17"
                stroke="#2EC4B6"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="68" cy="17" r="3.5" fill="#FF9F1C" />
            </svg>
          </div>
        );
      }
      // Minimal growth dashboard elements
      return (
        <div className="shc-growth-blocks">
          <span className="shc-block shc-block--half shc-block--teal" />
          <span className="shc-block shc-block--half" />
        </div>
      );
  }
}

const SLOTS = ['tl', 'bl', 'tr', 'br'];

/**
 * Four floating abstract UI cards positioned around the centred ServiceHero content.
 * Same positions, surfaces, and subtle motion across all six services.
 */
export default function ServiceHeroCards({ serviceSlug, variant = 'desktop' }) {
  const isAppDev = serviceSlug === 'application-development';
  const renderedSlots = variant === 'mobile' ? ['tl', 'bl'] : SLOTS;

  return (
    <div
      className={`shc-stage shc-stage--${variant}`}
      aria-hidden="true"
    >
      {renderedSlots.map((slot) => {
        const sizeModifier = isAppDev
          ? slot === 'tl'
            ? ' shc-card--compact'
            : slot === 'bl'
              ? ' shc-card--chart-sm'
              : slot === 'br'
                ? ' shc-card--grid-lg'
                : ''
          : '';

        return (
          <div
            key={slot}
            className={`shc-card shc-card--${slot}${sizeModifier}`}
          >
            <CardGraphic slug={serviceSlug} slot={slot} />
          </div>
        );
      })}
    </div>
  );
}
