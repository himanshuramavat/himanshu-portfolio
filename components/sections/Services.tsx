'use client'

import { motion } from 'framer-motion'
import { Boxes, ArrowUpCircle, Server, Sparkles } from 'lucide-react'

const services = [
  {
    icon: Boxes,
    title: 'TYPO3 Extension Development',
    description:
      'Custom frontend plugins and backend modules built on TYPO3 Core. Fluid templates, Extbase, clean Composer setup.',
  },
  {
    icon: ArrowUpCircle,
    title: 'TYPO3 Upgrades & Migrations',
    description:
      'Version migrations across major releases with zero data loss. Compatibility audits, deprecation fixes, post-upgrade QA.',
  },
  {
    icon: Server,
    title: 'PHP Backend & APIs',
    description:
      'PHP MVC apps, MySQL schema design, REST API integration, Docker setup. Maintainable code, predictable deploys.',
  },
  {
    icon: Sparkles,
    title: 'AI Integration',
    description:
      'OpenAI, Gemini, and Claude APIs wired into your CMS or app. Content generation, summarization, prompt design.',
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">What I offer</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">Services</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm">
                  {service.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
