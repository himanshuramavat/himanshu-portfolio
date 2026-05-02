'use client'

import { useState } from 'react'
import { Link2, Check } from 'lucide-react'
import { LinkedinIcon, TwitterIcon } from '@/components/icons'

type Props = {
  url: string
  title: string
  hashnodeUrl: string
}

export function ShareButtons({ url, title, hashnodeUrl }: Props) {
  const [copied, setCopied] = useState(false)

  function copyLink() {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`

  return (
    <div className="mt-12 pt-8 border-t border-border">
      <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
        Share this post
      </p>
      <div className="flex flex-wrap items-center gap-3">
        {/* Twitter */}
        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          <TwitterIcon size={15} />
          Share on X
        </a>

        {/* LinkedIn */}
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          <LinkedinIcon size={15} />
          Share on LinkedIn
        </a>

        {/* Read on Hashnode */}
        <a
          href={hashnodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary/10 border border-primary/30 text-sm text-primary hover:bg-primary/20 transition-colors"
        >
          <HashnodeIcon />
          Read on Hashnode
        </a>

        {/* Copy link */}
        <button
          onClick={copyLink}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
        >
          {copied ? <Check size={15} className="text-green-500" /> : <Link2 size={15} />}
          {copied ? 'Copied!' : 'Copy link'}
        </button>
      </div>
    </div>
  )
}

function HashnodeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 337 337" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M168.5 0C75.396 0 0 75.396 0 168.5S75.396 337 168.5 337 337 261.604 337 168.5 261.604 0 168.5 0zm-7.565 96.526a76.368 76.368 0 1 1 0 152.736 76.368 76.368 0 0 1 0-152.736zm0 0"
      />
    </svg>
  )
}
