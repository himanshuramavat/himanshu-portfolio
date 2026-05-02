import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getPosts } from '@/lib/hashnode'

export const metadata: Metadata = {
  title: 'Blog — Himanshu Ramavat',
  description: 'Articles on TYPO3, PHP, and web development by Himanshu Ramavat.',
  openGraph: {
    title: 'Blog — Himanshu Ramavat',
    description: 'Articles on TYPO3, PHP, and web development.',
    url: 'https://himanshuramavat.in/blog',
  },
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="font-mono text-xs text-primary tracking-widest uppercase">Writing</span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">Blog</h1>
          <p className="mt-3 text-muted-foreground">
            Thoughts on TYPO3, PHP, and the web.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg font-medium">No posts yet.</p>
            <p className="mt-2 text-sm">
              Set the <code className="font-mono text-primary">HASHNODE_HOST</code> environment
              variable to connect your Hashnode blog.
            </p>
          </div>
        ) : (
          <ul className="space-y-8">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex gap-6 items-start"
                >
                  {post.coverImage && (
                    <div className="relative w-32 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-border">
                      <Image
                        src={post.coverImage.url}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <time className="font-mono text-xs text-muted-foreground">
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                    <h2 className="mt-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{post.brief}</p>
                    {post.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {post.tags.map((t) => (
                          <span
                            key={t.name}
                            className="font-mono text-xs px-2 py-0.5 rounded bg-accent text-accent-foreground"
                          >
                            {t.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
