import { useState } from 'react';
import { projects } from '../../data/projects';
import { useReveal } from '../../hooks/useReveal';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

const FILTERS = ['All', 'Frontend', 'AI / ML'];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [ref, visible] = useReveal();

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  return (
    <section
      id="projects"
      ref={ref}
      className={`border-t border-slate-200/80 py-12 transition-all duration-700 dark:border-slate-800/80 sm:py-20 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
        <SectionHeading title="Projects" />

        <div className="mb-6 flex w-full items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-card-dark sm:mb-10 sm:w-fit">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`flex-1 rounded-lg px-3.5 py-2 text-center text-xs font-semibold transition sm:flex-initial sm:py-1.5 ${
                activeFilter === filter
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
