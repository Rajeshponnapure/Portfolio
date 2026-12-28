import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import { CATEGORY_FILTERS, PROJECTS, type ProjectCategory } from '../data/projects';
import { PROFILE } from '../data/profile';
import { BlurText } from '../components/BlurText';
import { ProjectMedia } from '../components/ProjectMedia';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import { SpotlightCard } from '../components/SpotlightCard';

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'all'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  return (
    <>
      <SEO
        title={`All Work | ${PROFILE.fullName}`}
        description="Complete archive of AI voice and video agents, corporate web platforms, client e-commerce stores, and operational admin systems engineered by Gnana Rajeswara Reddy."
        path="/work"
      />

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 lg:pt-16"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
        >
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          <span>Back to home</span>
        </Link>

        <div className="mt-8">
          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl">
            <BlurText text="All work" />
          </h1>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Every project below is backed by real captures from its running application across AI
            agents, company platforms, and retail operations.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`pressable relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ${
                  isActive
                    ? 'text-[var(--accent-ink)]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] backdrop-blur-sm hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
            <p className="text-base font-medium text-[var(--ink)]">
              No projects match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="pressable mt-4 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-[var(--accent-ink)]"
            >
              Show all work
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={0.04 * (index % 2)}>
                <SpotlightCard className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]">
                  <article className="flex h-full flex-col">
                    <Link to={`/work/${project.slug}`} className="block">
                      <ProjectMedia src={project.image} alt={project.imageAlt} />
                    </Link>

                    <div className="mt-5 flex flex-1 flex-col">
                      <div className="font-mono-tech flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                        <span className="text-[var(--accent)]">{project.categoryLabel}</span>
                        <span>
                          {project.status} · {project.year}
                        </span>
                      </div>

                      <h2 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                        <Link
                          to={`/work/${project.slug}`}
                          className="transition-colors group-hover:text-[var(--accent)]"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                        {project.clientOrDomain}
                      </p>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                        >
                          <span>Read case study</span>
                          <ArrowRight size={15} weight="regular" aria-hidden="true" />
                        </Link>

                        <div className="flex items-center gap-3.5 text-sm text-[var(--ink-secondary)]">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
                            >
                              <span>Live</span>
                              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        )}
      </motion.section>
    </>
  );
}
