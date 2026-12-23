import { SERVICE_DETAIL_CONTENT } from '../pages/ServiceDetail/serviceDetailContent';

const offerings = SERVICE_DETAIL_CONTENT['web-development'].whatWeOffer;

/**
 * Standalone preview of the refined "01 / What We Offer" section
 * for the Web Development service page.
 *
 * Uses existing Scalarow design tokens and data without modifying
 * any production components or shared styles.
 */
export default function WhatWeOfferPreview() {
  const headingId = 'wwo-preview-heading';

  return (
    <main className="wwo-preview-shell">
      <section className="wwo-offer" aria-labelledby={headingId}>
        <div className="container">
          <header className="wwo-offer__header">
            <div className="wwo-offer__lead">
              <span className="eyebrow">01 / what we offer</span>
              <h2 id={headingId} className="wwo-offer__heading">
                What We Offer
              </h2>
            </div>

            <p className="wwo-offer__intro">{offerings.introduction}</p>
          </header>

          <ol className="wwo-offer__grid">
            {offerings.items.map((item, index) => (
              <li key={item.id} className="wwo-offer__item">
                <span className="tabular-num wwo-offer__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="wwo-offer__copy">
                  <h3 className="wwo-offer__item-title">{item.title}</h3>
                  <p className="wwo-offer__item-desc">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
