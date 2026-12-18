'use client'
import { assets } from '@/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { motion } from 'motion/react'
import about from '@/data/about.json'

const boldize = (text, phrases) => {
  if (!phrases || phrases.length === 0) return text
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'g')
  return text.split(re).map((part, i) =>
    phrases.includes(part) ? (
      <strong key={i} className="font-semibold text-ink dark:text-[#F3F2EE]">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

const About = () => {
  return (
    <section id="about" className="w-full max-w-5xl mx-auto px-6 py-10 sm:py-14 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-serif text-4xl sm:text-5xl leading-[1.2] sm:leading-[1.18] tracking-[-0.01em] text-ink dark:text-[#F3F2EE]">
          {about.heading}
        </h1>
        <p className="mt-2 text-base text-stoneMuted dark:text-[#A8A29E] max-w-2xl">
          {about.subtitle}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="grid md:grid-cols-[280px_1fr] gap-8 sm:gap-12 my-10 sm:my-12 items-start"
      >
        <div className="aspect-[4/4.6] w-full max-w-[280px] rounded-2xl overflow-hidden border border-hairline dark:border-[#262624] bg-lightHover dark:bg-darkHover">
          <Image
            src={assets.headshot}
            alt="Himanshu Ramavat – PHP and TYPO3 Backend Developer"
            preload
            sizes="(max-width: 767px) 280px, 280px"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col gap-4 text-base text-stoneMuted dark:text-[#D6D3CD] leading-relaxed">
          {about.paragraphs.map((para, i) => (
            <p key={i} className="text-left">
              {boldize(para, about.bold)}
            </p>
          ))}

          {about.education && (
            <div className="mt-4 pt-5 border-t border-hairline dark:border-[#262624] grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E]">
                  Education
                </p>
                <p className="font-medium text-ink dark:text-[#F3F2EE] mt-1">
                  {about.education.degree}
                </p>
                <p className="text-stoneMuted dark:text-[#A8A29E]">
                  {about.education.institution} ({about.education.years})
                </p>
                <p className="text-xs text-slateAccent dark:text-[#6C8EBA] mt-0.5">
                  {about.education.grade}
                </p>
              </div>
              {about.languages && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-stoneMuted dark:text-[#A8A29E]">
                    Languages
                  </p>
                  <p className="font-medium text-ink dark:text-[#F3F2EE] mt-1">
                    {about.languages.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>

      {/* Hairline-separated metrics strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.14 }}
        className="grid grid-cols-1 sm:grid-cols-3 border-y border-hairline dark:border-[#262624] divide-y sm:divide-y-0 sm:divide-x divide-hairline dark:divide-[#262624]"
      >
        {about.stats.map((stat) => (
          <div key={stat.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
            <p className="font-serif text-3xl text-ink dark:text-[#F3F2EE]">{stat.value}</p>
            <p className="text-sm text-stoneMuted dark:text-[#A8A29E] mt-1">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      <div className="mt-6 flex flex-wrap gap-5 text-sm">
        <Link
          href="/experience"
          className="text-slateAccent dark:text-[#6C8EBA] hover:underline underline-offset-4"
        >
          View Career Experience →
        </Link>
        <Link
          href="/projects"
          className="text-slateAccent dark:text-[#6C8EBA] hover:underline underline-offset-4"
        >
          Browse TYPO3, AI & Laravel Case Studies →
        </Link>
        <Link
          href="/contact"
          className="text-ink dark:text-[#F3F2EE] hover:underline underline-offset-4"
        >
          Contact for Backend Roles →
        </Link>
      </div>
    </section>
  )
}

export default About
