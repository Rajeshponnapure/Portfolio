import { Link } from 'react-router-dom';
import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin } from '@phosphor-icons/react';
import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]" role="contentinfo">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <p className="text-base font-semibold tracking-[-0.02em] text-[var(--ink)]">
              {PROFILE.fullName}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[var(--ink-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} weight="regular" aria-hidden="true" />
                Currently in {PROFILE.currentLocation}
              </span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                /
              </span>
              <span>Native of {PROFILE.nativeLocation}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="pressable inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              <EnvelopeSimple size={16} weight="regular" aria-hidden="true" />
              <span>Email</span>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              <LinkedinLogo size={16} weight="regular" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              <GithubLogo size={16} weight="regular" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/" className="hover:text-[var(--ink)]">
              Home
            </Link>
            <Link to="/work" className="hover:text-[var(--ink)]">
              All Work
            </Link>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--ink)]">
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
