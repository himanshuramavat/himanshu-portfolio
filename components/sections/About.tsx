'use client'

import { motion } from 'framer-motion'
import { Download, MapPin, Briefcase, GraduationCap, Languages } from 'lucide-react'
import Image from 'next/image'
import { CountUp } from '@/components/CountUp'

const stats = [
  { label: 'Years Experience', value: 3, suffix: '+' },
  { label: 'Projects Delivered', value: 10, suffix: '+' },
  { label: 'Awards Won', value: 3, suffix: '' },
]

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">About me</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">Who I Am</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl translate-x-3 translate-y-3" />
              <div className="relative w-72 h-80 rounded-2xl overflow-hidden border border-border">
                <Image
                  src="https://himanshu-ramavat.netlify.app/images/Himanshu_Ramavat_Award.jpg"
                  alt="Himanshu Ramavat"
                  fill
                  className="object-cover object-top"
                  sizes="288px"
                />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m a dedicated web developer with a strong back-end engineering background,
              specializing in PHP, TYPO3 CMS, MySQL, and Docker. I build web solutions that are
              visually appealing, effective, and user-friendly.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              At NITSAN Agency, I&apos;ve grown from intern to TYPO3 Developer — building custom
              extensions, managing upgrade projects, integrating AI APIs (OpenAI, Gemini, Claude),
              and contributing to premium product development. I also work with React JS for
              full-stack projects.
            </p>

            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary flex-shrink-0" />
                <span>Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-primary flex-shrink-0" />
                <span>TYPO3 Developer @ NITSAN Agency</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap size={16} className="text-primary flex-shrink-0" />
                <span>B.E Information Technology — Gyanmanajari Institute of Technology, GTU (CGPA 8.35)</span>
              </div>
              <div className="flex items-center gap-2">
                <Languages size={16} className="text-primary flex-shrink-0" />
                <span>English, Hindi, Gujarati</span>
              </div>
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Download size={16} />
              Download CV
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 grid grid-cols-3 gap-6"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-xl border border-border bg-card">
              <div className="text-3xl font-bold text-primary mb-1">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
