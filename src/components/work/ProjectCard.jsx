import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import BrowserMockup from './BrowserMockup';
import MediaPicture from './MediaPicture';
import './ProjectCard.css';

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
 * Editorial project card keeping a clean four-part hierarchy:
 * 1. Project preview image
 * 2. Project name
 * 3. Short authentic description
 * 4. Primary "View Website ->" CTA
 */
export default function ProjectCard({
  project,
  variant = 'grid',
  priority = false,
}) {
  if (!project) return null;

  const {
    slug,
    title,
    cardTitle,
    shortDescription,
    cardDescription,
    liveUrl,
    thumbnail,
    heroVisual,
  } = project;

  const displayTitle = cardTitle || title;
  const displayDescription = cardDescription || shortDescription;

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
          <h2 id={`project-title-${slug}`} className="wc-featured__title">
            {displayTitle}
          </h2>

          {displayDescription && (
            <p className="wc-featured__desc">{displayDescription}</p>
          )}

          {liveUrl ? (
            <div className="wc-actions">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wc-btn wc-btn--primary"
                aria-label={`View ${displayTitle} website (opens in a new tab)`}
              >
                <span>View Website</span>
                <ArrowRight size={16} className="wc-btn__arrow" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="wc-actions">
              <Link
                to={`/work/${slug}`}
                className="wc-btn wc-btn--primary"
              >
                <span>View Project</span>
                <ArrowRight size={16} className="wc-btn__arrow" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>

        <div className="wc-featured__visual">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wc-featured__stage-link"
              aria-label={`Open ${displayTitle} live website (opens in a new tab)`}
            >
              <div className="wc-featured__stage">
                <FeaturedLaptopStage
                  primary={primaryMedia}
                  mobile={mobileMedia}
                  priority={priority}
                />
              </div>
            </a>
          ) : (
            <div className="wc-featured__stage">
              <FeaturedLaptopStage
                primary={primaryMedia}
                mobile={mobileMedia}
                priority={priority}
              />
            </div>
          )}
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
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="wc-grid-card__media"
          aria-label={`Open ${displayTitle} live website (opens in a new tab)`}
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
        </a>
      ) : (
        <Link
          to={`/work/${slug}`}
          className="wc-grid-card__media"
          aria-label={`View ${displayTitle}`}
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
      )}

      <div className="wc-grid-card__body">
        <h3 id={`project-title-${slug}`} className="wc-grid-card__title">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wc-grid-card__title-link"
            >
              {displayTitle}
            </a>
          ) : (
            <Link to={`/work/${slug}`} className="wc-grid-card__title-link">
              {displayTitle}
            </Link>
          )}
        </h3>

        {displayDescription && (
          <p className="wc-grid-card__desc">{displayDescription}</p>
        )}

        <div className="wc-grid-card__footer">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wc-btn wc-btn--primary"
              aria-label={`View ${displayTitle} website (opens in a new tab)`}
            >
              <span>View Website</span>
              <ArrowRight size={16} className="wc-btn__arrow" aria-hidden="true" />
            </a>
          ) : (
            <Link
              to={`/work/${slug}`}
              className="wc-btn wc-btn--primary"
            >
              <span>View Project</span>
              <ArrowRight size={16} className="wc-btn__arrow" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
