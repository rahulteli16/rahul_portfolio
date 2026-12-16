import { ArrowRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { Badge } from '../ui/Badge';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden py-12 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/15"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Badge variant="emerald" className="mb-5 sm:mb-6">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {profile.availability}
        </Badge>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
          {profile.greeting}
        </h1>

        <h2 className="mt-3 bg-gradient-to-r from-sky-500 via-indigo-500 to-sky-400 bg-clip-text text-xl font-bold tracking-tight text-transparent sm:mt-4 sm:text-4xl">
          {profile.role}
        </h2>

        <h3 className="mt-3 text-base font-medium text-slate-700 dark:text-slate-200 sm:mt-4 sm:text-2xl">
          {profile.headline}
        </h3>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-5 sm:text-lg">
          {profile.intro}
        </p>

        <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            View Projects
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:bg-card-dark dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
