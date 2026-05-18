import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify Variant Price Tester — A/B Test Product Pricing Automatically',
  description: 'Automatically test different price points for your Shopify product variants and measure conversion impact with statistical significance.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="116fc48e-c3ff-4dfa-a5b7-f647f14fb6a3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
