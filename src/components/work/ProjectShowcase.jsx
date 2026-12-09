import ProjectCard from './ProjectCard';
import './ProjectShowcase.css';

const LAYOUT_ROTATION = [
  'featured',
  'asymmetric-left',
  'asymmetric-right',
  'editorial-wide',
];

/**
 * Reusable project showcase container.
 * Renders asymmetric editorial project compositions when projects exist.
 * Intentionally renders nothing when no published projects are present,
 * avoiding empty placeholder cards or coming-soon filler.
 */
export default function ProjectShowcase({ projects = [] }) {
  if (!Array.isArray(projects) || projects.length === 0) {
    return null;
  }

  return (
    <section className="work-showcase-region" aria-label="Studio projects">
      {projects.map((project, index) => {
        const resolvedLayout =
          project.layout || LAYOUT_ROTATION[index % LAYOUT_ROTATION.length];

        return (
          <ProjectCard
            key={project.slug}
            project={project}
            layout={resolvedLayout}
            index={index}
            priority={index === 0}
          />
        );
      })}
    </section>
  );
}
