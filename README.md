# Himanshu Ramavat — Portfolio

Personal portfolio website for **Himanshu Ramavat** (PHP Developer · Laravel · Symfony · TYPO3 · AI & MCP), live at **[https://himanshuramavat.in](https://himanshuramavat.in)**.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19
- **Styling:** Tailwind CSS (`darkMode: 'selector'`), Warm Editorial palette (`#F8F7F4` / `#141413` / `#3B5B84`)
- **Typography:** `Instrument Serif` & `Plus Jakarta Sans` via `next/font/google`
- **Motion & Icons:** `motion`, `@fortawesome/react-fontawesome`, `react-icons`, `nextjs-toploader`
- **Forms & Analytics:** Web3Forms (`NEXT_PUBLIC_W3FORMS_ACCESS_KEY`) & Google Analytics (`@next/third-parties/google`)

## Local Development

> **Node.js requirement:** Next.js 16 requires Node.js `>= 20.9.0` (recommended: Node 22).

```bash
# Install dependencies
npm install

# Copy environment template and add your keys
cp .env.example .env.local

# Start development server at http://localhost:3000
npm run dev
```

Available scripts:
- `npm run dev` — Run local dev server with Turbopack
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## Environment Variables

Configure these in `.env.local` for local testing and in **Netlify → Site configuration → Environment variables** for production:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL (`https://himanshuramavat.in`) |
| `NEXT_PUBLIC_W3FORMS_ACCESS_KEY` | Web3Forms key for `/contact` form submissions |
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | Optional override for LinkedIn URL |
| `NEXT_PUBLIC_SOCIAL_GITHUB` | Optional override for GitHub URL |
| `NEXT_PUBLIC_SOCIAL_TWITTER` | Optional X / Twitter profile URL |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Google Search Console token |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics measurement ID |

## Content Management

All portfolio content lives in `data/`:
- `data/site.json` — Name, hero copy, navigation links, CV path, and contact info
- `data/about.json` — Bio, stats, education, and languages
- `data/experience.json` — Work timeline and role highlights
- `data/awards.json` — Awards and certifications
- `data/skills.json` — Categorized technical summary
- `data/work.json` — Projects, open-source work, tags, and category filters
- `data/testimonials.json` — LinkedIn recommendations displayed in the vertical marquee

Static assets:
- `assets/headshot.jpg` — Portrait image
- `public/Himanshu-Ramavat-CV.pdf` — Downloadable resume
- `public/og.jpg` — `1200×630` OpenGraph social card
- `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` — Site icons

## Deploying to Netlify (`https://himanshuramavat.in`)

This repository includes [netlify.toml](netlify.toml) pre-configured with `NODE_VERSION = "22"` and `npm run build`.

1. Push the repository to GitHub/GitLab.
2. In **Netlify**, click **Add new site → Import an existing project** and select the repo.
3. Confirm build settings (auto-detected from `netlify.toml` and Netlify's Next.js runtime):
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
4. Add your environment variables (at minimum `NEXT_PUBLIC_SITE_URL=https://himanshuramavat.in` and `NEXT_PUBLIC_W3FORMS_ACCESS_KEY`).
5. Under **Domain management → Production domains**, add `himanshuramavat.in` (and `www.himanshuramavat.in`), update your DNS records at your registrar as instructed by Netlify, and enable automatic HTTPS via Let's Encrypt.
