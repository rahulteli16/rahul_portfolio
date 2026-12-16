export function SectionHeading({ title }) {
  return (
    <div className="mb-6 sm:mb-10">
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
