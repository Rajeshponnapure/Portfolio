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
import { BlurText } from '../components/BlurText';
import { ProjectMedia } from '../components/ProjectMedia';
import { Reveal } from '../components/Reveal';
import { ParallaxFrame, SectionTransition } from '../components/SectionTransition';
import { SEO } from '../components/SEO';
import { SpotlightCard } from '../components/SpotlightCard';

const [leadProject, ...secondaryFeatured] = FEATURED_PROJECTS;

export default function HomePage() {
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroTextY = useTransform(heroScroll, [0, 1], [0, 36]);
  const heroPortraitY = useTransform(heroScroll, [0, 1], [0, -24]);
  const heroPortraitScale = useTransform(heroScroll, [0, 1], [1, 0.965]);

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

      {/* 1. Asymmetric Split Hero with scroll-linked depth */}
      <section
        ref={heroRef}
        className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-20"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div style={{ y: heroTextY }} className="will-change-transform lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="font-mono-tech flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tracking-[0.14em] uppercase text-[var(--accent)]"
            >
              <span>{PROFILE.title}</span>
              <span className="hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
                /
              </span>
              <span className="text-[var(--ink-secondary)]">{PROFILE.currentLocation}</span>
            </motion.p>

            <h1 className="mt-5 text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--ink)] sm:text-5xl lg:text-[3.1rem]">
              <BlurText text={PROFILE.headline} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
            >
              {PROFILE.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#selected-work"
                className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-ink)] shadow-[var(--shadow-soft)] hover:bg-[var(--accent-hover)]"
              >
                <span>View selected work</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </a>

              <Link
                to="/work"
                className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3 text-sm font-medium text-[var(--ink)] backdrop-blur-sm hover:border-[var(--ink-muted)]"
              >
                <span>All work ({PROJECTS.length})</span>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.92, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            style={{ y: heroPortraitY, scale: heroPortraitScale }}
            className="will-change-transform lg:col-span-5"
          >
            <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-elevated)] lg:ml-auto lg:max-w-none">
              <img
                src={PROFILE.portraits.hero}
                alt={`${PROFILE.fullName} portrait`}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Selected Flagship Work */}
      <SectionTransition id="selected-work" className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              <BlurText text="Selected work" />
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              Five flagship systems spanning multilingual voice AI, video production agents,
              corporate web architecture, and client commerce.
            </p>
          </Reveal>

          {/* Lead Flagship Feature */}
          {leadProject && (
            <Reveal delay={0.05} className="mt-12">
              <SpotlightCard className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-soft)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]">
                <Link
                  to={`/work/${leadProject.slug}`}
                  className="group grid grid-cols-1 items-center gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-7">
                    <ParallaxFrame offset={12}>
                      <ProjectMedia src={leadProject.image} alt={leadProject.imageAlt} priority />
                    </ParallaxFrame>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="font-mono-tech flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                      <span className="text-[var(--accent)]">{leadProject.categoryLabel}</span>
                      <span aria-hidden="true">/</span>
                      <span>{leadProject.year}</span>
                      <span aria-hidden="true">/</span>
                      <span>{leadProject.status}</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-[1.75rem]">
                      {leadProject.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                      {leadProject.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-5 text-sm text-[var(--ink-secondary)]">
                      {leadProject.outcomes.slice(0, 2).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                      <span>Read case study</span>
                      <ArrowRight
                        size={16}
                        weight="regular"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          )}

          {/* Secondary 4 Flagships in Editorial 2x2 Spotlight Grid */}
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
            {secondaryFeatured.map((project, idx) => (
              <Reveal key={project.slug} delay={0.05 * (idx % 2)}>
                <SpotlightCard className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]">
                  <article className="flex h-full flex-col">
                    <Link to={`/work/${project.slug}`} className="block">
                      <ParallaxFrame offset={10}>
                        <ProjectMedia src={project.image} alt={project.imageAlt} />
                      </ParallaxFrame>
                    </Link>

                    <div className="mt-5 flex flex-1 flex-col">
                      <div className="font-mono-tech flex items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
                        <span className="text-[var(--accent)]">{project.categoryLabel}</span>
                        <span>
                          {project.clientOrDomain} · {project.year}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                        <Link
                          to={`/work/${project.slug}`}
                          className="transition-colors group-hover:text-[var(--accent)]"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-4">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                        >
                          <span>Read case study</span>
                          <ArrowRight
                            size={15}
                            weight="regular"
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
                          >
                            <span>Source</span>
                            <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 border-t border-[var(--border)] pt-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[var(--ink-secondary)]">
                Explore the full archive of {PROJECTS.length} real shipped apps, client builds, and
                autonomous tools.
              </p>
              <Link
                to="/work"
                className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] backdrop-blur-sm hover:border-[var(--ink-muted)]"
              >
                <span>Browse all {PROJECTS.length} projects</span>
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </SectionTransition>

      {/* 3. Company & Client Delivery */}
      <SectionTransition tinted className="py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              <BlurText text="Company and client delivery" />
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              Work shipped for organizations, retail operators, and production admin teams rather
              than isolated demos.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROFILE.engagements.map((item, index) => (
              <Reveal key={item.organization} delay={index * 0.06}>
                <SpotlightCard className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur-md">
                  <div className="flex h-full flex-col">
                    <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
                      {item.period}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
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
        </div>
      </SectionTransition>

      {/* 4. Story & Craft (Using Real Portraits with scroll parallax) */}
      <SectionTransition id="story" className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <ParallaxFrame offset={14}>
                  <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-soft)]">
                    <img
                      src={PROFILE.portraits.editorialWarm}
                      alt={`${PROFILE.shortName} editorial portrait`}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                </ParallaxFrame>
                <ParallaxFrame offset={-14} className="mt-8">
                  <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-soft)]">
                    <img
                      src={PROFILE.portraits.editorialSketch}
                      alt={`${PROFILE.shortName} illustrated portrait`}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </div>
                </ParallaxFrame>
              </div>
            </div>

            <Reveal delay={0.08} className="lg:col-span-7">
              <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                <BlurText text={PROFILE.story.heading} />
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                {PROFILE.story.paragraphs.map((para) => (
                  <p key={para} className="max-w-[62ch]">
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-7 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 backdrop-blur-sm">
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

                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 backdrop-blur-sm">
                  <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Native of</p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--ink)]">
                    {PROFILE.nativeLocation}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </SectionTransition>

      {/* 5. Direct Contact Band */}
      <SectionTransition id="contact" tinted className="py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SpotlightCard className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[var(--shadow-soft)] backdrop-blur-md sm:p-12">
              <h2 className="max-w-2xl text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
                Available for engineering roles and select client builds.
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
            </SpotlightCard>
          </Reveal>
        </div>
      </SectionTransition>
    </>
  );
}
