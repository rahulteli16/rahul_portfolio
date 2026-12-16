import { Briefcase, Calendar } from 'lucide-react';
import { experiences } from '../../data/experience';
import { useReveal } from '../../hooks/useReveal';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';

export function Experience() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="experience"
      ref={ref}
      className={`border-t border-slate-200/80 py-12 transition-all duration-700 dark:border-slate-800/80 sm:py-20 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <SectionHeading title="Experience" />

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-card-light p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-card-dark dark:hover:border-sky-400/30 sm:p-7"
          >
            <div>
              <div className="flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:flex-wrap">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium text-sky-600 dark:text-sky-400">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.company}</span>
                    <span className="text-slate-400">·</span>
                    <span>{exp.mode}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                    {exp.role}
                  </h3>
                </div>

                <Badge variant="accent">
                  <Calendar className="h-3 w-3" />
                  {exp.period}
                </Badge>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {exp.summary}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
              {exp.tech.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
