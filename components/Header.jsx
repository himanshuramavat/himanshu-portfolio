'use client'
import { assets } from '@/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { motion } from 'motion/react'
import { FiArrowRight, FiDownload } from 'react-icons/fi'
import site from '@/data/site.json'
import work from '@/data/work.json'
import { trackContactClick, trackCvDownload, trackProjectView } from '@/lib/analytics'

const featuredWork = work.items.filter((item) => item.featured).slice(0, 3)

const Header = ({ caseStudies = [], primaryCaseStudyByWorkSlug = {} }) => {
  const { hero } = site

  return (
    <div className="pt-24 sm:pt-28 pb-10 max-w-5xl mx-auto px-6">
      {/* Asymmetric Split Editorial Hero */}
      <section className="grid md:grid-cols-[1.35fr_0.85fr] gap-10 md:gap-12 items-center py-6 sm:py-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 text-sm text-stoneMuted dark:text-[#A8A29E] mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-slateAccent dark:bg-[#6C8EBA]" aria-hidden="true" />
            <span>{hero.greeting}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.2] sm:leading-[1.2] lg:leading-[1.18] tracking-[-0.01em] text-ink dark:text-[#F3F2EE]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-5 text-base sm:text-lg text-stoneMuted dark:text-[#A8A29E] max-w-xl leading-relaxed"
          >
            {hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-wrap items-center gap-3 mt-8"
          >
            <Link
              href="/contact"
              onClick={() => trackContactClick({ contactType: 'cta', sourcePage: '/' })}
              className="px-6 py-2.5 rounded-lg text-sm font-medium bg-ink text-paper hover:bg-ink/90 dark:bg-[#F3F2EE] dark:text-darkTheme dark:hover:bg-white inline-flex items-center gap-2 transition-colors"
            >
              {hero.contactLabel} <FiArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={hero.cvUrl}
              download
              onClick={() =>
                trackCvDownload({
                  fileName: hero.cvUrl.split('/').pop(),
                  fileType: 'pdf',
                  sourcePage: '/',
                })
              }
              className="px-6 py-2.5 rounded-lg text-sm font-medium border border-hairline dark:border-[#262624] text-ink dark:text-[#F3F2EE] hover:border-stoneMuted dark:hover:border-[#57534E] inline-flex items-center gap-2 transition-colors"
            >
              {hero.cvLabel} <FiDownload className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        <div className="w-full max-w-[280px] sm:max-w-[320px] mx-auto md:ml-auto md:mr-0">
          <div className="aspect-[4/4.4] rounded-2xl overflow-hidden border border-hairline dark:border-[#262624] bg-lightHover dark:bg-darkHover">
            <Image
              src={assets.headshot}
              alt="Himanshu Ramavat – PHP and TYPO3 Backend Developer"
              preload
              fetchPriority="high"
              sizes="(max-width: 639px) 280px, 320px"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Scannable Selected Work Preview */}
      <section className="mt-10 pt-10 border-t border-hairline dark:border-[#262624]">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink dark:text-[#F3F2EE]">
            Selected Work
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-slateAccent dark:text-[#6C8EBA] hover:underline underline-offset-4 inline-flex items-center gap-1.5"
          >
            View all work <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-hairline dark:divide-[#262624] border-y border-hairline dark:border-[#262624]">
          {featuredWork.map((item) => {
            const targetHref =
              primaryCaseStudyByWorkSlug[item.slug] ||
              `/projects?project=${encodeURIComponent(item.slug)}`
            return (
              <Link
                key={item.slug}
                href={targetHref}
                onClick={() =>
                  trackProjectView({
                    projectName: item.title,
                    projectCategory: item.categories?.[0],
                    engagementType: 'featured_card',
                    sourcePage: '/',
                  })
                }
                className="group py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors hover:bg-lightHover/50 dark:hover:bg-darkHover/60 px-2 -mx-2 rounded-lg"
              >
                <div className="min-w-0">
                  <h3 className="font-medium text-ink dark:text-[#F3F2EE] group-hover:text-slateAccent dark:group-hover:text-[#6C8EBA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stoneMuted dark:text-[#A8A29E] line-clamp-1 mt-0.5">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 text-xs text-stoneMuted dark:text-[#A8A29E]">
                  <span>{item.tags.slice(0, 3).join(' / ')}</span>
                  <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>

        {/* Compact index linking all 8 case studies directly from the homepage */}
        <div className="mt-6 pt-5 border-b border-hairline dark:border-[#262624] pb-6">
          <h3 className="text-xs uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E] font-medium mb-3">
            Case Studies
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-3 text-sm">
            {caseStudies.map((study) => (
              <li key={study.slug} className="min-w-0">
                <Link
                  href={`/projects/${study.slug}`}
                  onClick={() =>
                    trackProjectView({
                      projectName: study.title,
                      projectCategory: study.category,
                      engagementType: 'homepage_case_study',
                      sourcePage: '/',
                    })
                  }
                  className="flex items-start gap-2 min-w-0 leading-snug text-ink dark:text-[#F3F2EE] hover:text-slateAccent dark:hover:text-[#6C8EBA] transition-colors py-0.5"
                >
                  <span className="w-1 h-1 rounded-full bg-slateAccent/70 dark:bg-[#6C8EBA]/70 shrink-0 mt-[0.55em]" aria-hidden="true" />
                  <span className="min-w-0">{study.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-stoneMuted dark:text-[#A8A29E]">
          <span>Explore background, experience, and backend engineering stack:</span>
          <div className="flex flex-wrap gap-5">
            <Link
              href="/about"
              className="text-ink dark:text-[#F3F2EE] hover:text-slateAccent dark:hover:text-[#6C8EBA] underline underline-offset-4 decoration-hairline transition-colors"
            >
              About & Skills
            </Link>
            <Link
              href="/experience"
              className="text-ink dark:text-[#F3F2EE] hover:text-slateAccent dark:hover:text-[#6C8EBA] underline underline-offset-4 decoration-hairline transition-colors"
            >
              Experience at NITSAN
            </Link>
            <Link
              href="/contact"
              className="text-ink dark:text-[#F3F2EE] hover:text-slateAccent dark:hover:text-[#6C8EBA] underline underline-offset-4 decoration-hairline transition-colors"
            >
              Contact & Inquiries
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Header
