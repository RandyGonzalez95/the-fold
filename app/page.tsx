import { getProduct } from '@/lib/shopify'
import { SHOPIFY_PRODUCT_HANDLE } from '@/lib/constants'
import { Hero } from '@/components/Hero'
import { MarqueeStrip } from '@/components/MarqueeStrip'
import { ProblemSection } from '@/components/ProblemSection'
import { ProductReveal } from '@/components/ProductReveal'
import { StatGrid } from '@/components/StatGrid'
import { Testimonials } from '@/components/Testimonials'
import { PurchaseCTA } from '@/components/PurchaseCTA'
import { Footer } from '@/components/Footer'

export const revalidate = 60

const DEV_PRODUCT = { variantId: 'dev', price: '$889' }

export default async function Home() {
  const product = await getProduct(SHOPIFY_PRODUCT_HANDLE).catch(() => {
    if (process.env.NODE_ENV !== 'development') throw new Error('Shopify unavailable')
    return DEV_PRODUCT
  })

  return (
    <main id="main-content">
      <Hero variantId={product.variantId} />
      <MarqueeStrip />
      <ProblemSection />
      <ProductReveal />
      <StatGrid />
      <Testimonials />
      <PurchaseCTA variantId={product.variantId} price={product.price} />
      <Footer />
    </main>
  )
}
