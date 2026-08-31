'use client'

import type React from 'react'
import { motion } from 'framer-motion'

/**
 * Wraps page content so each route enters with a rotating 3D reveal.
 */
export function PageTransition({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      style={{ perspective: 1200 }}
      className={className}
      initial={{ opacity: 0, rotateY: 35, rotateX: 8, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
