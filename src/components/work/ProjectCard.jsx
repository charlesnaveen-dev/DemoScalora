import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import BrowserMockup, { BrowserComposition } from './BrowserMockup';
import { DeviceStage } from './DeviceMockup';
import './ProjectCard.css';

/**
 * Renders the appropriate art-directed preview stage for a project based on its archetype
 * (website, web-app, mobile-app, platform, automation) and available real assets.
 */
function ProjectVisualStage({ project, priority = false }) {
  const { type, thumbnail, secondaryThumbnail, heroVisual, aspectRatio } = project;
  const primaryMedia = thumbnail || heroVisual?.primary;
  const secondaryMedia = secondaryThumbnail || heroVisual?.secondary;
  const mobileMedia = heroVisual?.mobile;

  if (!primaryMedia) return null;

  if (type === 'mobile-app') {
    const mobileScreens = [primaryMedia, secondaryMedia].filter(Boolean);
    return (
      <DeviceStage
        mode={mobileScreens.length > 1 ? 'dual-hero' : 'pedestal'}
        screens={mobileScreens}
        priority={priority}
      />
    );
  }

  if (mobileMedia) {
    return (
      <BrowserComposition
        mode="hybrid"
        primary={primaryMedia}
        mobile={mobileMedia}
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
        aspectRatio={aspectRatio}
        priority={priority}
      />
    );
  }

  return (
    <BrowserMockup
      media={primaryMedia}
      variant="featured"
      aspectRatio={aspectRatio}
      priority={priority}
    />
  );
}

function ProjectSplitCopy({ project, displayNum, headingId, caseStudyPath }) {
  return (
    <div className="work-project-entry__split-copy" data-reveal="true">
      <div className="work-project-entry__meta-row">
        <span className="work-project-entry__num tabular-num">{displayNum}</span>
        <span className="work-project-entry__slash" aria-hidden="true">
          /
        </span>
        <span className="work-project-entry__industry">{project.industry}</span>
      </div>

      <h2 id={headingId} className="work-project-entry__title">
        <Link to={caseStudyPath} className="work-project-entry__title-link">
          {project.title}
        </Link>
      </h2>

      {project.classification && (
        <span className="work-project-entry__classification">
          {project.classification}
        </span>
      )}

      <p className="work-project-entry__desc">{project.shortDescription}</p>

      {project.services?.length > 0 && (
        <div className="work-project-entry__services-group">
          <span className="work-project-entry__meta-label">Services</span>
          <ul
            className="work-project-entry__services"
            aria-label={`Services delivered for ${project.title}`}
          >
            {project.services.map((service) => (
              <li key={service} className="work-project-entry__service">
                {service}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="work-project-entry__actions">
        <Link to={caseStudyPath} className="work-project-entry__case-cta">
          <span>Read Case Study</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="work-project-entry__live-link"
            aria-label={`Visit live website for ${project.title} (opens in a new tab)`}
          >
            <span>Visit Live</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

/**
 * Reusable editorial project entry supporting multiple asymmetric compositions.
 */
export default function ProjectCard({
  project,
  layout = 'featured',
  index = 0,
  priority = false,
}) {
  if (!project) return null;

  const displayNum = project.number || String(index + 1).padStart(2, '0');
  const accentClass = project.accent
    ? `work-project-entry--accent-${project.accent}`
    : '';
  const headingId = `work-project-${project.slug}-title`;
  const caseStudyPath = `/work/${project.slug}`;
  const isCopyFirst = layout === 'asymmetric-right';

  return (
    <article
      className={[
        'work-project-entry',
        `work-project-entry--${layout}`,
        accentClass,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-labelledby={headingId}
    >
      <div className="container">
        {layout === 'featured' || layout === 'editorial-wide' ? (
          <div className="work-project-entry__featured-wrap">
            <header className="work-project-entry__lead-head" data-reveal="true">
              <div className="work-project-entry__identity">
                <div className="work-project-entry__meta-row">
                  <span className="work-project-entry__num tabular-num">
                    {displayNum}
                  </span>
                  <span className="work-project-entry__slash" aria-hidden="true">
                    /
                  </span>
                  <span className="work-project-entry__industry">
                    {project.industry}
                  </span>
                </div>

                <h2 id={headingId} className="work-project-entry__title">
                  <Link to={caseStudyPath} className="work-project-entry__title-link">
                    {project.title}
                  </Link>
                </h2>

                {project.classification && (
                  <span className="work-project-entry__classification">
                    {project.classification}
                  </span>
                )}
              </div>

              <div className="work-project-entry__narrative">
                <p className="work-project-entry__desc">
                  {project.shortDescription}
                </p>

                {project.services?.length > 0 && (
                  <ul
                    className="work-project-entry__services"
                    aria-label={`Services delivered for ${project.title}`}
                  >
                    {project.services.map((service) => (
                      <li key={service} className="work-project-entry__service">
                        {service}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="work-project-entry__actions">
                  <Link to={caseStudyPath} className="work-project-entry__case-cta">
                    <span>Read Case Study</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-project-entry__live-link"
                      aria-label={`Visit live website for ${project.title} (opens in a new tab)`}
                    >
                      <span>Visit Live</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </header>

            <div className="work-project-entry__stage" data-reveal="true">
              <ProjectVisualStage project={project} priority={priority} />
            </div>
          </div>
        ) : (
          <div className="work-project-entry__split">
            {isCopyFirst ? (
              <>
                <ProjectSplitCopy
                  project={project}
                  displayNum={displayNum}
                  headingId={headingId}
                  caseStudyPath={caseStudyPath}
                />
                <div className="work-project-entry__split-visual" data-reveal="true">
                  <ProjectVisualStage project={project} priority={priority} />
                </div>
              </>
            ) : (
              <>
                <div className="work-project-entry__split-visual" data-reveal="true">
                  <ProjectVisualStage project={project} priority={priority} />
                </div>
                <ProjectSplitCopy
                  project={project}
                  displayNum={displayNum}
                  headingId={headingId}
                  caseStudyPath={caseStudyPath}
                />
              </>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
