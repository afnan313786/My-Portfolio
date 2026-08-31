'use client'

import { motion } from 'framer-motion'
import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/github-icon'
import { PageTransition } from '@/components/page-transition'

const channels = [
  {
    label: 'Email',
    value: 'muhammadafnannawaz@gmail.com',
    href: 'mailto:muhammadafnannawaz@gmail.com',
    icon: Mail,
    accent: 'text-gold',
  },
  {
    label: 'GitHub',
    value: 'github.com/afnan313786',
    href: 'https://github.com/afnan313786',
    icon: GithubIcon,
    accent: 'text-foreground',
  },
  {
    label: 'LinkedIn',
    value: 'Muhammad Afnan Nawaz',
    href: 'https://www.linkedin.com/in/muhammad-afnan-nawaz-1a04b1423',
    icon: LinkedinIcon,
    accent: 'text-sky',
  },
  {
    label: 'WhatsApp',
    value: '+92 319 8669378',
    href: 'https://wa.me/923198669378',
    icon: MessageCircle,
    accent: 'text-emerald',
  },
]

export default function ContactPage() {
  return (
    <PageTransition className="mx-auto flex min-h-screen max-w-4xl flex-col px-6 pb-10 pt-32">
      <header className="text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">
          Get In Touch
        </p>
        <h1 className="mt-3 font-serif text-5xl font-bold text-balance sm:text-6xl">
          Let&apos;s <span className="text-shimmer">Connect</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
          Feel free to reach out for web development projects, technical
          collaborations, or consultations.
        </p>
      </header>

      <div className="mt-12 grid flex-1 gap-4 sm:grid-cols-2">
        {channels.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            target={c.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="group flex items-center gap-4 rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-xl transition-colors hover:border-primary/50"
          >
            <span
              className={`grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-secondary ${c.accent}`}
            >
              <c.icon className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                {c.label}
              </span>
              <span className="block truncate font-medium text-foreground">
                {c.value}
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
          </motion.a>
        ))}
      </div>

      <footer className="mt-16 border-t border-border/50 pt-6 text-center">
        <p className="font-serif text-lg">
          Muhammad Afnan Nawaz<span className="text-primary">.</span>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          &copy; 2026 Muhammad Afnan. All rights reserved.
        </p>
      </footer>
    </PageTransition>
  )
}
