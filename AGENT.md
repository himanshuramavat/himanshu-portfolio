# Project Analysis & Agent Guide — Himanshu Ramavat Portfolio

## 1. Technology Stack
- **Framework:** Next.js (`^16.2.12`) using the App Router (`app/`), JavaScript (`.js` / `.jsx`, no TypeScript), and Turbopack in dev mode (`next dev --turbopack`).
- **UI Library:** React `^19.0.0` & React DOM `^19.0.0`.
- **Styling:** Tailwind CSS (`^3.4.1`) with PostCSS (`^8`) and `selector`-based dark mode (`darkMode: 'selector'` in `tailwind.config.mjs`). Warm Editorial palette: `#F8F7F4` paper / `#141413` charcoal ink / `#3B5B84` slate accent.
- **Typography:** `Instrument_Serif` (`--font-serif`) + `Plus_Jakarta_Sans` (`--font-sans`) loaded via `next/font/google` in `app/layout.js`.
- **Animations & Icons:** `motion` (`^11.15.0`), Font Awesome (`@fortawesome/react-fontawesome`, `@fortawesome/free-brands-svg-icons`), `react-icons`, and `nextjs-toploader`.
- **Content / Data:** Static JSON files in `data/` (`about.json`, `awards.json`, `experience.json`, `site.json`, `skills.json`, `testimonials.json`, `work.json`).
- **Analytics & Forms:** `@next/third-parties` (`GoogleAnalytics`) and server-side Resend Email API (`app/api/contact/route.js`) for the contact form.

---

## 2. Main Application Entry Points
- **Root Layout:** `app/layout.js` — Configures `Instrument_Serif` + `Plus_Jakarta_Sans`, global CSS (`app/globals.css`), SEO metadata, OpenGraph/Twitter preview (`/og.jpg`), JSON-LD structured data for Himanshu Ramavat, `NextTopLoader`, `GoogleAnalytics`, and wraps all routes in `components/SiteShell.jsx` (`ThemeContext`, `Navbar`, `Footer`).
- **Route Pages (`app/`):**
  - `/` — `app/page.js` (`IntroAnimation` + `Header` asymmetric split hero & Selected Work preview)
  - `/about` — `app/about/page.js` (`About` + `Skills` technical summary)
  - `/experience` — `app/experience/page.js` (`Experience` + `Awards` + `Testimonials` marquee)
  - `/projects` — `app/projects/page.js` (`Work` 2-column grid with underline category tabs + case study index)
  - `/projects/[slug]` — `app/projects/[slug]/page.js` (8 static engineering case studies driven by `data/case-studies.js`)
  - `/contact` — `app/contact/page.js` (`Contact` with inquiry-type selector & direct links)
  - `/404` — `app/404/page.js` (`components/NotFoundView.jsx`, `noindex, nofollow`, canonical `/404`)
- **Special App Router Files:** `app/not-found.js` (`NotFoundView` returning direct HTTP 404), `app/404/page.js` (`noindex, nofollow`, canonical `/404`), `app/error.js`, `app/global-error.js`, `app/robots.js`, `app/sitemap.js`, `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`.
- **SEO & Analytics Helpers:** `lib/schema.js` (`Person`, `WebSite`, `ProfilePage`, `CollectionPage`, `ContactPage`, `CreativeWork`, `SoftwareSourceCode`, `BreadcrumbList`), `lib/metadata.js` (`buildMetadata`), `components/JsonLd.jsx` (`@graph` serializer), and `lib/analytics.js` (`sendGAEvent`).

---

## 3. Environment & Runtime Notes
- **Node.js Version Requirement:** Next.js `16.2.12` requires Node `>=20.9.0` (the default `v20.5.0` fails `next build`; use nvm Node `v22.23.2`).
- **Environment File (`.env.local`):** Copy `.env.example` to `.env.local` and set:
  - `RESEND_API_KEY` (plus optional `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`) for server-side contact form submissions via `app/api/contact/route.js`.
  - `NEXT_PUBLIC_SITE_URL` for production canonical/sitemap/robots URL (defaults to `https://himanshuramavat.in`).
  - Configured for Netlify deployment via `netlify.toml` (`NODE_VERSION = "22"`, `npm run build`).
  - Optional `NEXT_PUBLIC_SOCIAL_*` overrides and `NEXT_PUBLIC_GA_ID`.
- **Testimonials (`data/testimonials.json`):** Contains Himanshu's 3 LinkedIn recommendations (Khushi Rupera, Rohan Parmar, and Bhavesh Baraiya) rendered on `/experience` (`components/Testimonials.jsx`), with marquee loop/padding clones marked `aria-hidden="true"`.

---

## 4. Assets, Deployment & Repository
- **GitHub Repository:** `git@github.com:himanshuramavat/himanshu-portfolio.git` (default branch `master`).
- **Deployment Target:** Netlify via `netlify.toml` (`command = "npm run build"`, `publish = ".next"`, `NODE_VERSION = "22"`) for production domain `https://himanshuramavat.in`.
- **CI Workflow:** `.github/workflows/ci.yml` runs `npm ci`, `npm run lint`, and `npm run build` on Node `22` for pushes/PRs to `master`.
- **Documentation:** `README.md` covers local setup, environment variables, `data/*.json` content editing, and Netlify + custom domain setup. `docs/content-roadmap.md` documents 7 technical article briefs grounded in verified projects.
- **Active Assets:** `assets/headshot.jpg`, `public/Himanshu-Ramavat-CV.pdf`, `public/og.jpg` (`1200×630` OpenGraph card), `public/awards/employee-of-the-month.png`, `public/llms.txt`, and custom `"HR"` monogram icons (`app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`). Unused legacy template assets and `lottie-web` have been removed.

---

## 5. Verification Status
- **ESLint (`npm run lint`):** Passed with **0 errors** (2 pre-existing `import/no-anonymous-default-export` warnings in `eslint.config.mjs` and `tailwind.config.mjs`).
- **Production Build (`npm run build`, Node `v22.23.2`):** Passed cleanly, generating all 12 static routes (`/`, `/about`, `/experience`, `/projects`, `/contact`, `/_not-found`, `/robots.txt`, `/sitemap.xml`, icons).
- **Lighthouse & Performance (Chrome DevTools, local production build):** Scored **100** across Accessibility, Best Practices, SEO, and Agentic Browsing on `/`, `/about`, `/experience`, `/projects`, and `/contact`, with `/` LCP at `1,732 ms` (`CLS: 0.03`) and 0 console errors/warnings.
- **Live Production Verification (`https://himanshuramavat.in` on Netlify):** Verified HTTP `200` across `/`, `/about`, `/experience`, `/projects`, `/contact`, `/robots.txt`, `/sitemap.xml`, `/og.jpg`, and `/Himanshu-Ramavat-CV.pdf`, with **100/100/100/100** Lighthouse scores on `/` (52/52 passed) and `/contact` (33/33 passed) and 0 console errors/warnings.
- **Live GA4 Event Verification (`https://himanshuramavat.in`):** Verified `cv_download`, `github_click` (`profile` & `repository`), `linkedin_click`, `contact_click` (`navigation`), and `project_view` (`featured_card` & `project_link`) firing once per click into `window.dataLayer` and delivering HTTP `204` hits to `google-analytics.com/g/collect` (`G-BVNRZ6CTXR` via `GTM-NKD6ZXJD`) with 0 console errors/warnings. *(Email `mailto:`, phone `tel:`, and contact form `response.ok` triggers verified by code inspection.)*
