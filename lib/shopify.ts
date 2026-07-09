const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN

function getEndpoint(): string {
  if (!domain || !token) {
    throw new Error(
      'Missing Shopify environment variables: NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN are required.'
    )
  }
  return `https://${domain}/api/2024-01/graphql.json`
}

function getHeaders(): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    'X-Shopify-Storefront-Access-Token': token!,
  }
}

async function shopifyFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const response = await fetch(getEndpoint(), {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ query, variables }),
  })

  if (!response.ok) {
    throw new Error(`Shopify API request failed with status ${response.status}: ${response.statusText}`)
  }

  const json = (await response.json()) as { data?: T; errors?: Array<{ message: string }> }

  if (json.errors && json.errors.length > 0) {
    throw new Error(`Shopify GraphQL errors: ${json.errors.map((e) => e.message).join(', ')}`)
  }

  if (!json.data) {
    throw new Error('Shopify API returned no data.')
  }

  return json.data
}

// ── getProduct ────────────────────────────────────────────────────────────────

interface GetProductData {
  product: {
    id: string
    title: string
    description: string
    priceRange: {
      minVariantPrice: {
        amount: string
        currencyCode: string
      }
    }
    variants: {
      edges: Array<{
        node: {
          id: string
        }
      }>
    }
  } | null
}

export async function getProduct(handle: string): Promise<{
  id: string
  title: string
  price: string
  variantId: string
  description: string
}> {
  const query = `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        id
        title
        description
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        variants(first: 1) {
          edges {
            node {
              id
            }
          }
        }
      }
    }
  `

  const data = await shopifyFetch<GetProductData>(query, { handle })

  if (!data.product) {
    throw new Error(`Shopify product not found for handle: "${handle}"`)
  }

  const { product } = data
  const variantEdge = product.variants.edges[0]

  if (!variantEdge) {
    throw new Error(`Shopify product "${handle}" has no variants.`)
  }

  const rawAmount = parseFloat(product.priceRange.minVariantPrice.amount)
  const price = `$${rawAmount.toFixed(0)}`

  return {
    id: product.id,
    title: product.title,
    description: product.description,
    price,
    variantId: variantEdge.node.id,
  }
}

// ── createCart ────────────────────────────────────────────────────────────────

interface CreateCartData {
  cartCreate: {
    cart: {
      id: string
      checkoutUrl: string
    } | null
  }
}

export async function createCart(): Promise<{ cartId: string; checkoutUrl: string }> {
  const mutation = `
    mutation CreateCart {
      cartCreate {
        cart {
          id
          checkoutUrl
        }
      }
    }
  `

  const data = await shopifyFetch<CreateCartData>(mutation)

  const cart = data.cartCreate?.cart

  if (!cart) {
    throw new Error('Shopify cartCreate returned no cart.')
  }

  return {
    cartId: cart.id,
    checkoutUrl: cart.checkoutUrl,
  }
}

// ── addToCart ─────────────────────────────────────────────────────────────────

interface AddToCartData {
  cartLinesAdd: {
    cart: {
      id: string
    } | null
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export async function addToCart(
  cartId: string,
  variantId: string,
  quantity: number
): Promise<void> {
  const mutation = `
    mutation AddToCart($cartId: ID!, $variantId: ID!, $quantity: Int!) {
      cartLinesAdd(cartId: $cartId, lines: [{ merchandiseId: $variantId, quantity: $quantity }]) {
        cart {
          id
        }
        userErrors {
          field
          message
        }
      }
    }
  `

  const data = await shopifyFetch<AddToCartData>(mutation, { cartId, variantId, quantity })

  const userErrors = data.cartLinesAdd?.userErrors

  if (userErrors && userErrors.length > 0) {
    throw new Error(
      `Shopify addToCart errors: ${userErrors.map((e) => e.message).join(', ')}`
    )
  }
}
