import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface SectionTransitionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  tinted?: boolean;
}

/**
 * Scroll-linked section-to-section choreography:
 * draws the boundary hairline and smoothly elevates/scales each section as you move through the page.
 */
export function SectionTransition({
  id,
  children,
  className = '',
  tinted = false,
}: SectionTransitionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.38'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });

  const y = useTransform(smooth, [0, 1], [24, 0]);
  const scale = useTransform(smooth, [0, 1], [0.988, 1]);
  const lineScale = useTransform(smooth, [0, 1], [0.18, 1]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative ${
        tinted ? 'bg-[var(--surface-tinted)] backdrop-blur-[2px]' : 'bg-transparent'
      } ${className}`}
    >
      {/* Animated section-divider hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[var(--border)]">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: lineScale }}
          className="h-full origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--border-strong)] to-transparent opacity-65"
        />
      </div>

      <motion.div style={{ y, scale }} className="will-change-transform">
        {children}
      </motion.div>
    </section>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Scroll-linked vertical parallax & clip-path curtain reveal for visual frames.
 */
export function ParallaxFrame({ children, className = '', offset = 18 }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.9, clipPath: 'inset(5% 0% 0% 0% round 16px)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.62, ease: [0.23, 1, 0.32, 1] }}
      className={className}
    >
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </motion.div>
  );
}
