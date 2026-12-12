'use client'
import React from 'react'
import { motion } from 'motion/react'
import awards from '@/data/awards.json'

const Awards = () => {
  return (
    <section id="awards" className="w-full max-w-5xl mx-auto px-6 py-8 sm:py-12 scroll-mt-20">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.12 }}
        className="font-serif text-3xl text-ink dark:text-[#F3F2EE]"
      >
        {awards.heading}
      </motion.h2>

      {/* Awards */}
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {awards.awards.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.14 + i * 0.04 }}
            className="rounded-2xl border border-hairline dark:border-[#262624] bg-white/60 dark:bg-darkHover p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-stoneMuted dark:text-[#A8A29E] uppercase tracking-wider">
                <span>{item.type || 'Award'}</span>
                {item.date && <span>{item.date}</span>}
              </div>
              <h3 className="mt-2 font-medium text-ink dark:text-[#F3F2EE]">
                {item.title}
              </h3>
              {item.issuer && (
                <p className="text-sm text-stoneMuted dark:text-[#A8A29E] mt-1">
                  {item.issuer}
                </p>
              )}
            </div>

            {item.image && (
              <a
                href={item.image}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-xs font-medium text-slateAccent dark:text-[#6C8EBA] hover:underline underline-offset-4"
              >
                View certificate →
              </a>
            )}
          </motion.div>
        ))}
      </div>

      {/* Certifications */}
      {awards.certifications?.length > 0 && (
        <div className="mt-10 pt-8 border-t border-hairline dark:border-[#262624]">
          <h3 className="text-xs font-medium uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E] mb-4">
            Certifications
          </h3>
          <div className="divide-y divide-hairline dark:divide-[#262624] border-y border-hairline dark:border-[#262624]">
            {awards.certifications.map((cert, i) => (
              <div
                key={i}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
              >
                <span className="font-medium text-ink dark:text-[#F3F2EE]">{cert.title}</span>
                <span className="text-stoneMuted dark:text-[#A8A29E]">
                  {cert.issuer}
                  {cert.date ? ` · ${cert.date}` : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default Awards
