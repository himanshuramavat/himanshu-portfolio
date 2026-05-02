'use client'

import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'

const experience = [
  {
    company: 'NITSAN: TYPO3 Agency',
    role: 'TYPO3 Developer',
    period: 'Sep 2022 – Present',
    progression: 'Intern → Junior TYPO3 Developer → TYPO3 Developer',
    highlights: [
      'Built custom TYPO3 extensions with frontend plugins and backend modules, extending TYPO3 Core to implement business logic that improved client website functionality.',
      'Led TYPO3 upgrade projects ensuring full compatibility and system stability throughout version migrations.',
      'Integrated AI APIs (OpenAI, Gemini, Claude) into web applications, enabling AI-powered features and seamless data exchange.',
      'Developed and maintained web applications using PHP MVC Architecture across multiple client projects.',
      'Delivered premium TYPO3 products with focus on quality, performance, and maintainability.',
      'Used Fluid template engine to build and manage TYPO3 frontend templates.',
    ],
  },
  {
    company: 'Gyanmanajari Institute of Technology',
    role: 'Student — B.E Information Technology',
    period: '2019 – 2023',
    progression: 'CGPA: 8.35 | GTU',
    highlights: [
      'Built Digital Society and Fashion Design web apps using PHP, applying MVC architecture and backend fundamentals.',
      'Developed Text Utility, News App, and Weather App using React JS, gaining practical frontend experience.',
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">Career</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">Experience</h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          {experience.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-16 pb-12"
            >
              {/* Icon */}
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                {idx === 0 ? (
                  <Briefcase size={18} className="text-primary" />
                ) : (
                  <GraduationCap size={18} className="text-primary" />
                )}
              </div>

              <div className="p-6 rounded-xl border border-border bg-card">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">{job.role}</h3>
                    <p className="text-primary font-medium text-sm">{job.company}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full whitespace-nowrap self-start">
                    {job.period}
                  </span>
                </div>

                <p className="text-xs font-mono text-muted-foreground mb-4 italic">
                  {job.progression}
                </p>

                <ul className="space-y-2">
                  {job.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1 flex-shrink-0">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
