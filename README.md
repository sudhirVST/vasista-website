# Vasista Enterprise Solutions — Redesigned Static Website (Astro + Tailwind CSS)

Modern, fast, mobile-first, WCAG AA accessible static website redesign for **Vasista Enterprise Solutions Pvt. Ltd.** (`https://vasista.in/`).

## Stack
- **Framework:** [Astro 5](https://astro.build/) (zero client framework bloat, 100% static HTML output)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + semantic CSS design tokens (`src/styles/global.css`)
- **Typography:** Self-hosted `Plus Jakarta Sans Variable` (single typeface across the entire site; zero blocking external font requests)
- **Brand Palette:** Extracted from official `VasistaLogo-04.svg` (`#F47521` brand orange accent paired with WCAG AA `#B84300` action primary and `#18181B` charcoal)
- **Images:** 93 real site assets converted to WebP via `sharp` (`28.51 MB` → `2.44 MB`, **-91.4%**) with explicit `width` and `height` dimensions

## Local Preview & Development Commands

> **Windows PowerShell Note:** If PowerShell script execution policy blocks `npm.ps1`, use `npm.cmd` and `npx.cmd`.

```powershell
cd C:\Users\HP\Documents\Vasista_website

# Start local development server (http://localhost:4321)
npm.cmd run dev

# Build production static site into ./dist
npm.cmd run build

# Preview production build locally (http://127.0.0.1:4321)
npm.cmd run preview

# Run Playwright E2E + WCAG AA accessibility tests (desktop + mobile)
npm.cmd run test:e2e

# Run Lighthouse audits (mobile + desktop)
node scripts/run-lighthouse.mjs
```

## Documentation
- [AUDIT_AND_SITEMAP.md](./AUDIT_AND_SITEMAP.md) — Step 1 full live site crawl audit & proposed sitemap
- [COPY_CHANGES_AND_INTEGRATIONS.md](./COPY_CHANGES_AND_INTEGRATIONS.md) — Every spelling/grammar change, outdated content flag, and backend form/analytics integration
- `public/_redirects` & `vercel.json` — 301 redirect rules preserving all legacy URLs and PDF backlinks
