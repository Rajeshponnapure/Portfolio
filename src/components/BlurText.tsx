import { Fragment } from 'react';
import { motion } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * React Bits-inspired BlurText word-by-word masked reveal.
 * Preserves real spaces between spans so screen readers and copy-paste read natural text.
 */
export function BlurText({ text, className = '', delay = 0 }: BlurTextProps) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <motion.span
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.45,
              delay: delay + index * 0.045,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  );
}
