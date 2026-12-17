'use client'
import React from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import skills from '@/data/skills.json'

const Skills = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.18 }}
      id="skills"
      className="w-full max-w-5xl mx-auto px-6 py-8 sm:py-12 scroll-mt-20"
    >
      <h2 className="font-serif text-3xl text-ink dark:text-[#F3F2EE]">
        {skills.heading}
      </h2>

      <div className="mt-6 divide-y divide-hairline dark:divide-[#262624] border-y border-hairline dark:border-[#262624]">
        {skills.groups.map((group) => (
          <div
            key={group.title}
            className="py-4 grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-8 items-baseline"
          >
            <h3 className="text-sm font-medium text-ink dark:text-[#F3F2EE]">
              {group.title}
            </h3>
            <p className="text-sm text-stoneMuted dark:text-[#A8A29E] leading-relaxed">
              {group.items.join(', ')}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-stoneMuted dark:text-[#A8A29E]">
        See these technologies applied in{' '}
        <Link
          href="/projects/typo3-ai-foundation"
          className="text-ink dark:text-[#F3F2EE] underline underline-offset-4 decoration-hairline hover:text-slateAccent dark:hover:text-[#6C8EBA]"
        >
          TYPO3 AI Foundation
        </Link>
        ,{' '}
        <Link
          href="/projects/typo3-mcp-server"
          className="text-ink dark:text-[#F3F2EE] underline underline-offset-4 decoration-hairline hover:text-slateAccent dark:hover:text-[#6C8EBA]"
        >
          100+ tool MCP Server
        </Link>
        ,{' '}
        <Link
          href="/projects/symfony-ai-integration"
          className="text-ink dark:text-[#F3F2EE] underline underline-offset-4 decoration-hairline hover:text-slateAccent dark:hover:text-[#6C8EBA]"
        >
          Symfony AI provider bridges
        </Link>
        , and{' '}
        <Link
          href="/projects/php-ci-docker-image"
          className="text-ink dark:text-[#F3F2EE] underline underline-offset-4 decoration-hairline hover:text-slateAccent dark:hover:text-[#6C8EBA]"
        >
          php-ci Docker pipelines
        </Link>
        .
      </p>
    </motion.section>
  )
}

export default Skills
