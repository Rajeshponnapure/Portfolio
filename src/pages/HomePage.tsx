import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
} from '@phosphor-icons/react';
import { PROFILE } from '../data/profile';
import { FEATURED_PROJECTS, PROJECTS } from '../data/projects';
import { ClipWipe } from '../components/ClipWipe';
import { MaskedText } from '../components/MaskedText';
import { PageSheet } from '../components/PageSheet';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import { SpotlightCard } from '../components/SpotlightCard';
import { StickyCardStack } from '../components/StickyCardStack';
import { StickyExpandShowcase } from '../components/StickyExpandShowcase';

const [leadProject, ...stackProjects] = FEATURED_PROJECTS;

export default function HomePage() {
  const [copied, setCopied] = useState(false);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroWrapRef,
    offset: ['start start', 'end start'],
  });

  // Hero gently recedes & scales back as Page Sheet 2 (Selected Work) rises over it
  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(heroProgress, [0, 0.9, 1], [1, 0.85, 0.55]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <SEO
        title={`${PROFILE.fullName} | ${PROFILE.title}`}
        description={PROFILE.subheadline}
        path="/"
      />

      {/* PAGE SHEET 1: Sticky Hero Sheet Floating Over Nature Backdrop */}
      <div ref={heroWrapRef} className="relative z-10 px-3 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-10">
        <motion.section
          style={{ scale: heroScale, opacity: heroOpacity, transformOrigin: 'top center' }}
          className="relative mx-auto max-w-[1320px] rounded-2xl border border-[var(--border)] bg-[var(--sheet-bg)] px-6 py-12 shadow-[var(--shadow-sheet)] backdrop-blur-md will-change-transform sm:px-10 lg:sticky lg:top-[84px] lg:px-14 lg:py-16"
        >
          {/* Architectural + corner crosshairs */}
          <span
            aria-hidden="true"
            className="font-mono-tech pointer-events-none absolute left-3 top-3 select-none text-[11px] leading-none text-[var(--crosshair)]"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="font-mono-tech pointer-events-none absolute right-3 top-3 select-none text-[11px] leading-none text-[var(--crosshair)]"
          >
            +
          </span>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono-tech flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]"
              >
                <span>{PROFILE.title}</span>
                <span className="hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
                  /
                </span>
                <span className="text-[var(--ink-secondary)]">{PROFILE.currentLocation}</span>
              </motion.p>

              <h1 className="mt-5 text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--ink)] sm:text-5xl lg:text-[3.2rem]">
                <MaskedText text={PROFILE.headline} />
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
              >
                {PROFILE.subheadline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#selected-work"
                  className="pressable group/btn inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] shadow-[var(--shadow-soft)] hover:bg-[var(--accent-hover)]"
                >
                  <span>View selected work</span>
                  <ArrowRight
                    size={16}
                    weight="regular"
                    className="transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  to="/work"
                  className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface-solid)] px-6 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink-muted)]"
                >
                  <span>All work ({PROJECTS.length})</span>
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <ClipWipe
                direction="top"
                delay={0.12}
                className="mx-auto max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-elevated)] lg:ml-auto lg:max-w-none"
              >
                <img
                  src={PROFILE.portraits.hero}
                  alt={`${PROFILE.fullName} portrait`}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </ClipWipe>
            </div>
          </div>
        </motion.section>
      </div>

      {/* PAGE SHEET 2: Selected Work — rises over the Hero sheet */}
      <PageSheet id="selected-work" surface="paper" zIndexClass="z-20" className="px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[2.75rem]">
            <MaskedText text="Selected work" />
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)]">
            Five flagship systems spanning multilingual voice AI, video production agents, corporate
            web architecture, and client commerce.
          </p>
        </Reveal>

        {/* Vinuya Signature Sticky Center-Expand Lead Showcase */}
        {leadProject && (
          <div className="mt-10">
            <StickyExpandShowcase project={leadProject} />
          </div>
        )}

        {/* True Card-to-Card Sticky Stacking Deck for Flagships 02 through 05 */}
        <div className="mt-16 border-t border-[var(--border)] pt-14">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                [Selected Deck · 02 to 05]
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-3xl">
                More flagship builds
              </h3>
            </div>
            <Link
              to="/work"
              className="font-mono-tech group/all inline-flex items-center gap-2.5 whitespace-nowrap text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink)] hover:text-[var(--accent)]"
            >
              <span>See all {PROJECTS.length} projects</span>
              <span className="h-px w-8 bg-current transition-all duration-300 group-hover/all:w-12" />
              <ArrowRight size={14} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          <StickyCardStack projects={stackProjects} />
        </div>
      </PageSheet>

      {/* PAGE SHEET 3: Company & Client Delivery — glides up over Selected Work */}
      <div className="pt-8">
        <PageSheet surface="tinted" zIndexClass="z-30" className="px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              <MaskedText text="Company and client delivery" />
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              Work shipped for organizations, retail operators, and production admin teams rather
              than isolated demos.
            </p>
          </Reveal>

          {/* Architectural hairline grid with + registration marks */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface-solid)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {PROFILE.engagements.map((item, index) => (
              <Reveal key={item.organization} delay={index * 0.08}>
                <SpotlightCard className="relative h-full p-7">
                  <span
                    aria-hidden="true"
                    className="font-mono-tech pointer-events-none absolute right-3 top-3 text-[11px] text-[var(--crosshair)]"
                  >
                    +
                  </span>
                  <div className="flex h-full flex-col">
                    <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
                      {item.period}
                    </div>
                    <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent)]">{item.role}</p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--ink)]">
                      {item.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2">
                          <span className="font-mono-tech text-[var(--accent)]" aria-hidden="true">
                            /
                          </span>
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </PageSheet>
      </div>

      {/* PAGE SHEET 4: Story & Craft with Opposite-Edge Twin-Portrait Clip Wipe */}
      <div className="pt-8">
        <PageSheet id="story" surface="paper" zIndexClass="z-30" className="px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Vinuya-style Opposite-Edge Inward Clip-Path Twin Portraits */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <ClipWipe
                direction="left"
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-soft)]"
              >
                <img
                  src={PROFILE.portraits.editorialWarm}
                  alt={`${PROFILE.fullName} editorial portrait`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </ClipWipe>
              <ClipWipe
                direction="right"
                delay={0.12}
                className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-soft)]"
              >
                <img
                  src={PROFILE.portraits.editorialSketch}
                  alt={`${PROFILE.fullName} illustrated portrait`}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </ClipWipe>
            </div>

            <Reveal delay={0.08} className="lg:col-span-7">
              <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                <MaskedText text={PROFILE.story.heading} />
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                {PROFILE.story.paragraphs.map((para) => (
                  <p key={para} className="max-w-[62ch]">
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-7 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                  <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Currently based in</p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)]">
                    <MapPin
                      size={15}
                      weight="regular"
                      className="text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{PROFILE.currentLocation}</span>
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                  <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Native of</p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--ink)]">
                    {PROFILE.nativeLocation}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </PageSheet>
      </div>

      {/* PAGE SHEET 5: Direct Contact Sheet */}
      <div className="pt-8">
        <PageSheet id="contact" surface="tinted" zIndexClass="z-40" className="px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
          <Reveal>
            <h2 className="max-w-2xl text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              <MaskedText text="Available for engineering roles and select client builds." />
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              Send a note directly by email, or review my code and background on GitHub and
              LinkedIn.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
              >
                <EnvelopeSimple size={17} weight="regular" aria-hidden="true" />
                <span>Get in touch</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface-solid)] px-5 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink-muted)]"
              >
                {copied ? (
                  <>
                    <Check
                      size={16}
                      weight="regular"
                      className="text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} weight="regular" aria-hidden="true" />
                    <span className="font-mono-tech text-xs sm:text-sm">{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-5 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)]"
              >
                <LinkedinLogo size={17} weight="regular" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-5 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--border-strong)]"
              >
                <GithubLogo size={17} weight="regular" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </PageSheet>
      </div>
    </>
  );
}
