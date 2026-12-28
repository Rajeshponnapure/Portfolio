import '@testing-library/jest-dom';
import { vi } from 'vitest';
import type { ReactNode } from 'react';

class MockLenis {
  raf = vi.fn();
  scrollTo = vi.fn();
  stop = vi.fn();
  start = vi.fn();
  destroy = vi.fn();
}

vi.mock('lenis', () => ({
  default: MockLenis,
}));

vi.mock('framer-motion', () => {
  const stripMotionProps = (props: Record<string, unknown>) => {
    const clean = { ...props };
    delete clean.initial;
    delete clean.animate;
    delete clean.exit;
    delete clean.transition;
    delete clean.whileInView;
    delete clean.viewport;
    delete clean.layoutId;
    return clean;
  };
  const makeMotionValue = (initial = 0) => ({
    get: () => initial,
    set: vi.fn(),
    on: vi.fn(() => () => {}),
  });
  return {
    motion: {
      div: ({ children, ...props }: Record<string, unknown>) => (
        <div {...stripMotionProps(props)}>{children as ReactNode}</div>
      ),
      span: ({ children, ...props }: Record<string, unknown>) => (
        <span {...stripMotionProps(props)}>{children as ReactNode}</span>
      ),
      p: ({ children, ...props }: Record<string, unknown>) => (
        <p {...stripMotionProps(props)}>{children as ReactNode}</p>
      ),
      section: ({ children, ...props }: Record<string, unknown>) => (
        <section {...stripMotionProps(props)}>{children as ReactNode}</section>
      ),
      article: ({ children, ...props }: Record<string, unknown>) => (
        <article {...stripMotionProps(props)}>{children as ReactNode}</article>
      ),
      header: ({ children, ...props }: Record<string, unknown>) => (
        <header {...stripMotionProps(props)}>{children as ReactNode}</header>
      ),
    },
    AnimatePresence: ({ children }: { children?: ReactNode }) => <>{children}</>,
    MotionConfig: ({ children }: { children?: ReactNode }) => <>{children}</>,
    useScroll: () => ({ scrollYProgress: makeMotionValue(0) }),
    useSpring: (v: unknown) => v,
    useTransform: () => 0,
    useMotionValue: (v: number) => makeMotionValue(v),
    useMotionTemplate: () => 'none',
  };
});

vi.mock('react-helmet-async', () => ({
  HelmetProvider: ({ children }: { children?: ReactNode }) => <>{children}</>,
  Helmet: () => null,
}));

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

if (typeof globalThis !== 'undefined') {
  globalThis.ResizeObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  }));
}

if (typeof HTMLCanvasElement !== 'undefined') {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
}
