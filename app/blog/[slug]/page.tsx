import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { getPost, getPostSlugs } from '@/lib/hashnode'
import { ShareButtons } from '@/components/blog/ShareButtons'

type Props = { params: Promise<{ slug: string }> }

function readingTime(html: string): number {
  const text = html.replace(/<[^>]+>/g, '')
  const words = text.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}

  const title = post.seo?.title ?? post.title
  const description = post.seo?.description ?? post.brief

  return {
    title: `${title} — Himanshu Ramavat`,
    description,
    openGraph: {
      title,
      description,
      url: `https://himanshuramavat.in/blog/${slug}`,
      images: post.coverImage ? [{ url: post.coverImage.url }] : [],
    },
  }
}

export async function generateStaticParams() {
  const slugs = await getPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const mins = readingTime(post.content.html)

  return (
    <div className="min-h-screen bg-background pt-20 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-10 mt-4"
        >
          <ArrowLeft size={14} />
          All posts
        </Link>

        {/* Cover image */}
        {post.coverImage && (
          <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden border border-border mb-10">
            <Image
              src={post.coverImage.url}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        )}

        {/* Header */}
        <header className="mb-10 pb-8 border-b border-border">
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {post.tags.map((t) => (
                <span
                  key={t.name}
                  className="font-mono text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                >
                  {t.name}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground font-mono">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {mins} min read
            </span>
          </div>

          {post.brief && (
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed border-l-2 border-primary/40 pl-4">
              {post.brief}
            </p>
          )}
        </header>

        {/* Article body */}
        <article
          className="
            prose prose-neutral dark:prose-invert max-w-none
            prose-headings:font-bold prose-headings:text-foreground prose-headings:tracking-tight
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-foreground/80 prose-p:leading-relaxed
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-strong:text-foreground prose-strong:font-semibold
            prose-em:text-foreground/70
            prose-code:text-primary prose-code:bg-primary/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
            prose-pre:bg-card prose-pre:border prose-pre:border-border prose-pre:rounded-xl
            prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground prose-blockquote:not-italic
            prose-ul:text-foreground/80 prose-ol:text-foreground/80
            prose-li:marker:text-primary
            prose-hr:border-border prose-hr:my-8
            prose-img:rounded-xl prose-img:border prose-img:border-border
          "
          dangerouslySetInnerHTML={{ __html: post.content.html }}
        />

        <ShareButtons
          url={`https://himanshuramavat.in/blog/${slug}`}
          title={post.title}
          hashnodeUrl={post.url}
        />

        {/* Footer nav */}
        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:opacity-80 transition-opacity"
          >
            <ArrowLeft size={14} />
            Back to blog
          </Link>
        </div>
      </div>
    </div>
  )
}
