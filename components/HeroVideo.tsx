'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { HERO_VIDEO } from '@/lib/constants'
import { AddToCartButton } from '@/components/AddToCartButton'

interface HeroVideoProps {
  variantId: string
}

export function HeroVideo({ variantId }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  const { scrollY } = useScroll()
  // Subtle upward parallax: headline moves up 60px over first 600px of scroll
  // Disabled when user prefers reduced motion
  const yRaw = useTransform(scrollY, [0, 600], [0, -60])
  const y = prefersReducedMotion ? 0 : yRaw

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play()
      setPlaying(true)
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      {/* Fixed video layer — decorative background, stays in viewport as sections scroll over it */}
      <div className="fixed inset-0 -z-10" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_VIDEO.poster}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={HERO_VIDEO.hd} type="video/mp4" media="(min-width: 768px)" />
          <source src={HERO_VIDEO.sd} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-charcoal/50" />
      </div>

      {/* Hero content — occupies first viewport, video visible through it */}
      <div className="relative h-screen flex flex-col justify-end pb-16 px-6 md:px-16 max-w-7xl mx-auto">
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

      {/* Pause / play toggle — anchored to bottom-left of viewport */}
      <button
        onClick={togglePlayback}
        aria-label={playing ? 'Pause hero video' : 'Play hero video'}
        className="fixed bottom-4 left-6 z-10 w-11 h-11 flex items-center justify-center bg-charcoal/60 text-parchment font-sans text-base border border-parchment/30 hover:bg-charcoal/80 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
      >
        {playing ? '⏸' : '▶'}
      </button>
    </>
  )
}
