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
import { getNextProject, getProjectBySlug, projects } from '../../data/projects';
import { conceptProjects } from '../../data/siteData';
import { useGsapReveal } from '../../utils/motion';
import './CaseStudyPage.css';

function adaptConceptProject(concept, idx) {
  return {
    slug: concept.slug,
    number: String(idx + 1).padStart(2, '0'),
    title: concept.title,
    tagline: concept.title,
    classification: 'Concept Architecture / Capability Demonstration',
    shortDescription: concept.summary,
    type: concept.pillar === 'AUTOMATE' ? 'automation' : 'platform',
    accent: concept.accent || 'teal',
    industry: `${concept.pillar} Practice`,
    services: concept.deliverables || [],
    overview: {
      heading: 'Concept scope & architectural intent',
      paragraphs: [concept.summary, concept.architecture].filter(Boolean),
      metadata: [
        { label: 'Classification', value: concept.label || 'Concept Project' },
        { label: 'Practice Pillar', value: concept.pillar },
        {
          label: 'Deliverables',
          value: `${concept.deliverables?.length || 0} Core Architecture Modules`,
        },
      ],
    },
    challenge: {
      eyebrow: '02 / THE PROBLEM',
      heading: 'Operational bottleneck addressed',
      description: concept.challenge,
    },
    approach: {
      eyebrow: '03 / THE SOLUTION',
      heading: 'Proposed system architecture',
      description: concept.solution,
      pillars: concept.deliverables || [],
    },
    techStack: concept.techStack?.length
      ? {
          eyebrow: '04 / TECHNOLOGY STACK',
          heading: 'Recommended tools & layers',
          groups: [
            {
              category: 'Architecture Stack',
              items: concept.techStack,
            },
          ],
        }
      : null,
    outcome: {
      eyebrow: '05 / CONCLUSION',
      heading: 'Built as a blueprint for scalable execution.',
      summary: concept.architecture || concept.solution,
    },
  };
}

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

  const publishedProject = getProjectBySlug(slug);
  const conceptIndex = !publishedProject
    ? conceptProjects.findIndex((item) => item.slug === slug)
    : -1;

  if (conceptIndex >= 0) {
    const adaptedProject = adaptConceptProject(
      conceptProjects[conceptIndex],
      conceptIndex
    );
    const nextConcept =
      conceptProjects[(conceptIndex + 1) % conceptProjects.length];
    const nextAdapted = nextConcept
      ? {
          slug: nextConcept.slug,
          number: String(
            ((conceptIndex + 1) % conceptProjects.length) + 1
          ).padStart(2, '0'),
          title: nextConcept.title,
          industry: `${nextConcept.pillar} Practice`,
          classification: nextConcept.label || 'Concept Project',
          shortDescription: nextConcept.summary,
        }
      : null;

    return (
      <CaseStudyContent
        key={adaptedProject.slug}
        project={adaptedProject}
        nextProject={nextAdapted}
      />
    );
  }

  if (!publishedProject) {
    return <CaseStudyNotFound />;
  }

  const nextProject = getNextProject(publishedProject.slug);

  return (
    <CaseStudyContent
      key={publishedProject.slug}
      project={publishedProject}
      nextProject={nextProject}
    />
  );
}
