import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface PageSheetProps {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: 'paper' | 'tinted' | 'dark';
  zIndexClass?: string;
}

/**
 * Vinuya-inspired floating architectural page sheet that rises smoothly over
 * the fixed nature backdrop and over the preceding section like turning gallery sheets.
 */
export function PageSheet({
  id,
  children,
  className = '',
  surface = 'paper',
  zIndexClass = 'z-20',
}: PageSheetProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.25'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.45,
  });

  const y = useTransform(smooth, [0, 1], [44, 0]);
  const scale = useTransform(smooth, [0, 1], [0.975, 1]);

  const surfaceStyles =
    surface === 'dark'
      ? 'bg-[#12151c] text-[#f3f5f8] border-white/10'
      : surface === 'tinted'
        ? 'bg-[var(--sheet-tinted)] text-[var(--ink)] border-[var(--border)]'
        : 'bg-[var(--sheet-bg)] text-[var(--ink)] border-[var(--border)]';

  return (
    <section id={id} ref={ref} className={`relative ${zIndexClass} px-3 sm:px-6 lg:px-10`}>
      <motion.div
        style={{ y, scale }}
        className={`relative mx-auto max-w-[1320px] rounded-t-2xl border shadow-[var(--shadow-sheet)] backdrop-blur-md will-change-transform ${surfaceStyles} ${className}`}
      >
        {/* Architectural + crosshair registration marks at top corners */}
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
        {children}
      </motion.div>
    </section>
  );
}
