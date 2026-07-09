'use client'

import { motion, useReducedMotion } from 'framer-motion'

export function ProblemSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden py-32 md:py-48 bg-parchment">
      {/* Background texture number */}
      <span
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[40vw] leading-none text-charcoal/[0.05] select-none pointer-events-none"
      >
        12M+
      </span>

      {/* Content container */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-10%' }}
        >
          <p className="font-sans text-xs uppercase tracking-widest text-taupe mb-6">
            The Problem
          </p>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.1] mb-8 pl-6 border-l-4 border-amber">
            Healthcare was designed<br />
            for people who can stand.
          </h2>

          <p className="font-sans text-lg md:text-xl text-charcoal/80 leading-relaxed max-w-2xl mb-6">
            Every scale, every clinic, every routine check-in assumes you&apos;ll step on.
            For the 12 million wheelchair users in the United States, that assumption
            has meant years of inaccurate readings, uncomfortable transfers, or simply
            going without.
          </p>

          <p className="font-sans text-lg md:text-xl text-charcoal/80 leading-relaxed max-w-2xl">
            The Fold ends that assumption. Unfold it flat. Roll on. Know your weight —
            independently, accurately, every day, right at home.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
