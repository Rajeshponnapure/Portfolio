import { Outlet } from 'react-router-dom';
import { AmbientBackdrop } from './AmbientBackdrop';
import { ScrollProgressBar } from './ScrollProgressBar';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <AmbientBackdrop />
      <ScrollProgressBar />
      <Header />
      <main id="main-content" className="relative z-10 flex-1">
        <Outlet />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
