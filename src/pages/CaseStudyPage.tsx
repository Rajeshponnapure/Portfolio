import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { PROFILE } from '../data/profile';
import { MaskedText } from '../components/MaskedText';
import { ProjectMedia } from '../components/ProjectMedia';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import { SpotlightCard } from '../components/SpotlightCard';

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <>
      <SEO
        title={`${project.title} | ${PROFILE.fullName}`}
        description={project.summary}
        path={`/work/${project.slug}`}
      />

      <div className="px-3 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-10">
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-[1120px] rounded-2xl border border-[var(--border)] bg-[var(--sheet-bg)] px-6 py-12 shadow-[var(--shadow-sheet)] backdrop-blur-md sm:px-10 lg:px-14 lg:py-16"
        >
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft size={16} weight="regular" aria-hidden="true" />
            <span>Back to all work</span>
          </Link>

          {/* Case Study Header */}
          <header className="mt-8">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
              [{project.categoryLabel}]
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--ink)] sm:text-5xl">
              <MaskedText text={project.title} />
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {project.subtitle}
            </p>

            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                  >
                    <span>Visit live site</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface-solid)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink-muted)]"
                  >
                    <span>View repository</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </header>

          {/* Specs Metadata Bar */}
          <dl className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] p-5 sm:grid-cols-4 sm:p-6">
            <div>
              <dt className="font-mono-tech text-xs text-[var(--ink-muted)]">Client / Domain</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                {project.clientOrDomain}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-xs text-[var(--ink-muted)]">Role</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-xs text-[var(--ink-muted)]">Status</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">{project.status}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-xs text-[var(--ink-muted)]">Year</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">{project.year}</dd>
            </div>
          </dl>

          {/* Full-Width Cover Visual or Live Demo Video */}
          <Reveal className="mt-10">
            {project.videoUrl ? (
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-soft)]">
                <video
                  src={project.videoUrl}
                  poster={project.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ) : (
              <ProjectMedia src={project.image} alt={project.imageAlt} priority />
            )}
          </Reveal>

          {/* Editorial Chapters */}
          <div className="mt-14 space-y-12">
            <Reveal className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 md:grid-cols-12 md:gap-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)] md:col-span-4">
                The challenge
              </h2>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)] md:col-span-8">
                {project.challenge}
              </p>
            </Reveal>

            <Reveal className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 md:grid-cols-12 md:gap-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)] md:col-span-4">
                Architecture
              </h2>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)] md:col-span-8">
                {project.architecture}
              </p>
            </Reveal>

            <Reveal className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 md:grid-cols-12 md:gap-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)] md:col-span-4">
                Key outcomes
              </h2>
              <ul className="space-y-3 text-base leading-relaxed text-[var(--ink-secondary)] md:col-span-8">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 md:grid-cols-12 md:gap-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink)] md:col-span-4">
                Engineering notes
              </h2>
              <div className="space-y-5 md:col-span-8">
                <ul className="space-y-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="font-mono-tech text-[var(--accent)]" aria-hidden="true">
                        /
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--surface-solid)] px-3.5 py-1 text-xs text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Next Project Navigation */}
          {nextProject && (
            <Reveal className="mt-16 border-t border-[var(--border)] pt-10">
              <SpotlightCard className="rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-elevated)]">
                <Link
                  to={`/work/${nextProject.slug}`}
                  className="group flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-mono-tech text-xs text-[var(--ink-muted)]">Next case study</p>
                    <p className="mt-1 text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                      {nextProject.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                    <span>Open</span>
                    <ArrowRight
                      size={16}
                      weight="regular"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </SpotlightCard>
            </Reveal>
          )}
        </motion.article>
      </div>
    </>
  );
}
