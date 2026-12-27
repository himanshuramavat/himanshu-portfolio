# Himanshu Ramavat — Portfolio

Personal portfolio website for **Himanshu Ramavat** (PHP Developer · Laravel · Symfony · TYPO3 · AI & MCP), live at **[https://himanshuramavat.in](https://himanshuramavat.in)**.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19
- **Styling:** Tailwind CSS (`darkMode: 'selector'`), Warm Editorial palette (`#F8F7F4` / `#141413` / `#3B5B84`)
- **Typography:** `Instrument Serif` & `Plus Jakarta Sans` via `next/font/google`
- **Motion & Icons:** `motion`, `@fortawesome/react-fontawesome`, `react-icons`, `nextjs-toploader`
- **Forms & Analytics:** Resend Email API (`RESEND_API_KEY`, server-side `/api/contact`) with 6-layer anti-abuse protection (including Cloudflare Turnstile), & Google Analytics (`@next/third-parties/google`)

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
| `RESEND_API_KEY` | Server-side Resend API key for `/api/contact` form submissions |
| `CONTACT_TO_EMAIL` | Destination inbox for contact inquiries (defaults to `himanshuramavat07@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Sender address (use verified domain e.g. `Portfolio <contact@himanshuramavat.in>`, or `onboarding@resend.dev` for testing) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key rendered on `/contact` (embedded at build time — redeploy after changing) |
| `TURNSTILE_SECRET_KEY` | Server-side Cloudflare Turnstile secret key verified by `/api/contact` |
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | Optional override for LinkedIn URL |
| `NEXT_PUBLIC_SOCIAL_GITHUB` | Optional override for GitHub URL |
| `NEXT_PUBLIC_SOCIAL_TWITTER` | Optional X / Twitter profile URL |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Google Search Console token |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics measurement ID |

## Contact Form Protection

`POST /api/contact` (`app/api/contact/route.js`) enforces 6 layers before calling Resend:
1. Strict `inquiry_type` allowlist (`lib/contact-constants.js`), length validation, and `16 KB` payload cap
2. Same-origin check (`Origin` / `Referer` must match `NEXT_PUBLIC_SITE_URL`)
3. Hidden honeypot (`botcheck`) and minimum form-fill timing check (`>= 2.5s`)
4. Best-effort per-IP sliding-window rate limit (`3` requests / `10 min` per warm instance)
5. Blocked reserved/scanner email domains (`example.com`, `test.com`, `invalid`, `localhost`, etc.)
6. Cloudflare Turnstile verification (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`)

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

