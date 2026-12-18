import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { useReveal } from '../../hooks/useReveal';
import { SectionHeading } from '../ui/SectionHeading';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [ref, visible] = useReveal();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(profile.gmailComposeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          _subject: `Portfolio Inquiry from ${formState.name}`,
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const socialIcons = [
    { label: 'GitHub', href: profile.github, icon: Github, external: true },
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin, external: true },
    { label: 'Email via Gmail', href: profile.gmailComposeUrl, icon: Mail, external: true },
    { label: 'Call', href: profile.phoneHref, icon: Phone, external: false },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className={`border-t border-slate-200/80 py-12 transition-all duration-700 dark:border-slate-800/80 sm:py-20 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <SectionHeading title="Get in touch" />

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-slate-200 bg-card-light p-6 dark:border-slate-800 dark:bg-card-dark sm:p-8 lg:col-span-5 lg:p-9">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              Let&apos;s work together
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Open to Junior Frontend Developer roles, internships, and collaborative web projects. Reach out directly via email, phone, or social links.
            </p>

            <div className="mt-6 space-y-3.5 sm:mt-8 sm:space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-surface-light px-4 py-3.5 dark:border-slate-800 dark:bg-surface-dark">
                <a
                  href={profile.gmailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-800 transition hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400 sm:text-base"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-500" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href={profile.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-surface-light px-4 py-3.5 text-sm font-medium text-slate-800 transition hover:border-sky-500/40 hover:text-sky-600 dark:border-slate-800 dark:bg-surface-dark dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-400 sm:text-base"
              >
                <Phone className="h-4 w-4 shrink-0 text-sky-500" />
                <span>{profile.phone}</span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-surface-light px-4 py-3.5 text-sm text-slate-600 dark:border-slate-800 dark:bg-surface-dark dark:text-slate-400 sm:text-base">
                <MapPin className="h-4 w-4 shrink-0 text-sky-500" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5 dark:border-slate-800/80">
            <div className="flex items-center justify-between gap-3 sm:justify-start">
              {socialIcons.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-card-light p-6 dark:border-slate-800 dark:bg-card-dark sm:p-8 lg:col-span-7 lg:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-xs font-medium text-slate-700 dark:text-slate-300 sm:text-sm"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-200 bg-surface-light px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-800 dark:bg-surface-dark dark:text-slate-100 sm:text-base"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-xs font-medium text-slate-700 dark:text-slate-300 sm:text-sm"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-200 bg-surface-light px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-800 dark:bg-surface-dark dark:text-slate-100 sm:text-base"
              />
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="contact-message"
              className="mb-2 block text-xs font-medium text-slate-700 dark:text-slate-300 sm:text-sm"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={6}
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Write your message..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-surface-light px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-800 dark:bg-surface-dark dark:text-slate-100 sm:text-base"
            />
          </div>

          <div className="mt-5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Send className="h-4 w-4" />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Message sent successfully! Thank you for reaching out.
              </p>
            )}

            {status === 'error' && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                Unable to send right now. Please try again or email directly.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
