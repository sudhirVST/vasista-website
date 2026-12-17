# Vasista Website — User Guide

> **Stack:** Astro 5 + Tailwind CSS v4 | **Node:** 18+ | **Deploy:** Vercel

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [First-time Setup](#2-first-time-setup)
3. [Run Locally (Dev Server)](#3-run-locally-dev-server)
4. [Build for Production](#4-build-for-production)
5. [Preview the Production Build Locally](#5-preview-the-production-build-locally)
6. [Deploy to Vercel](#6-deploy-to-vercel)
7. [Project Structure](#7-project-structure)
8. [How to Edit Content](#8-how-to-edit-content)
9. [Common Tasks](#9-common-tasks)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Prerequisites

Install these tools **once** on your machine before starting.

| Tool | Minimum version | Download |
|---|---|---|
| **Node.js** | 18.x or higher | https://nodejs.org |
| **npm** | comes with Node | — |
| **Git** | any recent | https://git-scm.com |
| **VS Code** (recommended) | any | https://code.visualstudio.com |

Verify your versions by opening a terminal and running:

```bash
node -v     # should print v18.x.x or higher
npm -v      # should print 9.x.x or higher
```

---

## 2. First-time Setup

> Do this **only once** after cloning or receiving the project folder.

**Step 1 — Open a terminal in the project folder**

```
C:\Users\HP\Documents\Vasista_website
```

In VS Code: open the folder → press `` Ctrl + ` `` to open the integrated terminal.

**Step 2 — Install dependencies**

```bash
npm install
```

This downloads all packages into `node_modules/`. It takes ~1–2 minutes on first run.  
You will see output ending with something like:

```
added 847 packages in 58s
```

✅ Setup is complete. You only need to run `npm install` again if `package.json` changes.

---

## 3. Run Locally (Dev Server)

This starts a **live-reloading** development server. Changes you save in any file appear in the browser **instantly** — no refresh needed.

```bash
npm run dev
```

Expected output:

```
🚀  astro  v5.x.x started in 312ms

  ┃ Local    http://localhost:4321/
  ┃ Network  use --host to expose
```

**Open your browser** and go to:

```
http://localhost:4321/
```

### Key pages to preview

| URL | Page |
|---|---|
| `http://localhost:4321/` | Homepage |
| `http://localhost:4321/products/` | Products suite |
| `http://localhost:4321/about-vasista/` | About Vasista |
| `http://localhost:4321/contact/` | Contact & Demo form |
| `http://localhost:4321/blog/` | Blog listing |
| `http://localhost:4321/brochures/` | Product brochures |

**Stop the server:** press `Ctrl + C` in the terminal.

---

## 4. Build for Production

This compiles and optimises all 54 pages into the `dist/` folder, ready to upload or deploy.

```bash
npm run build
```

Expected output (takes ~6–10 seconds):

```
✓ Completed in 6.26s
▶ 54 page(s) built
▶ Complete!
```

The optimised site is now in `C:\Users\HP\Documents\Vasista_website\dist\`.

> ⚠️ **Always run build and check for 0 errors before deploying.**

---

## 5. Preview the Production Build Locally

After building, you can serve the `dist/` folder locally to test the exact production output — including redirects, trailing slashes, and other production-only behaviours.

```bash
npm run preview
```

Then open:

```
http://127.0.0.1:4321/
```

This is **not** a live-reload server — it serves the last built output from `dist/`. To see changes you must `npm run build` again first.

**Stop the preview:** press `Ctrl + C`.

---

## 6. Deploy to Vercel

The project is pre-configured for Vercel via `vercel.json`.

### Option A — Vercel CLI (recommended for developers)

**Step 1 — Install Vercel CLI once**

```bash
npm install -g vercel
```

**Step 2 — Login**

```bash
vercel login
```

Follow the browser prompt to authenticate.

**Step 3 — Deploy to preview URL**

```bash
vercel
```

Vercel will ask a few questions on first run:

```
Set up and deploy? → Y
Which scope? → (select your team/account)
Link to existing project? → Y (if already created) / N (to create new)
Project name: → vasista-website
In which directory is your code? → ./
```

Vercel builds the project automatically and gives you a preview URL like:  
`https://vasista-website-abc123.vercel.app`

**Step 4 — Deploy to production (vasista.in)**

```bash
vercel --prod
```

This pushes to the production domain linked in your Vercel project settings.

---

### Option B — Vercel Dashboard (no CLI needed)

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import the Git repository (GitHub / GitLab / Bitbucket)
3. Framework preset: **Astro** (auto-detected)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy**

Every `git push` to the `main` branch will automatically trigger a new deployment.

---

### Vercel environment settings

| Setting | Value |
|---|---|
| Framework | Astro |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node.js Version | 20.x |

---

## 7. Project Structure

```
Vasista_website/
│
├── src/
│   ├── pages/            ← One .astro file per URL route
│   │   ├── index.astro         Homepage
│   │   ├── products.astro      Products suite
│   │   ├── about-vasista.astro About page
│   │   ├── contact.astro       Contact & demo form
│   │   ├── [slug].astro        Product module pages (dynamic)
│   │   └── blog/               Blog pages
│   │
│   ├── components/       ← Reusable UI pieces
│   │   ├── Header.astro        Site navigation
│   │   ├── Footer.astro        Site footer
│   │   ├── ContactForm.astro   Demo request form
│   │   └── SmartImage.astro    Optimised image wrapper
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro    Wraps every page (head, header, footer)
│   │
│   ├── data/
│   │   ├── site.ts       ← Global site data: name, phone, metrics, testimonials
│   │   └── products.ts   ← All product hub & module content
│   │
│   └── styles/
│       └── global.css    ← Design tokens, Tailwind base, shared utilities
│
├── public/               ← Static files copied as-is
│   └── images/
│       ├── brand/        Logo files
│       ├── products/     Product screenshots
│       └── clients/      Client logos for marquee
│
├── dist/                 ← Built output (auto-generated, do not edit)
├── astro.config.mjs      ← Astro configuration
├── vercel.json           ← Vercel redirect rules
└── package.json          ← npm scripts & dependencies
```

---

## 8. How to Edit Content

### Change site-wide details (phone, email, address, copyright year)

Edit [`src/data/site.ts`](src/data/site.ts):

```ts
export const SITE = {
  phoneDisplay: '+91 9513252633',
  email: 'info@vasista.in',
  address: '3rd Floor, High Spirits ...',
  copyrightYear: 2027,   // ← change year here
  ...
}
```

### Change metrics (11M+ Litres, ₹55+ Cr etc.)

Edit `KEY_METRICS` and `ADDITIONAL_METRICS` arrays in [`src/data/site.ts`](src/data/site.ts).

### Add or edit testimonials

Edit the `TESTIMONIALS` array in [`src/data/site.ts`](src/data/site.ts):

```ts
export const TESTIMONIALS = [
  {
    quote: 'Your testimonial text here...',
    author: 'Person Name / Company',
    role:   'Title, Company Name',
    type:   'ERP',   // ERP | Procurement | Mobile
  },
  ...
]
```

### Edit homepage sections

Edit [`src/pages/index.astro`](src/pages/index.astro). Each section is clearly marked with a comment block:

```
<!-- 1. HERO -->
<!-- 2. LOGO MARQUEE -->
<!-- 3. METRICS -->
<!-- 4. BENTO FEATURE CARDS -->
<!-- 5. HOW IT WORKS -->
<!-- 6. TESTIMONIALS -->
<!-- 7. CTA BANNER -->
<!-- 8. CONTACT FORM -->
```

### Edit header navigation

Edit [`src/components/Header.astro`](src/components/Header.astro).

### Edit footer

Edit [`src/components/Footer.astro`](src/components/Footer.astro).

### Change brand colours

Edit CSS custom properties at the top of [`src/styles/global.css`](src/styles/global.css):

```css
:root {
  --color-brand-primary:  #C04A00;   /* main orange */
  --color-brand-accent:   #F47521;   /* lighter orange */
  --color-brand-soft:     #FFF7ED;   /* tint background */
  --color-brand-border:   #FED7AA;   /* card borders */
}
```

---

## 9. Common Tasks

### Add a new page

1. Create `src/pages/my-new-page.astro`
2. Wrap content with `<BaseLayout title="..." description="...">...</BaseLayout>`
3. It's automatically available at `/my-new-page/`

### Add a redirect (e.g. old URL → new URL)

Add to `vercel.json`:

```json
{ "source": "/old-url/", "destination": "/new-url/", "permanent": true }
```

For local dev redirects, also add to `astro.config.mjs` under `redirects:`.

### Update a client logo in the marquee

Replace the image file in `public/images/clients/` keeping the same filename.  
Or add a new entry to `CLIENT_LOGOS` in [`src/data/site.ts`](src/data/site.ts).

### Run the full build check

```bash
npm run build
```

Expect: `54 page(s) built` with **0 errors** and **0 warnings**.

---

## 10. Troubleshooting

### `npm install` fails
- Make sure Node.js 18+ is installed: `node -v`
- Delete `node_modules/` and `package-lock.json`, then run `npm install` again

### Port 4321 already in use
```bash
npm run dev -- --port 3000
```
Or kill the process using the port and retry.

### Build errors
- Read the error message carefully — it always shows the file and line number
- Common cause: a syntax error in an `.astro` or `.ts` file
- Fix the file, then run `npm run build` again

### Images not showing
- Check the file exists under `public/images/`
- Paths are case-sensitive on Linux/Vercel (use lowercase filenames)

### Changes not visible after editing
- **Dev server:** save the file — it auto-reloads
- **Preview server:** run `npm run build` first, then `npm run preview`
- **Vercel:** push to Git → auto-deploys in ~1 minute

### Vercel deployment fails
- Check the **Build Logs** tab on the Vercel dashboard
- Run `npm run build` locally first to reproduce the error
- Ensure Node.js version is set to **20.x** in Vercel project settings

---

## Quick Reference

```bash
# Install (first time only)
npm install

# Start dev server with live reload
npm run dev
# → open http://localhost:4321/

# Build for production
npm run build
# → output in dist/  |  expect: 54 pages, 0 errors

# Preview production build locally
npm run preview
# → open http://127.0.0.1:4321/

# Deploy to Vercel preview
vercel

# Deploy to production
vercel --prod
```

---

*Last updated: December 2026 — Vasista Enterprise Solutions Pvt Ltd*
