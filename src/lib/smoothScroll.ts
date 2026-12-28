import Lenis from 'lenis';

let instance: Lenis | null = null;
let rafId = 0;

export function initSmoothScroll(): Lenis | null {
  if (typeof window === 'undefined') return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }
  if (instance) return instance;

  instance = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.3,
  });

  const raf = (time: number) => {
    instance?.raf(time);
    rafId = window.requestAnimationFrame(raf);
  };
  rafId = window.requestAnimationFrame(raf);
  return instance;
}

export function scrollToTopImmediate() {
  if (instance) {
    instance.scrollTo(0, { immediate: true });
  } else if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function destroySmoothScroll() {
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }
  if (instance) {
    instance.destroy();
    instance = null;
  }
}
