import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import type { ProjectCaseStudy } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';
import { SpotlightCard } from './SpotlightCard';

interface StackedProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StackedProjectCard({ project, index, total, progress }: StackedProjectCardProps) {
  const step = 1 / Math.max(total, 1);
  const start = index * step;
  const end = Math.min(1, (index + 1) * step + 0.08);
  const targetScale = 1 - (total - 1 - index) * 0.038;

  const scale = useTransform(progress, [start, end], [1, targetScale]);
  const opacity = useTransform(progress, [start, end], [1, index === total - 1 ? 1 : 0.78]);

  return (
    <div
      className="md:sticky"
      style={{
        top: `${92 + index * 22}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale, opacity, transformOrigin: 'top center' }}
        className="will-change-transform"
      >
        <SpotlightCard className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-solid)] shadow-[var(--shadow-elevated)]">
          <article className="grid grid-cols-1 items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-9">
            <Link to={`/work/${project.slug}`} className="group block lg:col-span-7">
              <ProjectMedia src={project.image} alt={project.imageAlt} />
            </Link>

            <div className="flex flex-col lg:col-span-5">
              <div className="font-mono-tech flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                <span className="text-[var(--accent)]">
                  [{String(index + 2).padStart(2, '0')} / {project.categoryLabel}]
                </span>
                <span>{project.year}</span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
                <Link
                  to={`/work/${project.slug}`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                {project.clientOrDomain}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--ink-secondary)]">
                {project.outcomes.slice(0, 2).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-5 pt-1">
                <Link
                  to={`/work/${project.slug}`}
                  className="font-mono-tech group/cta inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>Read case study</span>
                  <span className="h-px w-7 bg-current transition-all duration-300 group-hover/cta:w-11" />
                  <ArrowRight size={14} weight="regular" aria-hidden="true" />
                </Link>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech inline-flex items-center gap-1 text-xs uppercase tracking-[0.08em] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
                  >
                    <span>Source</span>
                    <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        </SpotlightCard>
      </motion.div>
    </div>
  );
}

interface StickyCardStackProps {
  projects: ProjectCaseStudy[];
}

/**
 * True card-to-card sticky stacking deck:
 * as the visitor scrolls, each project card slides smoothly over the previous card
 * while the card beneath scales back and recedes cleanly.
 */
export function StickyCardStack({ projects }: StickyCardStackProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={stackRef} className="relative space-y-8 md:space-y-16 md:pb-14">
      {projects.map((project, index) => (
        <StackedProjectCard
          key={project.slug}
          project={project}
          index={index}
          total={projects.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
