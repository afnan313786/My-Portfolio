'use client'

import { motion } from 'framer-motion'
import { Code2, BookOpen } from 'lucide-react'
import { PageTransition } from '@/components/page-transition'

const groups = [
  {
    title: 'Web Development',
    icon: Code2,
    accent: 'text-sky',
    ring: 'ring-sky/30',
    glow: 'bg-sky/20',
    skills: [
      { name: 'Frontend Development (HTML5, CSS3, Modern JavaScript)', level: 92 },
      { name: 'Responsive Web Architecture & UI Design', level: 88 },
      { name: 'Web Performance & Optimization', level: 82 },
      { name: 'Version Control (Git & GitHub)', level: 85 },
    ],
  },
  {
    title: 'Islamic Sciences & Leadership',
    icon: BookOpen,
    accent: 'text-emerald',
    ring: 'ring-emerald/30',
    glow: 'bg-emerald/20',
    skills: [
      { name: 'Islamic Research & Studies', level: 95 },
      { name: 'Tajweed & Quranic Recitation', level: 98 },
      { name: 'Analytical Thinking & Community Engagement', level: 90 },
    ],
  },
]

export default function SkillsPage() {
  return (
    <PageTransition className="mx-auto max-w-5xl px-6 pb-24 pt-32">
      <header className="text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">
          Expertise
        </p>
        <h1 className="mt-3 font-serif text-5xl font-bold text-balance sm:text-6xl">
          My <span className="text-shimmer">Skills</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
          A blend of technical craftsmanship and spiritual scholarship — where
          precise engineering meets timeless wisdom.
        </p>
      </header>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {groups.map((group, gi) => (
          <motion.section
            key={group.title}
            initial={{ opacity: 0, y: 40, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.15 * gi, duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/50 p-7 backdrop-blur-xl"
          >
            <div
              className={`absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl ${group.glow}`}
            />
            <div className="relative">
              <div
                className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary ring-1 ${group.ring} ${group.accent}`}
              >
                <group.icon className="h-6 w-6" />
              </div>
              <h2 className="font-serif text-2xl font-semibold">{group.title}</h2>

              <ul className="mt-6 space-y-5">
                {group.skills.map((skill, si) => (
                  <li key={skill.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-foreground/90">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{
                          delay: 0.3 + gi * 0.15 + si * 0.1,
                          duration: 0.9,
                          ease: 'easeOut',
                        }}
                        className={`h-full rounded-full ${
                          group.accent === 'text-sky'
                            ? 'bg-gradient-to-r from-sky to-primary'
                            : 'bg-gradient-to-r from-emerald to-primary'
                        }`}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.section>
        ))}
      </div>
    </PageTransition>
  )
}
