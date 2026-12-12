# Project Analysis & Agent Guide — Himanshu Ramavat Portfolio

## 1. Technology Stack
- **Framework:** Next.js (`^16.2.12`) using the App Router (`app/`), JavaScript (`.js` / `.jsx`, no TypeScript), and Turbopack in dev mode (`next dev --turbopack`).
- **UI Library:** React `^19.0.0` & React DOM `^19.0.0`.
- **Styling:** Tailwind CSS (`^3.4.1`) with PostCSS (`^8`) and `selector`-based dark mode (`darkMode: 'selector'` in `tailwind.config.mjs`). Warm Editorial palette: `#F8F7F4` paper / `#141413` charcoal ink / `#3B5B84` slate accent.
- **Typography:** `Instrument_Serif` (`--font-serif`) + `Plus_Jakarta_Sans` (`--font-sans`) loaded via `next/font/google` in `app/layout.js`.
- **Animations & Icons:** `motion` (`^11.15.0`), Font Awesome (`@fortawesome/react-fontawesome`, `@fortawesome/free-brands-svg-icons`), `react-icons`, and `nextjs-toploader`.
- **Content / Data:** Static JSON files in `data/` (`about.json`, `awards.json`, `experience.json`, `site.json`, `skills.json`, `testimonials.json`, `work.json`).
- **Analytics & Forms:** `@next/third-parties` (`GoogleAnalytics`) and Web3Forms (`https://api.w3forms.com/submit`) for the contact form.

---

## 2. Main Application Entry Points
- **Root Layout:** `app/layout.js` — Configures `Instrument_Serif` + `Plus_Jakarta_Sans`, global CSS (`app/globals.css`), SEO metadata, OpenGraph/Twitter preview (`/og.jpg`), JSON-LD structured data for Himanshu Ramavat, `NextTopLoader`, `GoogleAnalytics`, and wraps all routes in `components/SiteShell.jsx` (`ThemeContext`, `Navbar`, `Footer`).
- **Route Pages (`app/`):**
  - `/` — `app/page.js` (`IntroAnimation` + `Header` asymmetric split hero & Selected Work preview)
  - `/about` — `app/about/page.js` (`About` + `Skills` technical summary)
  - `/experience` — `app/experience/page.js` (`Experience` + `Awards` + `Testimonials` marquee)
  - `/projects` — `app/projects/page.js` (`Work` 2-column grid with underline category tabs)
  - `/contact` — `app/contact/page.js` (`Contact` + `Testimonials` marquee)
- **Special App Router Files:** `app/loading.js`, `app/not-found.js`, `app/error.js`, `app/global-error.js`, `app/robots.js`, `app/sitemap.js`, `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`.

---

## 3. Environment & Runtime Notes
- **Node.js Version Requirement:** Next.js `16.2.12` requires Node `>=20.9.0` (the default `v20.5.0` fails `next build`; use nvm Node `v22.23.2`).
- **Environment File (`.env.local`):** Copy `.env.example` to `.env.local` and set:
  - `NEXT_PUBLIC_W3FORMS_ACCESS_KEY` for contact form submissions.
  - `NEXT_PUBLIC_SITE_URL` for production canonical/sitemap/robots URL (defaults to `https://himanshuramavat.in`).
  - Configured for Netlify deployment via `netlify.toml` (`NODE_VERSION = "22"`, `npm run build`).
  - Optional `NEXT_PUBLIC_SOCIAL_*` overrides and `NEXT_PUBLIC_GA_ID`.
- **Testimonials (`data/testimonials.json`):** Populated with 6 sample placeholder cards for the 3-column infinite vertical marquee (`components/Testimonials.jsx`). Replace them with real LinkedIn recommendations (`name`, `position`, `url`, `content`).
