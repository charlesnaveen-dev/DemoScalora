import ProjectCard from './ProjectCard';
import './ProjectShowcase.css';

/**
 * Work catalogue container rendering one elevated Featured project card
 * followed by a "More Projects" two-column grid of remaining portfolio entries.
 * Renders nothing when no published projects exist.
 */
export default function ProjectShowcase({ projects = [] }) {
  if (!Array.isArray(projects) || projects.length === 0) {
    return null;
  }

  const [featuredProject, ...moreProjects] = projects;

  return (
    <section
      className="work-catalogue"
      aria-label="Case studies and selected projects"
    >
      <div className="container work-catalogue__inner">
        {featuredProject && (
          <ProjectCard
            key={featuredProject.slug}
            project={featuredProject}
            variant="featured"
            priority
          />
        )}

        {moreProjects.length > 0 && (
          <div className="work-more" data-reveal-group="true">
            <header className="work-more__header" data-reveal-item="true">
              <h2 className="work-more__heading">More Projects</h2>
              <span className="work-more__count">
                {moreProjects.length} shown
              </span>
            </header>

            <div className="work-more__grid">
              {moreProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  variant="grid"
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
