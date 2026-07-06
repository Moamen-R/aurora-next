import type { Metadata } from 'next'
import { Fraunces, Instrument_Sans } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/cart-context'
import ShopDrawer from '@/components/ShopDrawer'
import SmoothScroll from '@/components/SmoothScroll'

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  weight: ['300','400','500','600'],
})

const instrument = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument',
  weight: ['400','500','600'],
})

export const metadata: Metadata = {
  title: 'AURORA Roasters — Specialty Coffee, Roasted to Order',
  description: 'Direct-trade specialty coffee roasted within 48 hours. For coffee lovers who can taste the difference.',
  metadataBase: new URL('https://auroraroasters.co'),
  openGraph: {
    title: 'AURORA Roasters — Coffee worth slowing down for',
    description: 'Direct-trade, single-origin beans roasted to order. Q-graded 87+. Join 2,400+ coffee lovers.',
    type: 'website',
  },
  themeColor: '#fbf7f2',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable} scroll-smooth`}>
      <body className="bg-bg text-ink antialiased">
        <CartProvider>
          <SmoothScroll>
            {children}
            <ShopDrawer />
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  )
}
