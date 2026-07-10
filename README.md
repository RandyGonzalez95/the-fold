# The Fold by Canary MedTech

A premium headless e-commerce storefront for The Fold — the first clinical-grade foldable weight scale designed for wheelchair users. Built with Next.js 14 App Router and connected to Shopify's Storefront API.

---

## Stack

| Concern | Choice |
|---------|--------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Language | TypeScript (strict) |
| Fonts | DM Serif Display + DM Sans via `next/font/google` |
| Commerce | Shopify Storefront API (native `fetch`, no SDK) |
| Deploy | Vercel |

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/RandyGonzalez95/the-fold.git
cd the-fold
npm install
```

### 2. Set up environment variables

Copy the example file and fill in your Shopify credentials:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and replace the placeholder with your Storefront API token:

```
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=the-fold-11.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=your_token_here
```

**Getting the token:**
1. Shopify Admin → Settings → Apps and sales channels → Develop apps
2. Create an app → Configuration → enable Storefront API access
3. Install app → API credentials → copy the Storefront API access token

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Without a token:** The page renders with mock product data in development so you can preview the UI. The "Reserve Yours" button won't redirect to checkout until a real token is set.

---

## Folder Structure

```
the-fold/
├── app/
│   ├── globals.css          # Tailwind base, @keyframes marquee, reduced-motion rules
│   ├── layout.tsx           # Root layout — fonts, OG metadata, skip-to-content link
│   └── page.tsx             # Home page — server component, fetches product from Shopify
│
├── components/
│   ├── Hero.tsx             # Thin server wrapper for the hero section
│   ├── HeroVideo.tsx        # Full-bleed product image hero with parallax headline (client)
│   ├── MarqueeStrip.tsx     # CSS-only scrolling texture text (server)
│   ├── ProblemSection.tsx   # Editorial problem framing with scroll reveal (client)
│   ├── ProductReveal.tsx    # Full-width product image with scale-in reveal (client)
│   ├── StatGrid.tsx         # dl/dt/dd spec grid — accuracy, capacity, etc. (server)
│   ├── Testimonials.tsx     # Pull-quote + development partner lockups (client)
│   ├── PurchaseCTA.tsx      # Centered price + add-to-cart section (client)
│   ├── AddToCartButton.tsx  # Shopify cart mutation → checkout redirect (client)
│   └── Footer.tsx           # Wordmark + copyright (server)
│
├── lib/
│   ├── shopify.ts           # Storefront API client: getProduct, createCart, addToCart
│   └── constants.ts         # Product handle, media CDN URLs
│
├── public/                  # Static assets
├── .env.local.example       # Environment variable template (safe to commit)
├── next.config.mjs          # Shopify CDN added to image remotePatterns
└── tailwind.config.ts       # Design tokens: parchment, charcoal, amber, taupe
```

---

## Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `parchment` | `#F5F0E8` | Background |
| `charcoal` | `#1C1917` | Primary text, dark sections |
| `amber` | `#B45309` | Accent — 4.9:1 contrast on parchment (WCAG AA) |
| `taupe` | `#8C7B68` | Secondary / muted text |

Zero border-radius throughout — enforced at the top-level `theme.borderRadius` key in `tailwind.config.ts`.

---

## Accessibility

- Skip-to-content link as the first focusable element in `<body>`
- `prefers-reduced-motion` handled at two levels: CSS global (suppresses the marquee animation) and `useReducedMotion()` in every Framer Motion component
- Semantic `<dl>/<dt>/<dd>` markup for the spec grid
- WCAG AA contrast on all text/background pairings
- All buttons meet 44×44px minimum tap target size

---

## Deploying to Vercel

1. Import the repo at [vercel.com](https://vercel.com)
2. Add environment variables in Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN`
   - `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN`
3. Deploy — Vercel auto-detects Next.js, no additional config needed
