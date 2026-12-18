import { profile } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 py-7 dark:border-slate-800/80">
      <div className="mx-auto w-full px-4 text-center text-xs text-slate-500 dark:text-slate-400 sm:px-6 lg:px-10 xl:px-14">
        © {year} {profile.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
