import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { caseStudies } from '@/data/case-studies'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cs = caseStudies.find((c) => c.slug === slug)
  if (!cs) return {}

  return {
    title: `${cs.title} — Himanshu Ramavat`,
    description: cs.summary,
    openGraph: {
      title: cs.title,
      description: cs.summary,
      url: `https://himanshuramavat.in/case-studies/${slug}`,
    },
  }
}

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }))
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const cs = caseStudies.find((c) => c.slug === slug)
  if (!cs) notFound()

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          All case studies
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {cs.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-2 py-0.5 rounded bg-accent text-accent-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">{cs.title}</h1>
          <time className="mt-3 block font-mono text-sm text-muted-foreground">
            {new Date(cs.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
            })}
          </time>
          <p className="mt-4 text-lg text-muted-foreground">{cs.summary}</p>
        </header>

        <div className="space-y-8">
          <Section label="Challenge" body={cs.challenge} />
          <Section label="Solution" body={cs.solution} />
          <Section label="Outcome" body={cs.outcome} />
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:opacity-80 transition-opacity"
          >
            <ArrowLeft size={14} />
            Back to case studies
          </Link>
        </div>
      </div>
    </div>
  )
}

function Section({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <h2 className="text-xs font-mono font-semibold text-primary tracking-widest uppercase mb-3">
        {label}
      </h2>
      <p className="text-foreground leading-relaxed">{body}</p>
    </div>
  )
}
