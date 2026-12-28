import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './lib/theme';
import { destroySmoothScroll, initSmoothScroll, scrollToTopImmediate } from './lib/smoothScroll';
import { Layout } from './components/Layout';
import { ErrorBoundary } from './components/ErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));

function ScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    scrollToTopImmediate();
  }, [pathname, hash]);

  return null;
}

function PageSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8" aria-busy="true" aria-label="Loading page">
      <div className="h-6 w-40 animate-pulse rounded-lg bg-[var(--surface-subtle)]" />
      <div className="mt-6 h-12 max-w-xl animate-pulse rounded-xl bg-[var(--surface-subtle)]" />
      <div className="mt-4 h-5 max-w-md animate-pulse rounded-lg bg-[var(--surface-subtle)]" />
      <div className="mt-14 aspect-[16/10] w-full animate-pulse rounded-2xl bg-[var(--surface-subtle)]" />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    initSmoothScroll();
    return () => destroySmoothScroll();
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <ScrollReset />
            <Suspense fallback={<PageSkeleton />}>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="work" element={<WorkPage />} />
                  <Route path="work/:slug" element={<CaseStudyPage />} />
                  <Route path="projects" element={<Navigate to="/work" replace />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </MotionConfig>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
