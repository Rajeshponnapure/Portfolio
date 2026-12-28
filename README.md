# Gnana Rajeswara Reddy | Portfolio

Editorial minimalist engineering portfolio built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Framer Motion, Lenis smooth scroll, and Phosphor Icons.

## Architecture

- **Light-First Dual Theme:** Warm alabaster light canvas (`#F8F8F6`) and calibrated obsidian dark mode (`#0A0C10`) with a single cobalt accent, zero theme flash on load, and `localStorage` persistence.
- **Curated Information Architecture:**
  - `/` — Asymmetric editorial hero, 5 selected flagship case studies, company and client delivery overview, personal story with studio portraits, and direct contact.
  - `/work` — Complete curated project archive with animated category filters (`All Work`, `AI & Agents`, `Company & Platforms`, `Commerce & Admin`).
  - `/work/:slug` — Individual project case study pages covering challenge, architecture, outcomes, engineering highlights, and stack.
- **Self-Hosted Typography:** `Plus Jakarta Sans` and `JetBrains Mono` bundled via `@fontsource` (zero external font CDN requests).
- **Accessibility & Motion:** Keyboard skip-link, semantic landmarks, WCAG AA contrast tokens, fine-pointer gated hover transforms, and full `prefers-reduced-motion` support.

## Commands

```bash
npm install
npm run dev        # Start local dev server
npm run lint       # Run ESLint
npm run typecheck  # Strict TypeScript check
npm run test       # Run Vitest + React Testing Library suite
npm run build      # Production bundle + sitemap generation
npm run preview    # Preview production dist/ locally
```

## Contact

- **Email:** gnanarajeswarareddy1607@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/gnanarajeswarareddy/
- **GitHub:** https://github.com/rajeshponnapure
- **Location:** Based in Hyderabad, India (Native of Jammalamadugu, Andhra Pradesh)
