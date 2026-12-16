import { useState } from 'react';
import { Code2, Database, Wrench } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import { useReveal } from '../../hooks/useReveal';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORY_ICONS = {
  frontend: Code2,
  database: Database,
  tools: Wrench,
};

export function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const [ref, visible] = useReveal();

  const visibleCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      ref={ref}
      className={`border-t border-slate-200/80 py-12 transition-all duration-700 dark:border-slate-800/80 sm:py-20 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
        <SectionHeading title="Skills & Technologies" />

        <div className="mb-6 flex w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-card-dark sm:mb-10 sm:w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === 'all'
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === cat.id
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`grid gap-4 sm:gap-6 ${
          visibleCategories.length === 1 ? 'grid-cols-1' : 'md:grid-cols-3'
        }`}
      >
        {visibleCategories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Code2;

          return (
            <div
              key={category.id}
              className="rounded-2xl border border-slate-200 bg-card-light p-5 transition hover:border-sky-500/40 dark:border-slate-800 dark:bg-card-dark dark:hover:border-sky-400/30 sm:p-6"
            >
              <div className="mb-4 flex items-center gap-3 sm:mb-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {category.items.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-300 sm:px-3.5 sm:py-2 sm:text-sm"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
