import './ServiceOfferings.css';

/**
 * Shared Section 01 ("What We Offer") for all six individual SCALAROW service pages.
 * Clean two-column editorial layout on warm off-white canvas without cards, icons,
 * badges, divider lines, or unnecessary entrance animations.
 */
export default function ServiceOfferings({ serviceSlug, offerings }) {
  const headingId = `sd-offer-heading-${serviceSlug}`;
  const introduction = offerings?.introduction || '';
  const items = offerings?.items || [];

  return (
    <section
      id="what-we-offer"
      className="sd-offer"
      aria-labelledby={headingId}
    >
      <div className="container">
        <header className="sd-offer__header">
          <div className="sd-offer__head-lead">
            <span className="eyebrow">01 / What we offer</span>
            <h2 id={headingId} className="sd-offer__heading">
              What we offer
            </h2>
          </div>
          {introduction && <p className="sd-offer__intro">{introduction}</p>}
        </header>

        {items.length > 0 && (
          <div className="sd-offer__grid">
            {items.map((item) => (
              <article key={item.id} className="sd-offer__item">
                <h3 className="sd-offer__item-title">{item.title}</h3>
                <p className="sd-offer__item-desc">{item.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
