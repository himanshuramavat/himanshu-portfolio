# Himanshu Ramavat — Portfolio Redesign Plan

## Live Site
- Current: https://himanshuramavat.in/
- Host: Netlify

---

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + shadcn/ui |
| Animations | Framer Motion |
| Dark/Light mode | next-themes (system default, manual toggle) |
| Blog CMS | Hashnode (headless API) |
| Contact Form | Netlify Forms |
| Icons | Lucide React |
| Fonts | Inter (body) + JetBrains Mono (code labels) |
| Accent Color | Indigo `#6366F1` |
| Deploy | Netlify (same as current) |

---

## Site Sections (Page Order)

### 1. Hero
- Full name: **Himanshu Ramavat**
- Title: **TYPO3 & PHP Developer**
- One-line tagline (to be written)
- Two CTAs: `View My Work` → #projects | `Hire Me` → #contact
- Subtle animated background (indigo gradient mesh or soft grid — no terminal style)
- Smooth entrance animation via Framer Motion

### 2. About
- Photo: `https://himanshu-ramavat.netlify.app/images/Himanshu_Ramavat_Award.jpg`
- Short bio (based on resume summary)
- Downloadable CV button (PDF link)
- Quick stats: Years of experience, Projects, Awards

### 3. Skills
- Grouped display (icon + label, code-font):
  - **Backend:** PHP, TYPO3 CMS, MySQL
  - **Frontend:** HTML, CSS, JavaScript, React JS
  - **DevOps & Tools:** Docker, Git, GitHub, GitLab, Bitbucket, Ubuntu
  - **CMS:** TYPO3, WordPress (Beginner)
  - **Other:** Python (Beginner), DevOps CI/CD (Beginner)

### 4. Experience
- Vertical timeline component
- **NITSAN: TYPO3 Agency** — Sep 2022 – Present
  - Started as intern → Junior TYPO3 Developer → TYPO3 Developer
  - PHP MVC web apps
  - Custom TYPO3 extensions (frontend plugins + backend modules)
  - TYPO3 upgrade projects
  - Fluid template engine
  - API integrations: OpenAI, Gemini, Claude
  - Premium product development

### 5. Projects
- 10 project cards
- Filter by tag: `PHP` | `TYPO3` | `React` | `Full-Stack` | `API`
- Each card: title, description, tech stack tags, Live URL button (if available), GitHub button (if available)
- Projects to be filled in (Himanshu to provide list)

### 6. Awards & Certifications
- **Shining Star of the Year 2025**
- **Employee of the Month** — February 2024
- **Brilliant Beginner Award** — December 2023
- **PHP and MySQL Basic** — Great Learning (certification)
- **Introduction to DevOps** — Great Learning (certification)

### 7. Case Studies
- 2–3 in-depth write-ups of selected projects
- Route: `/case-studies/[slug]`
- Sourced from Hashnode OR MDX files
- Structure per case study: Problem → Approach → Tech Used → Outcome

### 8. Blog
- Route: `/blog` and `/blog/[slug]`
- Powered by **Hashnode headless API**
- Himanshu writes in Hashnode editor → auto-appears on site
- Tag filtering on blog listing page

### 9. Contact
- Netlify Form (no backend needed)
- Fields: Name, Email, Subject, Message
- Social links: LinkedIn, GitHub, Email
- Contact email: himanshuramavat07@gmail.com

### 10. Footer
- Name + tagline
- Nav links
- Social icons
- "Built with Next.js" credit

---

## Pages & Routes

```
/                        → Home (all sections)
/blog                    → Blog listing
/blog/[slug]             → Blog post (Hashnode)
/case-studies            → Case studies listing
/case-studies/[slug]     → Individual case study
```

---

## Design System

### Colors
```
Accent:        #6366F1  (Indigo)
Accent hover:  #4F46E5
Dark bg:       #0F0F0F
Dark surface:  #1A1A1A
Light bg:      #FFFFFF
Light surface: #F9FAFB
Text dark:     #E5E7EB
Text light:    #111827
Muted:         #6B7280
```

### Typography
```
Body:    Inter (Google Fonts)
Code:    JetBrains Mono (skill labels, tech tags)
```

### Animation Rules
- Entrance only — no looping animations
- Scroll-triggered via Framer Motion `whileInView`
- Stagger children on lists (projects, skills)
- Page transitions: fade only
- Hero: subtle gradient mesh movement

---

## Personal Info (from Resume)

| Field | Value |
|-------|-------|
| Full Name | Himanshu Ramavat |
| Email | himanshuramavat07@gmail.com |
| Phone | +91 9104621156 |
| LinkedIn | https://www.linkedin.com/in/himanshu-ramavat |
| GitHub | https://github.com/himanshuramavat |
| Education | B.E Information Technology, GTU (2019–2023), CGPA 8.35 |
| Current Role | TYPO3 Developer @ NITSAN Agency (Sep 2022 – Present) |
| Languages | English, Hindi, Gujarati |

---

## Development Phases

### Phase 1 — Setup
- [ ] Init Next.js 14 project with App Router
- [ ] Configure Tailwind CSS + shadcn/ui
- [ ] Set up next-themes (dark/light toggle)
- [ ] Configure Framer Motion
- [ ] Set up folder structure
- [ ] Deploy empty project to Netlify (connect domain)

### Phase 2 — Core Sections
- [ ] Layout: Navbar (with dark/light toggle) + Footer
- [ ] Hero section
- [ ] About section
- [ ] Skills section
- [ ] Experience timeline
- [ ] Awards & Certifications section

### Phase 3 — Projects
- [ ] Collect all 10 project details (Himanshu to provide)
- [ ] Project card component
- [ ] Tag filter system
- [ ] Projects section

### Phase 4 — Blog & Case Studies
- [ ] Set up Hashnode headless API integration
- [ ] Blog listing page `/blog`
- [ ] Blog post page `/blog/[slug]`
- [ ] Case studies listing `/case-studies`
- [ ] Case study detail `/case-studies/[slug]`

### Phase 5 — Contact & Forms
- [ ] Contact section with Netlify Form
- [ ] Form validation
- [ ] Success/error states

### Phase 6 — Polish
- [ ] SEO: meta tags, Open Graph, sitemap, robots.txt
- [ ] Performance audit (Lighthouse)
- [ ] Mobile responsiveness check (all breakpoints)
- [ ] Accessibility check
- [ ] Cross-browser test

### Phase 7 — Launch
- [ ] Final content review with Himanshu
- [ ] Connect himanshuramavat.in domain on Netlify
- [ ] Go live

---

## Pending Info Needed from Himanshu

- [ ] 10 project details: name, description, tech stack, live URL (if any), GitHub URL (if any)
- [ ] Final bio paragraph (can draft from resume, needs approval)
- [ ] CV/Resume PDF file (for download button)
- [ ] Tagline for Hero section
- [ ] Any case study projects to write up (recommend picking 2–3 from the 10)
- [ ] Hashnode account setup (for blog)

---

## Project Structure (planned)

```
/
├── app/
│   ├── layout.tsx
│   ├── page.tsx               ← Home
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   └── case-studies/
│       ├── page.tsx
│       └── [slug]/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Awards.tsx
│   │   └── Contact.tsx
│   └── ui/                    ← shadcn/ui components
├── lib/
│   ├── hashnode.ts            ← Hashnode API client
│   └── utils.ts
├── data/
│   ├── projects.ts            ← 10 project entries
│   └── skills.ts
├── public/
│   └── resume.pdf
└── styles/
    └── globals.css
```
