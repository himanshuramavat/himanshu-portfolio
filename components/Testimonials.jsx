'use client'
import React, { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'motion/react'
import { FaQuoteLeft } from 'react-icons/fa'
import testimonials from '@/data/testimonials.json'
import { trackLinkedinClick } from '@/lib/analytics'

const LINKEDIN_URL = process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || 'https://www.linkedin.com/in/himanshu-ramavat'

// Testimonial content is managed in /data/testimonials.json (fields: name,
// position, url, content).
//
// Layout: responsive 3/2/1 columns of an infinite bottom-to-top marquee.
// Motion itself lives in app/globals.css (@keyframes marquee-up).

const COLUMNS_LG = 3
const COLUMNS_SM = 2
const COLUMNS_XS = 1

// Seconds of travel per card. Higher = slower scroll.
const SECONDS_PER_CARD = 12

const Card = ({ t, isDuplicate = false, sourcePage }) => (
  // mb-4 must be on EVERY card (no space-y / gap) so both halves of the
  // duplicated track are exactly the same height — see globals.css.
  <div className="mb-4 rounded-2xl border border-hairline dark:border-[#262624] border-l-2 border-l-slateAccent dark:border-l-[#6C8EBA] bg-white/60 dark:bg-darkHover p-6 transition-colors duration-200 hover:border-stoneMuted/50 dark:hover:border-[#3A3A36]">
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
  </div>
)

const MarqueeColumn = ({ items, index, sourcePage }) => {
  // Repeat single-item columns twice per half so each half exceeds the
  // viewport height and loops seamlessly without blank gaps.
  const unit = items.length === 1 ? [...items, ...items] : items
  const duration = unit.length * SECONDS_PER_CARD + index * 3

  return (
    <div className="marquee-col relative h-full overflow-hidden">
      <div className="marquee-track" style={{ '--marquee-duration': `${duration}s` }}>
        {unit.map((t, i) => (
          <Card key={`a-${i}`} t={t} sourcePage={sourcePage} />
        ))}
        {/* Duplicate copy: hidden from assistive tech and skipped in tab order. */}
        {unit.map((t, i) => (
          <div key={`b-${i}`} aria-hidden="true">
            <Card t={t} isDuplicate sourcePage={sourcePage} />
          </div>
        ))}
      </div>
    </div>
  )
}

const splitIntoColumns = (items, count) => {
  const cols = Array.from({ length: count }, () => [])
  items.forEach((t, i) => cols[i % count].push(t))
  return cols.filter((c) => c.length > 0)
}

const useColumnCount = () => {
  const [count, setCount] = useState(COLUMNS_LG)

  useEffect(() => {
    const sync = () => {
      const w = window.innerWidth
      setCount(w >= 1024 ? COLUMNS_LG : w >= 640 ? COLUMNS_SM : COLUMNS_XS)
    }
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [])

  return count
}

const Testimonials = () => {
  const pathname = usePathname()
  const columnCount = useColumnCount()

  if (!testimonials || testimonials.length === 0) return null

  const columns = splitIntoColumns(testimonials, Math.min(columnCount, testimonials.length))
  const compactHeight = testimonials.length <= 2

  return (
    <section id="testimonials" className="w-full max-w-5xl mx-auto px-6 py-10 sm:py-14 scroll-mt-20">
      <div className="pt-10 border-t border-hairline dark:border-[#262624]">
        <motion.h2
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="font-serif text-3xl sm:text-4xl text-ink dark:text-[#F3F2EE]"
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
          . Hover a column to pause it.
        </p>

        {/* Fixed-height viewport + top/bottom fade so cards ease in and out */}
        <div
          className={`mt-8 w-full ${
            compactHeight ? 'h-[380px] sm:h-[420px]' : 'h-[540px] sm:h-[600px]'
          } grid gap-4 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]`}
          style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
        >
          {columns.map((items, i) => (
            <MarqueeColumn key={i} items={items} index={i} sourcePage={pathname} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
