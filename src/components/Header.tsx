import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
import { PROFILE } from '../data/profile';
import { useTheme } from '../lib/useTheme';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Work', to: '/work' },
  { label: 'Story', to: '/#story' },
  { label: 'Contact', to: '/#contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isNavActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to.startsWith('/#')) return location.pathname === '/' && location.hash === to.slice(1);
    return location.pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-40 h-[72px] border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="pressable inline-flex items-center gap-3 whitespace-nowrap text-[var(--ink)]"
        >
          <span className="font-mono-tech flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium tracking-tight text-[var(--ink)]">
            {PROFILE.monogram}
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.02em]">{PROFILE.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`pressable whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ${
                  active
                    ? 'bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow-soft)] ring-1 ring-[var(--border)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            {theme === 'light' ? (
              <Moon size={18} weight="regular" aria-hidden="true" />
            ) : (
              <Sun size={18} weight="regular" aria-hidden="true" />
            )}
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="pressable hidden whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] sm:inline-flex"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] md:hidden"
          >
            {menuOpen ? <X size={18} weight="regular" /> : <List size={18} weight="regular" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 shadow-[var(--shadow-elevated)] md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-base font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={`mailto:${PROFILE.email}`}
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-ink)]"
              >
                Get in touch
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
