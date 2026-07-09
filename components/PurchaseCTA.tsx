'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { AddToCartButton } from '@/components/AddToCartButton'

interface PurchaseCTAProps {
  variantId: string
  price: string
}

export function PurchaseCTA({ variantId, price }: PurchaseCTAProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="bg-parchment py-32 md:py-48 px-6 border-t border-charcoal/10 text-center" aria-label="Purchase">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-8"
      >
        <p className="font-sans text-xs uppercase tracking-widest text-taupe">
          Batch 1 — 50 units
        </p>
        <p className="font-display text-7xl md:text-9xl text-charcoal leading-none">
          {price}
        </p>
        <AddToCartButton variantId={variantId} label="Add to Cart →" />
        <p className="font-sans text-sm text-taupe">
          Free shipping · 30-day returns · Ships within 2 weeks
        </p>
      </motion.div>
    </section>
  )
}
