import type { Metadata } from 'next'
import Link from 'next/link'
import { caseStudies } from '@/data/case-studies'

export const metadata: Metadata = {
  title: 'Case Studies — Himanshu Ramavat',
  description:
    'In-depth breakdowns of real projects: TYPO3 upgrades, AI integrations, and headless CMS builds.',
  openGraph: {
    title: 'Case Studies — Himanshu Ramavat',
    description: 'In-depth project breakdowns by Himanshu Ramavat.',
    url: 'https://himanshuramavat.in/case-studies',
  },
}

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="font-mono text-xs text-primary tracking-widest uppercase">
            Deep dives
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">Case Studies</h1>
          <p className="mt-3 text-muted-foreground">
            How I approach real problems — challenge, solution, outcome.
          </p>
        </div>

        <div className="space-y-6">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="group block rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2 py-0.5 rounded bg-accent text-accent-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {cs.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{cs.summary}</p>
                </div>
                <time className="flex-shrink-0 font-mono text-xs text-muted-foreground pt-1">
                  {new Date(cs.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                  })}
                </time>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
