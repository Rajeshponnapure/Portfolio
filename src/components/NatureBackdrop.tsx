import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '../lib/useTheme';

/**
 * Vinuya-inspired fixed full-bleed nature photography backdrop.
 * Daylight mountain valley in Light mode; serene alpine twilight in Dark mode.
 * Gently breathes with scroll depth behind floating architectural page sheets.
 */
export function NatureBackdrop() {
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-4%']);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Daylight Nature Photo (Light Mode) */}
      <motion.div
        style={{ scale, y }}
        className={`absolute inset-0 transition-opacity duration-700 will-change-transform ${
          theme === 'light' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <picture>
          <source srcSet="/backdrop/nature-daylight.webp" type="image/webp" />
          <img
            src="/backdrop/nature-daylight.png"
            alt=""
            className="h-full w-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        {/* Crisp atmospheric daylight veil so outer margins stay bright and refined */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/15 to-white/25" />
      </motion.div>

      {/* Twilight Nature Photo (Dark Mode) */}
      <motion.div
        style={{ scale, y }}
        className={`absolute inset-0 transition-opacity duration-700 will-change-transform ${
          theme === 'dark' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <picture>
          <source srcSet="/backdrop/nature-twilight.webp" type="image/webp" />
          <img
            src="/backdrop/nature-twilight.png"
            alt=""
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-[#090c12]/45 via-[#090c12]/25 to-[#090c12]/55" />
      </motion.div>
    </div>
  );
}
