import { ArrowUpRight, Code2, Clock } from 'lucide-react';
import { Badge } from './Badge';

export function ProjectCard({ project }) {
  const hasBothLinks = Boolean(project.liveUrl && project.repoUrl);
  const hasAnyLink = Boolean(project.liveUrl || project.repoUrl);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-card-light transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800/90 dark:bg-card-dark dark:hover:border-sky-400/40 dark:hover:shadow-sky-950/20">
      <div className="relative overflow-hidden border-b border-slate-200 bg-slate-950 dark:border-slate-800">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-sm">
          {project.filter}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.description}
          </p>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800/80">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>

          <div
            className={`mt-5 grid gap-2.5 ${
              hasBothLinks ? 'grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
              >
                <Code2 className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}

            {!hasAnyLink && (
              <div className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5 text-sky-500" />
                Live &amp; GitHub Links Coming Soon
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
