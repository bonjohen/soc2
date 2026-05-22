---
phase: 00
title: "Scaffold and Infrastructure"
depends_on: "none"
goal: "Working Astro project with base layout, navigation, footer, design tokens, 404 page, and GitHub Pages deployment. All route stubs exist. Site skeleton is live."
source_pdr_sections: ["1.1", "1.2", "1.3", "3", "4.1", "4.2", "4.3", "6"]
source_user_stories: ["US-008", "US-013", "US-014", "NFR-008"]
status: "open"
---

# Phase 00: Scaffold and Infrastructure

## Tasks

| No | Status | Started (PST) | Completed (PST) | Description |
|----|--------|---------------|------------------|-------------|
| 00.1 | Completed | 2026-05-22 10:21 PM | 2026-05-22 10:22 PM | Initialize Astro project: `package.json` (name: soc2, port 4333), `astro.config.mjs` (site: https://soc2.johnboen.com), `tsconfig.json` (strict) |
| 00.2 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/styles/global.css` — copy design tokens from sibling project, prune SDLC-specific styles, keep colors, typography, card/callout/container utilities, responsive breakpoints |
| 00.3 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/components/Nav.astro` — top nav with 7 links (What is SOC 2?, Process, Controls, AI & Data, Services, Tools, About), hamburger toggle for mobile with inline `<script>`, `aria-current="page"` on active link |
| 00.4 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/components/Footer.astro` — disclaimer text ("We provide SOC 2 readiness..."), copyright with dynamic year |
| 00.5 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/components/BaseLayout.astro` — HTML shell with `<title>`, `<meta name="description">`, Open Graph tags from props, global.css import, Nav + Footer wrapping `<slot />` |
| 00.6 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/config.ts` — site metadata: title, description, URL, author |
| 00.7 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create placeholder pages for all routes: `index.astro`, `what-is-soc2.astro`, `readiness-process.astro`, `controls-evidence.astro`, `ai-data.astro`, `services.astro`, `tools.astro`, `about.astro` — each using BaseLayout with a heading and "Coming soon" text |
| 00.8 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `src/pages/404.astro` — styled 404 page with message and link back to home |
| 00.9 | Completed | 2026-05-22 10:22 PM | 2026-05-22 10:24 PM | Create `public/CNAME` with `soc2.johnboen.com` and `public/favicon.svg` |
| 00.10 | Completed | 2026-05-22 10:24 PM | 2026-05-22 10:25 PM | Verify `astro build` completes with zero errors |
| 00.11 | Completed | 2026-05-22 10:25 PM | 2026-05-22 10:25 PM | Verify dev server runs at port 4333 and all pages render with navigation |
| 00.12 | Completed | 2026-05-22 10:25 PM | 2026-05-22 10:26 PM | Stage and commit all Phase 00 changes |

## Context

### Files to Create or Modify

- `package.json` — initialize with `name: "soc2"`, scripts `dev` (port 4333), `build`, `preview`; dependencies: `astro ^5.8.0`, `@astrojs/sitemap ^3.7.0`, `sharp ^0.33.0`
- `astro.config.mjs` — set `site: 'https://soc2.johnboen.com'`, `base: '/'`, `integrations: [sitemap()]`, `server: { port: 4333 }`
- `tsconfig.json` — Astro strict preset: `{ "extends": "astro/tsconfigs/strict" }`
- `src/config.ts` — export `SITE` object with title, description, URL, author
- `src/styles/global.css` — design tokens copied from sibling project
- `src/components/BaseLayout.astro` — HTML document shell
- `src/components/Nav.astro` — responsive navigation
- `src/components/Footer.astro` — disclaimer + copyright
- `src/pages/index.astro` — placeholder home page
- `src/pages/what-is-soc2.astro` — placeholder
- `src/pages/readiness-process.astro` — placeholder
- `src/pages/controls-evidence.astro` — placeholder
- `src/pages/ai-data.astro` — placeholder
- `src/pages/services.astro` — placeholder
- `src/pages/tools.astro` — placeholder
- `src/pages/about.astro` — placeholder
- `src/pages/404.astro` — styled 404 page
- `public/CNAME` — contains `soc2.johnboen.com`
- `public/favicon.svg` — simple SVG favicon

### Data Model

No data model in this phase. Content collections are introduced in Phase 03.

### Key Patterns and Imports

Reference the sibling project at `C:\Projects\sdlc` for established patterns:

```typescript
// src/config.ts
export const SITE = {
  title: 'SOC 2 Readiness',
  description: 'SOC 2 readiness and audit support for technology companies',
  url: 'https://soc2.johnboen.com',
  author: 'John Boen',
};
```

```astro
// src/components/BaseLayout.astro
---
import '../styles/global.css';
import Nav from './Nav.astro';
import Footer from './Footer.astro';
import { SITE } from '../config';

interface Props {
  title: string;
  description: string;
  ogImage?: string;
}

const { title, description, ogImage } = Astro.props;
---
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title} | {SITE.title}</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={Astro.url} />
    <meta property="og:type" content="website" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  </head>
  <body>
    <Nav />
    <main><slot /></main>
    <Footer />
  </body>
</html>
```

```astro
// src/components/Nav.astro — hamburger pattern
---
const currentPath = Astro.url.pathname;
const links = [
  { href: '/what-is-soc2', label: 'What is SOC 2?' },
  { href: '/readiness-process', label: 'Process' },
  { href: '/controls-evidence', label: 'Controls' },
  { href: '/ai-data', label: 'AI & Data' },
  { href: '/services', label: 'Services' },
  { href: '/tools', label: 'Tools' },
  { href: '/about', label: 'About' },
];
---
<nav>
  <a href="/" class="logo">SOC 2 Readiness</a>
  <button class="menu-toggle" aria-label="Toggle menu">&#9776;</button>
  <ul class="nav-links">
    {links.map(link => (
      <li>
        <a href={link.href} aria-current={currentPath === link.href ? 'page' : undefined}>
          {link.label}
        </a>
      </li>
    ))}
  </ul>
</nav>
<script>
  document.querySelector('.menu-toggle')?.addEventListener('click', () => {
    document.querySelector('.nav-links')?.classList.toggle('open');
  });
</script>
```

```astro
// src/components/Footer.astro
<footer>
  <p class="disclaimer">We provide SOC 2 readiness, remediation, evidence preparation, and audit support. We do not issue SOC 2 reports or provide attestations.</p>
  <p class="copyright">&copy; {new Date().getFullYear()} John Boen</p>
</footer>
```

```astro
// src/pages/404.astro
---
import BaseLayout from '../components/BaseLayout.astro';
---
<BaseLayout title="Page Not Found" description="The page you're looking for doesn't exist.">
  <section class="container">
    <h1>404 — Page Not Found</h1>
    <p>The page you're looking for doesn't exist.</p>
    <a href="/" class="cta-button">Back to Home</a>
  </section>
</BaseLayout>
```

**Astro config pattern:**

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://soc2.johnboen.com',
  integrations: [sitemap()],
  server: { port: 4333 },
});
```

### Design Notes

- **Port 4333** is assigned to the "Certification" row in the global port registry. This project (soc2) uses that slot.
- **No external JavaScript** — the only client-side script is the inline hamburger toggle in Nav.astro (NFR-008).
- **Design tokens** should be copied from `C:\Projects\sdlc\src\styles\global.css` and pruned of SDLC-specific styles. Keep the dark-slate color scheme (`#0f172a` background, `#60a5fa` accent), Inter font, card/callout/container utilities, and responsive breakpoints.
- **Placeholder pages** use BaseLayout and contain only a heading and "Coming soon" paragraph. They establish the route structure that the navigation links to.
- **favicon.svg** can be a simple shield or checkmark icon in the accent color.

### Verification

- [ ] `npm install` completes without errors
- [ ] `npx astro build` completes with zero errors
- [ ] `npx astro dev` starts on port 4333
- [ ] All 9 pages (home + 7 content + 404) render in the browser
- [ ] Navigation links work and `aria-current="page"` highlights the active link
- [ ] Footer disclaimer and copyright appear on every page
- [ ] Mobile hamburger toggle shows/hides navigation links at widths ≤ 768px
- [ ] `public/CNAME` contains `soc2.johnboen.com`

## Phase Summary

- **Changes:** Initialized Astro project with `package.json`, `astro.config.mjs`, `tsconfig.json`. Created `src/styles/global.css` (design tokens from sibling project), `src/config.ts` (site metadata), `src/components/BaseLayout.astro` (HTML shell with meta tags), `src/components/Nav.astro` (responsive nav with 7 links and hamburger toggle), `src/components/Footer.astro` (disclaimer + copyright). Created 8 placeholder pages (`index`, `what-is-soc2`, `readiness-process`, `controls-evidence`, `ai-data`, `services`, `tools`, `about`) plus `404.astro`. Created `public/CNAME` and `public/favicon.svg`. Build verified with zero errors; dev server runs on port 4333.
- **Commit:** `Phase 00: Scaffold and Infrastructure — Astro project with base layout, navigation, design tokens, and all route stubs`
