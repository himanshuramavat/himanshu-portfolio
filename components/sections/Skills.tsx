'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { skillGroups, skillIcons } from '@/data/skills'

const levelColor = {
  expert: 'bg-primary/15 text-primary border-primary/20',
  intermediate: 'bg-accent text-accent-foreground border-border',
  beginner: 'bg-muted text-muted-foreground border-border',
}

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs text-primary tracking-widest uppercase">What I know</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">Skills & Tech</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: groupIdx * 0.08 }}
              className="p-6 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
            >
              <h3 className="font-mono text-xs text-primary tracking-widest uppercase mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const slug = skillIcons[skill.name]
                  return (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono border ${
                        skill.level ? levelColor[skill.level] : levelColor.intermediate
                      }`}
                    >
                      {slug && (
                        <Image
                          src={`https://cdn.simpleicons.org/${slug}`}
                          alt=""
                          width={12}
                          height={12}
                          unoptimized
                          className="opacity-80"
                        />
                      )}
                      {skill.name}
                    </span>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center text-xs text-muted-foreground font-mono"
        >
          <span className="inline-block w-3 h-3 rounded-sm bg-primary/15 border border-primary/20 mr-1.5 align-middle" />
          Expert
          <span className="mx-3" />
          <span className="inline-block w-3 h-3 rounded-sm bg-accent border border-border mr-1.5 align-middle" />
          Intermediate
          <span className="mx-3" />
          <span className="inline-block w-3 h-3 rounded-sm bg-muted border border-border mr-1.5 align-middle" />
          Beginner
        </motion.p>
      </div>
    </section>
  )
}
