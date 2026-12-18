'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'motion/react'
import { FaQuoteLeft } from 'react-icons/fa'
import testimonials from '@/data/testimonials.json'
import { trackLinkedinClick } from '@/lib/analytics'

const LINKEDIN_URL = process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || 'https://www.linkedin.com/in/himanshu-ramavat'

// Seconds of vertical scroll per testimonial card.
const SECONDS_PER_CARD = 10

const Card = ({ t, isDuplicate = false, sourcePage }) => (
  <article className="h-full rounded-2xl border border-hairline dark:border-[#262624] border-l-2 border-l-slateAccent dark:border-l-[#6C8EBA] bg-white/60 dark:bg-darkHover p-6 transition-colors duration-200 hover:border-stoneMuted/50 dark:hover:border-[#3A3A36]">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        {t.url ? (
          <a
            href={t.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isDuplicate ? -1 : undefined}
            onClick={() => trackLinkedinClick({ linkUrl: t.url, sourcePage })}
            className="font-medium text-ink dark:text-[#F3F2EE] leading-snug hover:underline underline-offset-4"
          >
            {t.name}
          </a>
        ) : (
          <p className="font-medium text-ink dark:text-[#F3F2EE] leading-snug">{t.name}</p>
        )}
        {t.position && (
          <p className="text-xs text-stoneMuted dark:text-[#A8A29E] mt-0.5">{t.position}</p>
        )}
      </div>
      <FaQuoteLeft className="text-lg text-slateAccent/35 dark:text-[#6C8EBA]/40 shrink-0 mt-0.5" aria-hidden="true" />
    </div>
    <p className="mt-4 text-sm text-stoneMuted dark:text-[#D6D3CD] leading-relaxed whitespace-pre-line">
      {t.content}
    </p>
  </article>
)

const Testimonials = () => {
  const pathname = usePathname()

  if (!testimonials || testimonials.length === 0) return null

  const gridColsClass =
    testimonials.length === 1
      ? 'grid-cols-1'
      : testimonials.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'

  const duration = Math.max(24, testimonials.length * SECONDS_PER_CARD)

  return (
    <section id="testimonials" className="w-full max-w-5xl mx-auto px-6 py-10 sm:py-14 scroll-mt-20">
      <div className="pt-10 border-t border-hairline dark:border-[#262624]">
        <motion.h2
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="font-serif text-3xl sm:text-4xl leading-[1.2] sm:leading-[1.2] text-ink dark:text-[#F3F2EE]"
        >
          Testimonials
        </motion.h2>
        <p className="text-xs text-stoneMuted dark:text-[#A8A29E] mt-2">
          These are taken from my LinkedIn recommendations. You can verify them on my{' '}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLinkedinClick({ linkUrl: LINKEDIN_URL, sourcePage: pathname })}
            className="underline underline-offset-2 hover:text-ink dark:hover:text-[#F3F2EE]"
          >
            LinkedIn profile
          </a>
          . Hover to pause.
        </p>

        {/* Fixed-height fade viewport with pure CSS responsive grid + seamless loop clone */}
        <div
          className="marquee-col relative mt-8 w-full h-[460px] sm:h-[520px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
        >
          <div className="marquee-track" style={{ '--marquee-duration': `${duration}s` }}>
            <div className={`grid ${gridColsClass} gap-4 pb-4`}>
              {testimonials.map((t, i) => (
                <Card key={`a-${i}`} t={t} sourcePage={pathname} />
              ))}
            </div>
            {/* Visual loop clone: identical height via pb-4 + gap-4, hidden from assistive tech */}
            <div aria-hidden="true" className={`grid ${gridColsClass} gap-4 pb-4`}>
              {testimonials.map((t, i) => (
                <Card key={`b-${i}`} t={t} isDuplicate sourcePage={pathname} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
