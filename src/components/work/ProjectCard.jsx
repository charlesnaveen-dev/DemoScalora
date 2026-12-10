import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import BrowserMockup, { BrowserComposition } from './BrowserMockup';
import { DeviceStage } from './DeviceMockup';
import MediaPicture from './MediaPicture';
import './ProjectCard.css';

const TYPE_LABELS = {
  website: 'Website',
  'web-app': 'Web App',
  'mobile-app': 'Mobile App',
  platform: 'Platform',
  automation: 'Automation',
};

function resolveTypeLabel(type) {
  return TYPE_LABELS[type] || 'Digital Product';
}

/**
 * Renders an authentic device or browser screenshot stage tailored to card variant.
 */
function ProjectVisualStage({ project, variant = 'featured', priority = false }) {
  const { type, thumbnail, secondaryThumbnail, heroVisual, aspectRatio } = project;
  const primaryMedia = heroVisual?.primary || thumbnail;
  const secondaryMedia = secondaryThumbnail || heroVisual?.secondary;
  const mobileMedia = heroVisual?.mobile;

  if (!primaryMedia) return null;

  if (type === 'mobile-app') {
    const mobileScreens = [thumbnail || primaryMedia, secondaryMedia].filter(Boolean);
    return (
      <DeviceStage
        mode={variant === 'featured' && mobileScreens.length > 1 ? 'dual-hero' : 'pedestal'}
        screens={mobileScreens}
        priority={priority}
      />
    );
  }

  if (variant === 'grid') {
    const resolvedAspect =
      aspectRatio ||
      (primaryMedia.width && primaryMedia.height
        ? `${primaryMedia.width} / ${primaryMedia.height}`
        : '16 / 10');

    return (
      <div
        className="wc-grid-card__frame"
        style={{ aspectRatio: resolvedAspect }}
      >
        <MediaPicture
          media={primaryMedia}
          lowPriority={!priority}
          sizes="(max-width: 820px) 92vw, 44vw"
          pictureClassName="wc-grid-card__picture"
          className="wc-grid-card__img"
        />
      </div>
    );
  }

  if (mobileMedia) {
    return (
      <BrowserComposition
        mode="hybrid"
        primary={primaryMedia}
        mobile={mobileMedia}
        chrome="light"
        aspectRatio={aspectRatio}
        priority={priority}
      />
    );
  }

  if (secondaryMedia) {
    return (
      <BrowserComposition
        mode="layered"
        primary={primaryMedia}
        secondary={secondaryMedia}
        chrome="light"
        aspectRatio={aspectRatio}
        priority={priority}
      />
    );
  }

  return (
    <BrowserMockup
      media={primaryMedia}
      variant="featured"
      chrome="light"
      aspectRatio={aspectRatio}
      priority={priority}
      showCaption={false}
    />
  );
}

/**
 * Renders services delivered chips shared across Featured and More Projects cards.
 */
function ProjectServices({ services = [], projectTitle, compact = false }) {
  if (!Array.isArray(services) || services.length === 0) return null;

  return (
    <div className={compact ? 'wc-services wc-services--compact' : 'wc-services'}>
      {!compact && <span className="wc-meta-label">Services Delivered</span>}
      <ul
        className={compact ? 'wc-service-list wc-service-list--compact' : 'wc-service-list'}
        aria-label={`Services delivered for ${projectTitle}`}
      >
        {services.map((service) => (
          <li key={service} className="wc-service-chip">
            {service}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Renders the two mandatory independent CTAs for each project:
 * 1) Internal route to the project case study
 * 2) External link to the verified live deployed website
 */
function ProjectActions({ project, compact = false }) {
  const { slug, title, liveUrl } = project;
  const compactClass = compact ? ' wc-btn--compact' : '';

  return (
    <div className={compact ? 'wc-actions wc-actions--compact' : 'wc-actions'}>
      <Link
        to={`/work/${slug}`}
        className={`wc-btn wc-btn--primary${compactClass}`}
        aria-label={`Read case study for ${title}`}
      >
        <span>Read Case Study</span>
        <ArrowRight
          size={compact ? 15 : 16}
          className="wc-btn__arrow"
          aria-hidden="true"
        />
      </Link>

      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`wc-btn wc-btn--secondary${compactClass}`}
          aria-label={`Visit live website for ${title} (opens in a new tab)`}
        >
          <span>Visit Live Website</span>
          <ArrowUpRight
            size={compact ? 15 : 16}
            className="wc-btn__ext"
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}

/**
 * Work catalogue project card supporting two editorial presentations:
 * - "featured": wide horizontal spotlight card with left brief and right visual frame
 * - "grid": two-column card for the "More Projects" grid
 */
export default function ProjectCard({
  project,
  variant = 'grid',
  priority = false,
}) {
  if (!project) return null;

  const {
    title,
    tagline,
    shortDescription,
    type,
    accent = 'orange',
    industry,
    services = [],
  } = project;

  const typeLabel = resolveTypeLabel(type);
  const displayTitle = tagline || title;

  if (variant === 'featured') {
    return (
      <article
        className={`wc-featured wc-card--accent-${accent}`}
        data-reveal="true"
      >
        <div className="wc-featured__body">
          <div className="wc-featured__badges">
            <span className="wc-badge wc-badge--featured">Featured</span>
            <span className="wc-badge wc-badge--neutral">{typeLabel}</span>
            {industry && (
              <span className="wc-badge wc-badge--neutral">{industry}</span>
            )}
          </div>

          <h2 className="wc-featured__title">{displayTitle}</h2>

          {shortDescription && (
            <p className="wc-featured__desc">{shortDescription}</p>
          )}

          <ProjectServices services={services} projectTitle={title} />

          <ProjectActions project={project} />
        </div>

        <div className="wc-featured__visual">
          <div className="wc-featured__frame">
            <ProjectVisualStage
              project={project}
              variant="featured"
              priority={priority}
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`wc-grid-card wc-card--accent-${accent}`}
      data-reveal-item="true"
    >
      <div className="wc-grid-card__media">
        <span className="wc-media-pill">{typeLabel}</span>
        <div className="wc-grid-card__stage">
          <ProjectVisualStage
            project={project}
            variant="grid"
            priority={priority}
          />
        </div>
      </div>

      <div className="wc-grid-card__body">
        {industry && (
          <div className="wc-grid-card__meta">
            <span className="wc-grid-card__industry">{industry}</span>
          </div>
        )}

        <h3 className="wc-grid-card__title">{displayTitle}</h3>

        {shortDescription && (
          <p className="wc-grid-card__desc">{shortDescription}</p>
        )}

        <ProjectServices services={services} projectTitle={title} compact />

        <div className="wc-grid-card__footer">
          <ProjectActions project={project} compact />
        </div>
      </div>
    </article>
  );
}
