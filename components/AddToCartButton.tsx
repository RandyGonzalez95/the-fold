'use client'

import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { createCart, addToCart } from '@/lib/shopify'

interface AddToCartButtonProps {
  variantId: string
  label?: string
  className?: string
}

export function AddToCartButton({
  variantId,
  label = 'Add to Cart',
  className = '',
}: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleAddToCart() {
    setLoading(true)
    setError(null)
    try {
      const { cartId, checkoutUrl } = await createCart()
      await addToCart(cartId, variantId, 1)
      window.location.href = checkoutUrl
    } catch (err) {
      console.error('Cart error:', err)
      setError('Something went wrong — please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        onClick={handleAddToCart}
        disabled={loading}
        aria-disabled={loading}
        className={twMerge(
          'min-h-[52px] min-w-[200px] px-8 py-3',
          'bg-charcoal text-parchment',
          'font-sans font-medium text-sm tracking-widest uppercase',
          'border-2 border-charcoal',
          'transition-colors duration-200',
          'hover:bg-amber hover:border-amber hover:text-parchment',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-parchment',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          className,
        )}
      >
        {loading ? 'Loading…' : label}
      </button>
      {error && (
        <p role="alert" className="text-sm text-red-700 font-sans">
          {error}
        </p>
      )}
    </div>
  )
}
