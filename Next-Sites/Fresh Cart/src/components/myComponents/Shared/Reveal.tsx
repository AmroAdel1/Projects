"use client"

import { motion, MotionConfig } from "motion/react"

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  /** start offset in px; the element slides to its normal position */
  x?: number
  y?: number
  /** false = animate on first render, true = animate when scrolled into view */
  onScroll?: boolean
}

export default function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 20,
  onScroll = false,
}: RevealProps) {
  const visible = { opacity: 1, x: 0, y: 0 }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, x, y }}
        animate={onScroll ? undefined : visible}
        whileInView={onScroll ? visible : undefined}
        viewport={onScroll ? { once: true, margin: "-80px" } : undefined}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
