import { HeroVideo } from '@/components/HeroVideo'

interface HeroProps {
  variantId: string
}

export function Hero({ variantId }: HeroProps) {
  return (
    <section className="relative h-screen overflow-hidden">
      <HeroVideo variantId={variantId} />
    </section>
  )
}
