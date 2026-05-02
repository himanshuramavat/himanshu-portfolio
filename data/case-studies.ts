export type CaseStudy = {
  slug: string
  title: string
  summary: string
  challenge: string
  solution: string
  outcome: string
  tags: string[]
  date: string
  featured: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'typo3-upgrade-v9-to-v12',
    title: 'TYPO3 v9 → v12 Upgrade at Scale',
    summary:
      'Migrated 20+ client sites from TYPO3 v9 to v12 in under 3 months with zero production downtime.',
    challenge:
      'Each site used a different mix of third-party extensions, custom TCA configurations, and legacy TypoScript that had accumulated over 5+ years. Upgrading manually was error-prone and slow.',
    solution:
      'Built an internal CLI audit tool in PHP that scanned TCA, TypoScript, and Composer dependencies for breaking changes. Created an automated compatibility report and a staged migration runbook. Used feature flags and parallel environments to validate each site before cutover.',
    outcome:
      '20+ sites migrated. Average migration time dropped from 3 days to under 8 hours per site. Zero rollbacks in production.',
    tags: ['TYPO3', 'PHP', 'DevOps'],
    date: '2024-06-01',
    featured: true,
  },
  {
    slug: 'ai-content-generation-integration',
    title: 'AI Content Generation inside TYPO3',
    summary:
      'Integrated OpenAI and Gemini APIs into a TYPO3 backend module, letting editors auto-generate SEO content without leaving the CMS.',
    challenge:
      'Editors were spending 2–3 hours per page writing meta descriptions, alt text, and social copy by hand. The existing content workflow had no AI touchpoints.',
    solution:
      'Built a TYPO3 backend module with a React-powered UI. On save, the module calls an internal PHP proxy that routes to OpenAI or Gemini based on content type. Added a review & accept step so editors retain full control.',
    outcome:
      'Per-page content production time cut by ~70%. Adopted by 5 client sites within the first month of rollout.',
    tags: ['TYPO3', 'PHP', 'API', 'React'],
    date: '2025-01-15',
    featured: true,
  },
  {
    slug: 'headless-typo3-react-frontend',
    title: 'Headless TYPO3 with React Frontend',
    summary:
      'Decoupled a monolithic TYPO3 site into a headless backend + React SPA, improving page load time by 60%.',
    challenge:
      'A content-heavy marketing site was suffering from slow server-side rendering. The client wanted a modern, fast frontend while keeping their editorial team in TYPO3.',
    solution:
      'Exposed TYPO3 content via the EXT:headless extension and a custom JSON API layer. Built a React frontend with Next.js static generation and ISR. Set up a Netlify CDN in front of both layers.',
    outcome:
      'LCP dropped from 4.2 s to 1.7 s. Editor workflow unchanged. Netlify build pipeline replaced a manual FTP deploy process.',
    tags: ['TYPO3', 'PHP', 'React', 'Full-Stack'],
    date: '2025-03-10',
    featured: false,
  },
]
