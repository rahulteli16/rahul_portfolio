import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { profile } from '../../data/profile';

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume Viewer"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-card-dark"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-6 sm:py-3.5">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-sky-500" />
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {profile.fullName} — Resume
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-400 sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open PDF
            </a>

            <a
              href={profile.resumePdfUrl}
              download={profile.resumeDownloadName}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Full Resume Paper Sheet (works cleanly on all phones & laptops) */}
        <div className="flex-1 overflow-y-auto bg-slate-100 p-3 dark:bg-slate-950 sm:p-6">
          <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm sm:p-9">
            {/* Resume Title & Contact */}
            <div className="border-b border-slate-300 pb-4 text-center">
              <h2 className="text-2xl font-bold tracking-wide text-slate-900 sm:text-3xl">
                RAHUL TELI
              </h2>
              <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-slate-700 sm:text-sm">
                <span>{profile.phone}</span>
                <span className="text-slate-400">|</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sky-700 underline hover:text-sky-900"
                >
                  {profile.email}
                </a>
                <span className="text-slate-400">|</span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-700 underline hover:text-sky-900"
                >
                  LinkedIn
                </a>
                <span className="text-slate-400">|</span>
                <a
                  href="https://rahulteli-portfolio.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-700 underline hover:text-sky-900"
                >
                  Portfolio
                </a>
              </p>
            </div>

            {/* Education */}
            <div className="mt-5">
              <h3 className="border-b border-slate-900 pb-1 text-sm font-bold uppercase tracking-wide text-slate-900">
                Education
              </h3>
              <div className="mt-2.5 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <p className="text-sm font-bold text-slate-900">Silver Oak University</p>
                  <p className="text-xs text-slate-700 sm:text-sm">
                    Bachelor of Computer Applications (CGPA: 8.05)
                  </p>
                </div>
                <div className="text-xs text-slate-700 sm:text-right sm:text-sm">
                  <p>Ahmedabad, Gujarat, India</p>
                  <p>2023 - 2026</p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-5">
              <h3 className="border-b border-slate-900 pb-1 text-sm font-bold uppercase tracking-wide text-slate-900">
                Skills
              </h3>
              <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-800 sm:text-sm">
                <li>
                  <span className="font-semibold">Languages &amp; Frameworks:</span> Html, CSS,
                  JavaScript, Bootstrap, TailwindCss, ReactJs, Python
                </li>
                <li>
                  <span className="font-semibold">Database:</span> MongoDB, MySql
                </li>
                <li>
                  <span className="font-semibold">Tools &amp; Technologies:</span> Git / Github, UI/UX
                </li>
              </ul>
            </div>

            {/* Experience */}
            <div className="mt-5">
              <h3 className="border-b border-slate-900 pb-1 text-sm font-bold uppercase tracking-wide text-slate-900">
                Experience
              </h3>
              <div className="mt-2.5 space-y-3">
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Learnsy Academy - Remote
                    </p>
                    <p className="text-xs text-slate-700 sm:text-sm">
                      Full Stack Developer Internship
                    </p>
                  </div>
                  <p className="text-xs font-medium text-slate-700 sm:text-sm">
                    Aug 2025 – Oct 2025
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Sahana System Limited - Internship
                    </p>
                    <p className="text-xs text-slate-700 sm:text-sm">
                      Artificial Intelligence and Data Management in ERP
                    </p>
                  </div>
                  <p className="text-xs font-medium text-slate-700 sm:text-sm">
                    June 2024 – August 2024
                  </p>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div className="mt-5">
              <h3 className="border-b border-slate-900 pb-1 text-sm font-bold uppercase tracking-wide text-slate-900">
                Projects
              </h3>
              <div className="mt-2.5 space-y-3.5 text-xs leading-relaxed text-slate-800 sm:text-sm">
                <div>
                  <p className="font-bold text-slate-900">
                    Learnsy Academy | E-Learning Platform
                  </p>
                  <p className="text-slate-700">
                    <span className="font-semibold">Tech Stack:</span> React, JavaScript, Tailwind CSS, Supabase
                  </p>
                  <p className="mt-0.5">
                    • Contributed to frontend development during a 2-month internship, building website features and responsive layouts.
                  </p>
                  <a
                    href="https://learnsyacademy.com/home"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-700 underline hover:text-sky-900"
                  >
                    Live website
                  </a>
                </div>

                <div>
                  <p className="font-bold text-slate-900">Nike Product Store</p>
                  <p className="text-slate-700">
                    <span className="font-semibold">Tech Stack:</span> React, JavaScript, Tailwind CSS
                  </p>
                  <p className="mt-0.5">
                    • Developed a responsive product-store interface with reusable UI components and pages for product browsing and site navigation.
                  </p>
                  <a
                    href="https://nike-product-store.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-700 underline hover:text-sky-900"
                  >
                    Live website
                  </a>
                </div>

                <div>
                  <p className="font-bold text-slate-900">Personal Portfolio Website</p>
                  <p className="text-slate-700">
                    <span className="font-semibold">Tech Stack:</span> React, JavaScript, Tailwind CSS
                  </p>
                  <p className="mt-0.5">
                    • Built a responsive personal portfolio showcasing technical skills, internship experience, projects, and contact information.
                  </p>
                  <a
                    href="https://rahulteli-portfolio.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-700 underline hover:text-sky-900"
                  >
                    Live website
                  </a>
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    MakeMyTrip – Responsive Travel Website
                  </p>
                  <p className="text-slate-700">
                    <span className="font-semibold">Tech Stack:</span> HTML, CSS, JavaScript, Tailwind CSS
                  </p>
                  <p className="mt-0.5">
                    • Created a responsive travel website interface featuring destination search, flight and hotel sections, and mobile-friendly layouts.
                  </p>
                  <a
                    href="https://make-my-trip1.netlify.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-700 underline hover:text-sky-900"
                  >
                    Live website
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
