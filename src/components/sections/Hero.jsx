import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import rahulAvatar from '../../assets/projects/rahul-avatar.jpg';
import { profile } from '../../data/profile';

export function Hero() {
  const [pointer, setPointer] = useState({ x: 50, y: 35, active: false });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((prev) => ({ ...prev, active: false }))}
      className="relative overflow-hidden border-b border-slate-200/80 pb-0 pt-10 dark:border-slate-800/80 sm:pt-14 lg:pt-14"
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(14, 165, 233, 0.08), transparent 65%)`,
        }}
      />

      <div className="relative grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="pb-6 sm:pb-10 lg:col-span-7 lg:pb-16">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
            {profile.greeting}
          </h1>

          <h2 className="group/role mt-2.5 inline-block text-2xl font-bold tracking-[-0.02em] text-slate-700 dark:text-slate-200 sm:mt-3 sm:text-4xl lg:text-[2.5rem]">
            <span>{profile.role}</span>
            <span className="mt-1.5 block h-1 w-16 rounded-full bg-sky-500 transition-all duration-300 group-hover/role:w-full" />
          </h2>

          <h3 className="mt-6 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
            {profile.headline}
          </h3>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-600 active:scale-[0.98] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-sky-500/40 hover:text-sky-600 active:scale-[0.98] dark:border-slate-800 dark:bg-card-dark dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex justify-center self-end lg:col-span-5 lg:justify-end">
          <img
            src={rahulAvatar}
            alt={`${profile.fullName} avatar`}
            className="block h-auto w-full max-w-[290px] select-none object-cover object-top sm:max-w-[340px] lg:max-w-[385px]"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 14%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 14%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
          />
        </div>
      </div>
    </section>
  );
}
