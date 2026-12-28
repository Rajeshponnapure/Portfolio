import { Fragment } from 'react';
import { motion } from 'framer-motion';

interface MaskedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * Vinuya-style baseline-masked typography rise:
 * each word slides smoothly up out of an overflow-hidden baseline clip
 * while preserving real spaces for screen readers and copy-paste.
 */
export function MaskedText({ text, className = '', delay = 0 }: MaskedTextProps) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em]">
            <motion.span
              initial={{ y: '105%', opacity: 0.01 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.68,
                delay: delay + index * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  );
}
