'use client'
import React from 'react'
import { motion } from 'motion/react'
import experience from '@/data/experience.json'

const Experience = () => {
  return (
    <section id="experience" className="w-full max-w-5xl mx-auto px-6 py-10 sm:py-14 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-serif text-4xl sm:text-5xl tracking-tight text-ink dark:text-[#F3F2EE]">
          {experience.heading}
        </h1>
        <p className="mt-2 text-base text-stoneMuted dark:text-[#A8A29E] max-w-2xl">
          {experience.subtitle}
        </p>
      </motion.div>

      <div className="mt-10 divide-y divide-hairline dark:divide-[#262624] border-t border-hairline dark:border-[#262624]">
        {experience.companies.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 + i * 0.06 }}
            className="py-8 grid md:grid-cols-[220px_1fr] gap-4 md:gap-10"
          >
            {/* Left column: company + overall period + location */}
            <div className="text-sm">
              <p className="font-medium text-ink dark:text-[#F3F2EE]">
                {exp.url ? (
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-slateAccent dark:hover:text-[#6C8EBA] transition-colors"
                  >
                    {exp.company}
                  </a>
                ) : (
                  exp.company
                )}
              </p>
              <p className="text-stoneMuted dark:text-[#A8A29E] mt-1">{exp.period}</p>
              <p className="text-xs text-stoneMuted dark:text-[#A8A29E] mt-0.5">
                {exp.type} · {exp.location}
              </p>
            </div>

            {/* Right column: positions & highlights */}
            <div className="space-y-8">
              {exp.positions.map((pos, k) => (
                <div key={k}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h2 className="text-lg font-medium text-ink dark:text-[#F3F2EE]">
                      {pos.role}
                    </h2>
                    <span className="text-xs text-stoneMuted dark:text-[#A8A29E]">
                      {pos.start} – {pos.end}
                    </span>
                  </div>

                  {pos.highlights?.length > 0 && (
                    <ul className="mt-3 space-y-2 text-sm text-stoneMuted dark:text-[#D6D3CD] leading-relaxed list-disc pl-4">
                      {pos.highlights.map((bullet, bi) => (
                        <li key={bi}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Experience
