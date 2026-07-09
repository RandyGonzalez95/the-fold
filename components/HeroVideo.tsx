'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { HERO_VIDEO } from '@/lib/constants'
import { AddToCartButton } from '@/components/AddToCartButton'

interface HeroVideoProps {
  variantId: string
}

export function HeroVideo({ variantId }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollY } = useScroll()
  // Subtle upward parallax: headline moves up 60px over first 600px of scroll
  const y = useTransform(scrollY, [0, 600], [0, -60])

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
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden">
      {/* Sticky video layer */}
      <div className="sticky top-0 h-screen w-full -z-10">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_VIDEO.poster}
          aria-label="Person in a wheelchair using The Fold scale at home"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={HERO_VIDEO.hd} type="video/mp4" media="(min-width: 768px)" />
          <source src={HERO_VIDEO.sd} type="video/mp4" />
        </video>
        {/* Dark scrim for text legibility */}
        <div className="absolute inset-0 bg-charcoal/50" aria-hidden="true" />
      </div>

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col justify-end pb-16 px-6 md:px-16 max-w-7xl mx-auto">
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

      {/* Pause / play toggle */}
      <button
        onClick={togglePlayback}
        aria-label={playing ? 'Pause hero video' : 'Play hero video'}
        className="absolute bottom-4 left-6 w-10 h-10 flex items-center justify-center bg-charcoal/60 text-parchment font-sans text-base border border-parchment/30 hover:bg-charcoal/80 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
      >
        {playing ? '⏸' : '▶'}
      </button>
    </div>
  )
}
