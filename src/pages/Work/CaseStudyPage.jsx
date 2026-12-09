import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SeoHead from '../../components/SeoHead/SeoHead';
import CaseStudyHero from '../../components/work/CaseStudyHero';
import {
  CaseStudyApproach,
  CaseStudyChallenge,
  CaseStudyDesignSystem,
  CaseStudyExperienceShowcase,
  CaseStudyFeatures,
  CaseStudyOutcome,
  CaseStudyOverview,
  CaseStudyTechStack,
  WorkClosingCta,
} from '../../components/work/CaseStudySections';
import ProjectNavigation from '../../components/work/ProjectNavigation';
import { useWorkParallax } from '../../components/work/useWorkMotion';
import { getNextProject, getProjectBySlug } from '../../data/projects';
import { conceptProjects } from '../../data/siteData';
import { useGsapReveal } from '../../utils/motion';
import ProjectDetailPage from './ProjectDetailPage';
import './CaseStudyPage.css';

function CaseStudyNotFound() {
  return (
    <div className="case-study-not-found">
      <SeoHead
        title="Case Study Not Found | SCALAROW"
        description="The requested project case study could not be found."
      />
      <div className="container">
        <div className="case-study-not-found__inner">
          <span className="eyebrow eyebrow--amber">404 / CASE STUDY NOT FOUND</span>
          <h1 className="display-h1">This case study doesn&apos;t exist.</h1>
          <p className="lead-text case-study-not-found__desc">
            The project page you requested may have moved or is not currently published.
            Return to Work or explore SCALAROW&apos;s capabilities.
          </p>
          <div className="case-study-not-found__actions">
            <Link to="/work" className="btn btn--dark">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Work</span>
            </Link>
            <Link to="/services" className="btn btn--outline">
              <span>Explore Services</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseStudyContent({ project, nextProject }) {
  const pageRef = useRef(null);

  useGsapReveal(pageRef);
  useWorkParallax(pageRef, project.slug);

  return (
    <div ref={pageRef} className="case-study-page">
      <SeoHead
        route={`/work/${project.slug}`}
        title={`${project.title} — Case Study | SCALAROW`}
        description={project.shortDescription}
      />

      <CaseStudyHero project={project} />
      <CaseStudyOverview project={project} />
      <CaseStudyChallenge challenge={project.challenge} />
      <CaseStudyApproach approach={project.approach} />
      <CaseStudyExperienceShowcase showcase={project.experienceShowcase} />
      <CaseStudyFeatures features={project.features} />
      <CaseStudyDesignSystem designSystem={project.designSystem} />
      <CaseStudyTechStack techStack={project.techStack} />
      <CaseStudyOutcome outcome={project.outcome} />
      <ProjectNavigation nextProject={nextProject} />
      <WorkClosingCta />
    </div>
  );
}

/**
 * Data-driven, reusable Case Study page template mounted at `/work/:slug`.
 * Preserves existing `/work/:conceptSlug` concept architecture routes linked from ServiceDetailPage.
 */
export default function CaseStudyPage() {
  const { slug } = useParams();

  const project = getProjectBySlug(slug);
  const isLegacyConcept =
    !project && conceptProjects.some((item) => item.slug === slug);

  if (isLegacyConcept) {
    return <ProjectDetailPage key={slug} />;
  }

  if (!project) {
    return <CaseStudyNotFound />;
  }

  const nextProject = getNextProject(project.slug);

  return (
    <CaseStudyContent
      key={project.slug}
      project={project}
      nextProject={nextProject}
    />
  );
}
