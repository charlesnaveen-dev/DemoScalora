import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import BrowserMockup from './BrowserMockup';
import MediaPicture from './MediaPicture';
import './ProjectCard.css';

/**
 * Shared neutral project tag pill list used across all three Work page projects.
 */
function ProjectTagList({ tags = [], ariaLabel }) {
  if (!Array.isArray(tags) || tags.length === 0) return null;

  return (
    <ul className="wc-tag-list" aria-label={ariaLabel}>
      {tags.map((tag) => (
        <li key={tag} className="wc-tag">
          {tag}
        </li>
      ))}
    </ul>
  );
}

/**
 * Dominant laptop mockup paired with a restrained corner-overlapping mobile phone
 * for the featured Hutomate showcase.
 */
function FeaturedLaptopStage({ primary, mobile, priority = false }) {
  if (!primary) return null;

  return (
    <div className="wc-laptop-stage">
      <div className="wc-laptop">
        <div className="wc-laptop__lid">
          <span className="wc-laptop__camera" aria-hidden="true" />
          <div className="wc-laptop__screen">
            <MediaPicture
              media={primary}
              eager={priority}
              priority={priority}
              sizes="(max-width: 1023px) 92vw, 48vw"
              pictureClassName="wc-laptop__picture"
              className="wc-laptop__img"
            />
          </div>
        </div>
        <div className="wc-laptop__base" aria-hidden="true" />
      </div>

      {mobile && (
        <div className="wc-phone">
          <div className="wc-phone__chassis">
            <span className="wc-phone__island" aria-hidden="true" />
            <div className="wc-phone__screen">
              <MediaPicture
                media={mobile}
                eager={priority}
                sizes="(max-width: 560px) 72px, (max-width: 1023px) 96px, 108px"
                pictureClassName="wc-phone__picture"
                className="wc-phone__img"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Editorial project card supporting two cohesive presentations:
 * - "featured": split container (40% brief / 60% dominant laptop + corner phone)
 * - "grid": equal two-column card with standardised light-grey browser frame
 */
export default function ProjectCard({
  project,
  variant = 'grid',
  priority = false,
}) {
  if (!project) return null;

  const {
    slug,
    number,
    title,
    tagline,
    cardTitle,
    cardDescriptor,
    shortDescription,
    cardDescription,
    cardTags,
    cardServices,
    projectType,
    services = [],
    liveUrl,
    thumbnail,
    heroVisual,
  } = project;

  const displayTitle = cardTitle || tagline || title;
  const displayDescription = cardDescription || shortDescription;
  const displayTags =
    Array.isArray(cardTags) && cardTags.length > 0
      ? cardTags
      : Array.isArray(cardServices) && cardServices.length > 0
        ? cardServices
        : services;

  if (variant === 'featured') {
    const primaryMedia = heroVisual?.primary || thumbnail;
    const mobileMedia = heroVisual?.mobile;

    return (
      <article
        className="wc-featured"
        data-reveal="true"
        aria-labelledby={`project-title-${slug}`}
      >
        <div className="wc-featured__body">
          <div className="wc-featured__top">
            {number && (
              <span className="tabular-num wc-project-num">{number}</span>
            )}

            <ProjectTagList
              tags={displayTags.slice(0, 3)}
              ariaLabel={`Categories for ${title}`}
            />
          </div>

          <h2 id={`project-title-${slug}`} className="wc-featured__title">
            {tagline || displayTitle}
          </h2>

          {displayDescription && (
            <p className="wc-featured__desc">{displayDescription}</p>
          )}

          <div className="wc-actions">
            <Link
              to={`/work/${slug}`}
              className="wc-btn wc-btn--primary"
              aria-label={`read case study for ${title}`}
            >
              <span>read case study</span>
              <ArrowRight size={16} className="wc-btn__arrow" aria-hidden="true" />
            </Link>

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wc-btn wc-btn--secondary"
                aria-label={`visit live website for ${title} (opens in a new tab)`}
              >
                <span>visit live website</span>
                <ArrowUpRight size={16} className="wc-btn__ext" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="wc-featured__visual">
          <div className="wc-featured__stage">
            <FeaturedLaptopStage
              primary={primaryMedia}
              mobile={mobileMedia}
              priority={priority}
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="wc-grid-card"
      data-reveal-item="true"
      aria-labelledby={`project-title-${slug}`}
    >
      <Link
        to={`/work/${slug}`}
        className="wc-grid-card__media"
        aria-label={`view case study for ${displayTitle}`}
      >
        <div className="wc-grid-card__browser">
          <BrowserMockup
            media={thumbnail || heroVisual?.primary}
            variant="card"
            chrome="light"
            aspectRatio="16 / 10"
            showCaption={false}
            showTag={false}
            lowPriority={!priority}
            sizes="(max-width: 820px) 88vw, 42vw"
          />
        </div>
      </Link>

      <div className="wc-grid-card__body">
        <div className="wc-grid-card__meta">
          {number && (
            <span className="tabular-num wc-project-num">{number}</span>
          )}

          {projectType && (
            <span className="wc-tag wc-tag--concept">
              {projectType.toLowerCase()}
            </span>
          )}
        </div>

        <div className="wc-grid-card__heading-group">
          <h3 id={`project-title-${slug}`} className="wc-grid-card__title">
            <Link to={`/work/${slug}`} className="wc-grid-card__title-link">
              {displayTitle}
            </Link>
          </h3>

          {cardDescriptor && (
            <p className="wc-grid-card__descriptor">{cardDescriptor}</p>
          )}
        </div>

        {displayDescription && (
          <p className="wc-grid-card__desc">{displayDescription}</p>
        )}

        <ProjectTagList
          tags={displayTags.slice(0, 3)}
          ariaLabel={`Services for ${displayTitle}`}
        />

        <div className="wc-grid-card__footer">
          <Link
            to={`/work/${slug}`}
            className="wc-text-link"
            aria-label={`view case study for ${displayTitle}`}
          >
            <span>view case study</span>
            <ArrowRight size={15} className="wc-text-link__arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
