import { Link } from 'react-router-dom';
import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin } from '@phosphor-icons/react';
import { PROFILE } from '../data/profile';
import { MaskedText } from './MaskedText';

export function Footer() {
  return (
    <footer className="px-3 pb-10 pt-6 sm:px-6 lg:px-10" role="contentinfo">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-2xl border border-white/10 bg-[#12151c] px-6 py-12 text-[#f3f5f8] shadow-[var(--shadow-sheet)] sm:px-10 lg:px-14 lg:py-16">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/55">
              [Portfolio · {new Date().getFullYear()}]
            </p>
            <h2 className="text-3xl font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl">
              <MaskedText text={PROFILE.fullName} />
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} weight="regular" aria-hidden="true" />
                Currently in {PROFILE.currentLocation}
              </span>
              <span className="text-white/30" aria-hidden="true">
                /
              </span>
              <span>Native of {PROFILE.nativeLocation}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="pressable inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:border-white/35 hover:bg-white/10"
            >
              <EnvelopeSimple size={16} weight="regular" aria-hidden="true" />
              <span>Email</span>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:border-white/35 hover:bg-white/10"
            >
              <LinkedinLogo size={16} weight="regular" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:border-white/35 hover:bg-white/10"
            >
              <GithubLogo size={16} weight="regular" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <Link to="/work" className="hover:text-white">
              All Work
            </Link>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-white">
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
