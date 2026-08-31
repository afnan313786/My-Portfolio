'use client'

import { useEffect, useState } from 'react'

type Particle = {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  opacity: number
}

/**
 * Global animated background:
 *  - deep gradient base
 *  - drifting aurora blobs (gold / emerald / sky)
 *  - falling light particles ("light fall")
 *  - subtle grid
 *
 * Particles are generated only on the client (after mount) so their
 * random positions never cause a server/client hydration mismatch.
 */
export function SiteBackground() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 8,
        size: 1 + Math.random() * 2.5,
        opacity: 0.3 + Math.random() * 0.6,
      })),
    )
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(0.22_0.04_260),transparent_55%),radial-gradient(circle_at_80%_0%,oklch(0.2_0.05_200),transparent_50%),linear-gradient(to_bottom,oklch(0.16_0.02_250),oklch(0.13_0.02_255))]" />

      {/* aurora blobs */}
      <div className="animate-drift absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      <div className="animate-drift absolute right-0 top-1/3 h-80 w-80 rounded-full bg-emerald/20 blur-3xl [animation-delay:-6s]" />
      <div className="animate-drift absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sky/15 blur-3xl [animation-delay:-3s]" />

      {/* grid overlay */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(oklch(1_0_0)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0)_1px,transparent_1px)] bg-[size:56px_56px]" />

      {/* light fall particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 rounded-full bg-primary"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 8}px`,
            opacity: p.opacity,
            filter: 'blur(0.5px)',
            boxShadow: '0 0 8px 1px var(--gold)',
            animation: `lightFall ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,oklch(0.1_0.02_255_/_0.7)_100%)]" />
    </div>
  )
}
