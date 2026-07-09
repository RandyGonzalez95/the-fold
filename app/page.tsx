import { Hero } from '@/components/Hero'

// TODO: Replace with real variantId from getProduct() once Shopify env vars are configured.
// During development without Shopify credentials, we use a placeholder so the page renders.
const PLACEHOLDER_VARIANT_ID = 'gid://shopify/ProductVariant/placeholder'

export default function Home() {
  return (
    <main id="main-content">
      <Hero variantId={PLACEHOLDER_VARIANT_ID} />
    </main>
  )
}
