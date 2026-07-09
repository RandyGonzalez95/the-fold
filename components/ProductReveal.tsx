'use client'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { PRODUCT_IMAGE_URL } from '@/lib/constants'

export function ProductReveal() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="w-full overflow-hidden bg-parchment-mid" aria-label="Product image">
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 0.97, opacity: 0.8 }}
        whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 1, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-5%' }}
      >
        <Image
          src={PRODUCT_IMAGE_URL}
          alt="The Fold scale unfolded flat on a hardwood floor, showing the full platform surface and LED strip"
          width={1920}
          height={1920}
          className="w-full h-auto"
          sizes="100vw"
          priority={false}
        />
      </motion.div>
    </section>
  )
}
