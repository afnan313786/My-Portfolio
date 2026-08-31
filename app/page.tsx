'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { AiAvatar } from '@/components/ai-avatar'
import { PageTransition } from '@/components/page-transition'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const highlights = [
  'Hafiz-e-Quran',
  'Islamic Scholar',
  'Robotics & AI',
  'Web Developer',
]

export default function HomePage() {
  return (
    <PageTransition className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center gap-10 px-5 pb-20 pt-28 sm:px-6 sm:pt-32 md:flex-row md:items-center md:justify-between md:gap-8 md:pt-28 lg:gap-10 lg:px-8">
      {/* LEFT: text */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="order-2 max-w-xl text-center md:order-1 md:text-left"
      >
        <motion.span
          variants={item}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-wide text-primary"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Bridging Faith & Technology
        </motion.span>

        <motion.p
          variants={item}
          className="font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground"
        >
          Assalam-o-Alaikum, I&apos;m
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-3 font-serif text-5xl font-bold leading-[1.05] text-balance sm:text-6xl lg:text-7xl"
        >
          Muhammad <span className="text-shimmer">Afnan</span>
          <br />
          Nawaz
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground lg:mx-0"
        >
          A Hafiz-e-Quran and Islamic Scholar with a background in Robotics &amp;
          Artificial Intelligence. I combine spiritual values with cutting-edge
          technology to build meaningful, user-centered platforms that bridge
          traditional wisdom with modern innovation.
        </motion.p>

        <motion.ul
          variants={item}
          className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
        >
          {highlights.map((h) => (
            <li
              key={h}
              className="rounded-full border border-border/70 bg-card/50 px-3 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur"
            >
              {h}
            </li>
          ))}
        </motion.ul>

        <motion.div
          variants={item}
          className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            View Projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
          >
            Get In Touch
          </Link>
        </motion.div>
      </motion.div>

      {/* RIGHT: floating AI avatar */}
      <div className="order-1 lg:order-2">
        <AiAvatar />
      </div>
    </PageTransition>
  )
}
