import { profile } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 py-7 dark:border-slate-800/80">
      <div className="mx-auto w-full max-w-[1480px] px-5 text-center text-xs text-slate-500 dark:text-slate-400 sm:px-8 lg:px-12 xl:px-16">
        © {year} {profile.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
