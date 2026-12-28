import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '../lib/theme';
import { Layout } from '../components/Layout';
import HomePage from '../pages/HomePage';
import WorkPage from '../pages/WorkPage';
import CaseStudyPage from '../pages/CaseStudyPage';
import { FEATURED_PROJECTS, PROJECTS } from '../data/projects';

function renderRoute(initialEntry: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="work" element={<WorkPage />} />
            <Route path="work/:slug" element={<CaseStudyPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe('Portfolio application', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('renders full name in header, flagship projects, accurate location, and excludes removed items and phone numbers', () => {
    renderRoute('/');

    expect(
      screen.getByRole('banner').textContent,
    ).toContain('Gnana Rajeswara Reddy');

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Autonomous agents and production web systems/i,
      }),
    ).toBeInTheDocument();

    for (const flagship of FEATURED_PROJECTS) {
      expect(screen.getByText(flagship.title)).toBeInTheDocument();
    }

    expect(screen.getAllByText(/Hyderabad, India/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Jammalamadugu, Andhra Pradesh/i).length).toBeGreaterThan(0);

    const bodyText = document.body.textContent || '';
    expect(bodyText).not.toMatch(/9381265797/i);
    expect(bodyText).not.toMatch(/sudoku/i);
    expect(bodyText).not.toMatch(/whatsapp/i);
    expect(bodyText).not.toContain('\u2014');
  });

  it('guarantees every project uses a unique, real showcase image (zero reused or legacy AI images)', () => {
    const images = PROJECTS.map((p) => p.image);
    const uniqueImages = new Set(images);
    expect(uniqueImages.size).toBe(PROJECTS.length);
    for (const img of images) {
      expect(img.startsWith('/showcase/')).toBe(true);
      expect(img.startsWith('/projects/')).toBe(false);
    }
  });

  it('defaults to light mode and toggles cleanly to dark mode', () => {
    renderRoute('/');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    const toggleBtn = screen.getByRole('button', { name: /switch to dark theme/i });
    fireEvent.click(toggleBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('dark');

    const lightBtn = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(lightBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('filters the full work archive by category cleanly', () => {
    renderRoute('/work');
    expect(screen.getByRole('heading', { level: 1, name: /all work/i })).toBeInTheDocument();

    const aiTab = screen.getByRole('tab', { name: /ai & agents/i });
    fireEvent.click(aiTab);

    expect(screen.getByText('Akashavani AI Voice Telecalling')).toBeInTheDocument();
    expect(screen.getByText('AI Instagram Email Publishing Agent')).toBeInTheDocument();
    expect(screen.queryByText('Satya Stores E-Commerce & Admin')).not.toBeInTheDocument();
    expect(PROJECTS.some((p) => /sudoku|whatsapp/i.test(p.title))).toBe(false);
  });

  it('renders an individual case study page with outcomes and architecture', () => {
    renderRoute('/work/akashavani-voice-ai');

    expect(
      screen.getByRole('heading', { level: 1, name: /Akashavani AI Voice Telecalling/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /The challenge/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Architecture/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Key outcomes/i })).toBeInTheDocument();
  });
});
