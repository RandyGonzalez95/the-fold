import type { Metadata } from 'next'
import { DM_Serif_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const dmSerifDisplay = DM_Serif_Display({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  weight: ['300', '400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Fold — Weight, Finally, For People Who Can\'t Stand',
  description:
    'The first foldable smart scale built for wheelchair users. Roll on. Get your weight. No transfers, no help needed.',
  openGraph: {
    title: 'The Fold by Canary MedTech',
    description:
      'The first foldable smart scale built for wheelchair users.',
    images: [
      {
        url: 'https://cdn.shopify.com/s/files/1/0990/6562/6927/files/Contour_Prod_Version_Sample_1.jpg',
        width: 1920,
        height: 1920,
        alt: 'The Fold scale unfolded',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSerifDisplay.variable} ${dmSans.variable}`}>
      <body className="bg-parchment text-charcoal font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-charcoal focus:text-parchment focus:text-sm focus:font-sans"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
