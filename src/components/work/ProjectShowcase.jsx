import ProjectCard from './ProjectCard';
import './ProjectShowcase.css';

/**
 * Work catalogue container rendering the featured Hutomate spotlight
 * directly followed by the two equal supporting project cards.
 */
export default function ProjectShowcase({ projects = [] }) {
  if (!Array.isArray(projects) || projects.length === 0) {
    return null;
  }

  const [featuredProject, ...supportingProjects] = projects;

  return (
    <section
      className="work-catalogue"
      aria-label="Recent projects"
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

        {supportingProjects.length > 0 && (
          <div
            className={`work-grid${supportingProjects.length === 1 ? ' work-grid--single' : ''}`}
            data-reveal-group="true"
          >
            {supportingProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                variant="grid"
                index={index + 1}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
