import { HeroVideo } from '@/components/HeroVideo'

interface HeroProps {
  variantId: string
}

export function Hero({ variantId }: HeroProps) {
  return (
    <section aria-label="Hero">
      <HeroVideo variantId={variantId} />
    </section>
  )
}
