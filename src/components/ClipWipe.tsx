import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type WipeDirection = 'left' | 'right' | 'top';

interface ClipWipeProps {
  children: ReactNode;
  direction?: WipeDirection;
  delay?: number;
  className?: string;
}

const INITIAL_CLIP: Record<WipeDirection, string> = {
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  top: 'inset(0% 0% 100% 0%)',
};

/**
 * Vinuya-inspired directional clip-path curtain reveal for imagery and cards.
 */
export function ClipWipe({
  children,
  direction = 'left',
  delay = 0,
  className = '',
}: ClipWipeProps) {
  return (
    <motion.div
      initial={{ clipPath: INITIAL_CLIP[direction], scale: 1.04 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`overflow-hidden will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
