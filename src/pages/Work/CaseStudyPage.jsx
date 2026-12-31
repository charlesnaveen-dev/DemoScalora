import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SeoHead from '../../components/SeoHead/SeoHead';
import { getProjectBySlug } from '../../data/projects';
import { conceptProjects } from '../../data/siteData';
import './CaseStudyPage.css';

function CaseStudyPaused({ project }) {
  const { slug, title, liveUrl } = project;

  return (
    <section
      className="case-study-paused"
      aria-labelledby="case-study-paused-title"
    >
      <SeoHead
        route={`/work/${slug}`}
        title={`${title} — Case Study Coming Soon | SCALAROW`}
        description={`We're currently preparing a closer look at the thinking, design and engineering behind ${title}.`}
      />

      <div className="container">
        <div className="case-study-paused__inner">
          <div className="case-study-paused__meta">
            <span className="case-study-paused__dot" aria-hidden="true" />
            <span className="case-study-paused__project">{title}</span>
          </div>

          <h1
            id="case-study-paused-title"
            className="case-study-paused__title"
          >
            We&apos;re putting the details together.
          </h1>

          <p className="case-study-paused__body">
            We&apos;re currently preparing a closer look at the thinking, design
            and engineering behind this project. Check back soon.
          </p>

          {liveUrl && (
            <p className="case-study-paused__secondary">
              In the meantime, explore the live website.
            </p>
          )}

          <div className="case-study-paused__actions">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-study-paused__cta"
                aria-label={`Visit live website for ${title} (opens in a new tab)`}
              >
                <span>Visit Live Website</span>
                <ArrowRight
                  size={16}
                  className="case-study-paused__cta-arrow"
                  aria-hidden="true"
                />
              </a>
            )}

            <Link to="/work" className="case-study-paused__back">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Work</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudyNotFound() {
  return (
    <section
      className="case-study-not-found"
      aria-labelledby="case-study-not-found-title"
    >
      <SeoHead
        route="/404"
        title="Case Study Not Found | SCALAROW"
        description="The requested project case study could not be found."
      />
      <div className="container">
        <div className="case-study-not-found__inner">
          <span className="case-study-paused__meta">
            <span className="case-study-paused__dot" aria-hidden="true" />
            <span className="case-study-paused__project">Work</span>
          </span>
          <h1
            id="case-study-not-found-title"
            className="case-study-paused__title"
          >
            This project page isn&apos;t available.
          </h1>
          <p className="case-study-paused__body">
            The link you opened may have moved or is no longer active. Browse our
            live websites on the Work page.
          </p>
          <div className="case-study-paused__actions">
            <Link to="/work" className="case-study-paused__cta">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Work</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Case study route (`/work/:slug`).
 * Existing detailed case study data remains preserved in `src/data/projects.js`
 * and `src/data/siteData.js` while the public presentation is intentionally paused.
 */
export default function CaseStudyPage() {
  const { slug } = useParams();

  const publishedProject = getProjectBySlug(slug);
  if (publishedProject) {
    return (
      <CaseStudyPaused
        project={{
          slug: publishedProject.slug,
          title: publishedProject.cardTitle || publishedProject.title,
          liveUrl: publishedProject.liveUrl,
        }}
      />
    );
  }

  const conceptProject = conceptProjects.find((item) => item.slug === slug);
  if (conceptProject) {
    return (
      <CaseStudyPaused
        project={{
          slug: conceptProject.slug,
          title: conceptProject.title,
          liveUrl: null,
        }}
      />
    );
  }

  return <CaseStudyNotFound />;
}
