'use client'

import { motion } from 'framer-motion'
import { Package, GitPullRequest, Mic, FileText, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { ossItems, type OssItem } from '@/data/oss'

const typeIcon: Record<OssItem['type'], typeof Package> = {
  extension: Package,
  contribution: GitPullRequest,
  talk: Mic,
  article: FileText,
}

export function OpenSource() {
  return (
    <section id="open-source" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">Community</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">Open Source & Writing</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {ossItems.map((item, idx) => {
            const Icon = typeIcon[item.type]
            const isExternal = item.url?.startsWith('http')
            const Inner = (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="p-6 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all h-full flex gap-4"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                    {item.url && (
                      <ExternalLink size={14} className="text-muted-foreground flex-shrink-0 mt-0.5" />
                    )}
                  </div>
                  {item.meta && (
                    <p className="text-xs font-mono text-primary mb-2">{item.meta}</p>
                  )}
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )

            if (!item.url) {
              return <div key={item.id}>{Inner}</div>
            }

            return isExternal ? (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {Inner}
              </a>
            ) : (
              <Link key={item.id} href={item.url} className="block">
                {Inner}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
