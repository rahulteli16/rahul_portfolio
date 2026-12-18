import { projects } from '../../data/projects';
import { useReveal } from '../../hooks/useReveal';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

export function Projects() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="projects"
      ref={ref}
      className={`border-t border-slate-200/80 py-12 transition-all duration-700 dark:border-slate-800/80 sm:py-20 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <SectionHeading title="Projects" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
