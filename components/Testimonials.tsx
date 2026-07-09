'use client'
import { motion, useReducedMotion } from 'framer-motion'

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="bg-charcoal py-24 md:py-40 px-6 md:px-16" aria-label="Testimonials and development partners">
      <div className="max-w-4xl mx-auto">

        {/* Pull quote with scroll reveal */}
        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.9, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-10%' }}
        >
          <blockquote className="border-l-4 border-amber pl-8">
            <p className="font-display italic text-2xl md:text-3xl lg:text-4xl text-parchment leading-[1.3]">
              &ldquo;Built with input from over 125 wheelchair users, clinicians, and
              rehabilitation specialists. Developed in collaboration with Rancho
              Research Institute and the Paralyzed Veterans of America.&rdquo;
            </p>
          </blockquote>
          <figcaption className="font-sans text-sm text-parchment/60 mt-6 pl-8 uppercase tracking-widest">
            &mdash; Canary MedTech, Development Partners
          </figcaption>
        </motion.figure>

        {/* Divider */}
        <div className="border-t border-parchment/10 my-16" />

        {/* Partner logos row */}
        <div className="flex flex-wrap gap-6 items-center">
          <p className="font-sans text-xs uppercase tracking-widest text-parchment/40 mr-4">
            Developed with
          </p>
          {/* Partner placeholder 1 */}
          <div className="border border-parchment/20 px-6 py-3 font-sans text-sm uppercase tracking-widest text-parchment/70">
            Paralyzed Veterans of America
          </div>
          {/* Partner placeholder 2 */}
          <div className="border border-parchment/20 px-6 py-3 font-sans text-sm uppercase tracking-widest text-parchment/70">
            Rancho Research Institute
          </div>
        </div>

      </div>
    </section>
  )
}
