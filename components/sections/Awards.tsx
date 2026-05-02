'use client'

import { motion } from 'framer-motion'
import { Trophy, Award, BookOpen } from 'lucide-react'

const awards = [
  {
    icon: Trophy,
    title: 'Shining Star of the Year',
    org: 'NITSAN Agency',
    year: '2025',
    type: 'award',
  },
  {
    icon: Trophy,
    title: 'Employee of the Month',
    org: 'NITSAN Agency',
    year: 'Feb 2024',
    type: 'award',
  },
  {
    icon: Award,
    title: 'Brilliant Beginner Award',
    org: 'NITSAN Agency',
    year: 'Dec 2023',
    type: 'award',
  },
]

const certifications = [
  {
    icon: BookOpen,
    title: 'PHP and MySQL Basic',
    org: 'Great Learning',
    year: '2023',
    type: 'cert',
  },
  {
    icon: BookOpen,
    title: 'Introduction to DevOps',
    org: 'Great Learning',
    year: '2023',
    type: 'cert',
  },
]

export function Awards() {
  return (
    <section id="awards" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">Recognition</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">Awards & Certifications</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Awards */}
          <div>
            <h3 className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-6">Awards</h3>
            <div className="space-y-4">
              {awards.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.org}</p>
                  </div>
                  <span className="ml-auto font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {item.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-6">Certifications</h3>
            <div className="space-y-4">
              {certifications.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.org}</p>
                  </div>
                  <span className="ml-auto font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {item.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
