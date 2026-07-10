'use client'

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { PRODUCT_IMAGE_URL } from '@/lib/constants'
import { AddToCartButton } from '@/components/AddToCartButton'

interface HeroVideoProps {
  variantId: string
}

export function HeroVideo({ variantId }: HeroVideoProps) {
  const prefersReducedMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const yRaw = useTransform(scrollY, [0, 600], [0, -60])
  const y = prefersReducedMotion ? 0 : yRaw

  return (
    <div className="relative h-screen overflow-hidden bg-charcoal">
      {/* Product image background */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PRODUCT_IMAGE_URL}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/65" />
      </div>

      {/* Hero content */}
      <div className="relative h-full flex flex-col justify-end pb-16 px-6 md:px-16 max-w-7xl mx-auto">
        <motion.div style={{ y }}>
          <p className="font-sans text-xs uppercase tracking-widest text-parchment/70 mb-6">
            THE FOLD by Canary MedTech
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-parchment leading-[0.9] mb-10">
            Weight, finally,
            <br />
            for people
            <br />
            who can&rsquo;t stand.
          </h1>
          <AddToCartButton
            variantId={variantId}
            label="Reserve Yours — $889"
            className="bg-parchment text-charcoal border-parchment hover:bg-amber hover:text-parchment hover:border-amber focus-visible:ring-offset-charcoal"
          />
        </motion.div>
      </div>
    </div>
  )
}
