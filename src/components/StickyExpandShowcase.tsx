import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import type { ProjectCaseStudy } from '../data/projects';

interface StickyExpandShowcaseProps {
  project: ProjectCaseStudy;
}

/**
 * Vinuya's signature sticky center-expand showcase:
 * pins inside a dedicated scroll runway and expands smoothly from a compact
 * centered thumbnail (scale 0.56) into an edge-to-edge architectural frame (scale 1.0),
 * unveiling crisp corner metadata labels as it locks into full scale.
 */
export function StickyExpandShowcase({ project }: StickyExpandShowcaseProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const mediaScale = useTransform(smooth, [0, 0.78, 1], [0.58, 1, 1]);
  const mediaRadius = useTransform(smooth, [0, 0.78], [24, 14]);
  const captionOpacity = useTransform(smooth, [0.55, 0.88], [0, 1]);
  const captionY = useTransform(smooth, [0.55, 0.88], [16, 0]);

  const webpSrc = project.image.endsWith('.png')
    ? project.image.replace(/\.png$/, '.webp')
    : undefined;

  return (
    <div ref={runwayRef} className="relative md:min-h-[165vh]">
      <div className="md:sticky md:top-[76px] md:flex md:min-h-[calc(100dvh-84px)] md:flex-col md:justify-center">
        <div className="mx-auto w-full max-w-5xl">
          <Link to={`/work/${project.slug}`} className="group block">
            <motion.div
              style={{ scale: mediaScale, borderRadius: mediaRadius }}
              className="relative overflow-hidden border border-[var(--border)] bg-[var(--surface-solid)] shadow-[var(--shadow-elevated)] will-change-transform"
            >
              <picture>
                {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  className="media-zoom aspect-[16/10] w-full object-cover"
                />
              </picture>
            </motion.div>

            {/* Corner architectural metadata revealed at full expansion */}
            <motion.div
              style={{ opacity: captionOpacity, y: captionY }}
              className="mt-5 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-end"
            >
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  [Featured · {project.year}]
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.summary}
                </p>
              </div>

              <span className="font-mono-tech inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink)] group-hover:text-[var(--accent)]">
                <span>Read case study</span>
                <span className="h-px w-8 bg-current transition-all duration-300 group-hover:w-12" />
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </span>
            </motion.div>
          </Link>
        </div>
      </div>
    </div>
  );
}
