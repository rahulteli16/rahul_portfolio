import { Award, GraduationCap, MapPin, School } from 'lucide-react';
import { profile } from '../../data/profile';
import { useReveal } from '../../hooks/useReveal';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';

export function Education() {
  const { education, school } = profile;
  const [ref, visible] = useReveal();

  return (
    <section
      id="education"
      ref={ref}
      className={`border-t border-slate-200/80 py-12 transition-all duration-700 dark:border-slate-800/80 sm:py-20 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <SectionHeading title="Education" />

      <div className="space-y-4 sm:space-y-6">
        <article className="rounded-2xl border border-slate-200 bg-card-light p-5 transition hover:border-sky-500/40 dark:border-slate-800 dark:bg-card-dark dark:hover:border-sky-400/30 sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center md:gap-6">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 sm:h-12 sm:w-12">
                <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>

              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {education.period}
                </p>
                <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {education.institution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Badge variant="emerald" className="px-3.5 py-1.5 text-xs sm:px-4">
                <Award className="h-3.5 w-3.5" />
                CGPA: {education.cgpa}
              </Badge>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                {education.location}
              </span>
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-card-light p-5 transition hover:border-sky-500/40 dark:border-slate-800 dark:bg-card-dark dark:hover:border-sky-400/30 sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center md:gap-6">
            <div className="flex items-start gap-3.5 sm:gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 sm:h-12 sm:w-12">
                <School className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>

              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {school.period}
                </p>
                <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                  {school.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {school.level}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                {school.location}
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
