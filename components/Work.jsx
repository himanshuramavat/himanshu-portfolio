'use client'
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { workData, CATEGORIES, BADGE_LABELS, LINK_META, WORK_HEADING, WORK_SUBTITLE } from './work-data'
import { trackGithubClick, trackProjectView } from '@/lib/analytics'

const Work = () => {
  const [active, setActive] = useState('All')
  const [highlightedSlug, setHighlightedSlug] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const slug = params.get('project')
    if (!slug) return

    const frame = requestAnimationFrame(() => {
      setHighlightedSlug(slug)
      document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const filtered =
    active === 'All' ? workData : workData.filter((w) => w.categories?.includes(active))

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-10 sm:py-14">
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-serif text-4xl sm:text-5xl tracking-tight text-ink dark:text-[#F3F2EE]">
          {WORK_HEADING}
        </h1>
        <p className="text-base text-stoneMuted dark:text-[#A8A29E] mt-2 max-w-2xl">
          {WORK_SUBTITLE}
        </p>
      </motion.div>

      {/* Flat underline filter tabs */}
      <div className="flex flex-wrap gap-6 mt-8 mb-8 border-b border-hairline dark:border-[#262624]">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`pb-3 text-sm transition-colors -mb-px border-b-2 ${
              active === cat
                ? 'text-ink dark:text-[#F3F2EE] font-medium border-slateAccent dark:border-[#6C8EBA]'
                : 'text-stoneMuted hover:text-ink dark:text-[#A8A29E] dark:hover:text-[#F3F2EE] border-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 2-Column Editorial Card Grid */}
      <motion.div layout className="grid md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.title}
              id={project.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className={`flex flex-col justify-between p-6 rounded-2xl border bg-white/60 dark:bg-darkHover transition-colors ${
                highlightedSlug === project.slug
                  ? 'border-slateAccent dark:border-[#6C8EBA]'
                  : 'border-hairline dark:border-[#262624] hover:border-stoneMuted/50 dark:hover:border-[#3A3A36]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((c) => (
                      <span
                        key={c}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-md border border-hairline dark:border-[#262624] text-stoneMuted dark:text-[#A8A29E]"
                      >
                        {BADGE_LABELS[c] || c}
                      </span>
                    ))}
                  </div>

                  {/* Action links */}
                  <div className="flex items-center gap-2.5 text-sm text-stoneMuted dark:text-[#A8A29E] shrink-0">
                    {Object.entries(LINK_META).map(([key, { icon: Icon, label }]) =>
                      project.links?.[key] ? (
                        <a
                          key={key}
                          href={project.links[key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          title={label}
                          onClick={() => {
                            if (key === 'github') {
                              trackGithubClick({
                                linkUrl: project.links[key],
                                linkType: 'repository',
                                sourcePage: '/projects',
                              })
                            } else {
                              trackProjectView({
                                projectName: project.title,
                                projectCategory: project.categories?.[0],
                                engagementType: 'project_link',
                                sourcePage: '/projects',
                              })
                            }
                          }}
                          className="p-1.5 -m-1.5 hover:text-ink dark:hover:text-[#F3F2EE] transition-colors"
                        >
                          <Icon aria-hidden="true" />
                        </a>
                      ) : null
                    )}
                  </div>
                </div>

                <h2 className="mt-4 text-lg font-medium text-ink dark:text-[#F3F2EE]">
                  {project.title}
                </h2>

                <p className="mt-2 text-sm text-stoneMuted dark:text-[#D6D3CD] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-hairline dark:border-[#262624]">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded border border-hairline dark:border-[#262624] text-stoneMuted dark:text-[#A8A29E]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="text-center text-stoneMuted dark:text-[#A8A29E] mt-10">
          Nothing here yet.
        </p>
      )}
    </section>
  )
}

export default Work
