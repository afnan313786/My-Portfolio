'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

/**
 * Floating circular avatar with a rotating conic light ring,
 * pulsing glow, and up/down float motion.
 */
export function AiAvatar() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="relative mx-auto flex items-center justify-center"
    >
      {/* outer glow */}
      <div className="animate-glow absolute h-[22rem] w-[22rem] rounded-full bg-[conic-gradient(from_0deg,var(--gold),var(--emerald),var(--sky),var(--gold))] opacity-60 blur-2xl" />

      {/* floating group */}
      <div className="animate-float relative">
        {/* rotating conic ring */}
        <div className="animate-spin-slow absolute inset-0 -m-3 rounded-full bg-[conic-gradient(from_0deg,transparent,var(--gold),transparent_40%,var(--emerald),transparent_70%,var(--sky),transparent)] p-[3px]">
          <div className="h-full w-full rounded-full bg-background" />
        </div>

        {/* orbiting dots */}
        <motion.div
          className="absolute inset-0 -m-8"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_12px_2px_var(--gold)]" />
          <span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-emerald shadow-[0_0_12px_2px_var(--emerald)]" />
        </motion.div>

        {/* photo */}
        <div className="relative h-64 w-64 overflow-hidden rounded-full ring-2 ring-primary/40 sm:h-72 sm:w-72">
          <Image
            src="/images/afnan.jpeg"
            alt="Muhammad Afnan Nawaz"
            fill
            priority
            sizes="(max-width: 640px) 16rem, 18rem"
            className="scale-[1.45] object-cover object-[58%_30%]"
          />
          {/* light sweep */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-primary/10 to-transparent" />
        </div>
      </div>
    </motion.div>
  )
}
