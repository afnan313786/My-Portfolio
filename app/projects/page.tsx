'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '@/components/github-icon'
import { PageTransition } from '@/components/page-transition'

const projects = [
  {
    title: 'Frutelee Ice Cream',
    tag: 'Brand Website',
    description:
      'A playful, colorful landing experience for an ice cream brand with responsive layout and smooth interactions.',
    url: 'https://icecream-frutelee.netlify.app',
    image: '/images/icecream.png',
  },
  {
    title: 'Cyber Drone',
    tag: 'Tech / E-commerce',
    description:
      'A futuristic drone product showcase with a bold dark UI, neon accents, and clean modern components.',
    url: 'https://cyber-drone.netlify.app',
    image: '/images/cyberdrone.png',
  },
  {
    title: 'Nexus Robots',
    tag: 'Robotics & AI',
    description:
      'A robotics company website blending AI-focused messaging with a sleek, professional interface.',
    url: 'https://nexusrobots.netlify.app',
    image: '/images/nexusrobots.png',
  },
]

export default function ProjectsPage() {
  return (
    <PageTransition className="mx-auto max-w-6xl px-6 pb-24 pt-32">
      <header className="text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">
          Selected Work
        </p>
        <h1 className="mt-3 font-serif text-5xl font-bold text-balance sm:text-6xl">
          My <span className="text-shimmer">Projects</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
          Live websites I&apos;ve designed and built — crafted with attention to
          detail, performance, and user experience.
        </p>

        <a
          href="https://github.com/afnan313786"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-5 py-2.5 text-sm font-semibold backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
        >
          <GithubIcon className="h-4 w-4" />
          View my GitHub
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </header>

      <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40, rotateY: 12 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ delay: i * 0.12, duration: 0.7 }}
            whileHover={{ y: -8 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card/50 backdrop-blur-xl"
          >
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src={p.image || '/placeholder.svg'}
                alt={`${p.title} website preview`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-primary/40 bg-background/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
                {p.tag}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-serif text-xl font-semibold">{p.title}</h2>
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-secondary text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </PageTransition>
  )
}
