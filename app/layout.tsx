import type { Metadata } from 'next'
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AdminProvider } from './admin-context'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _playfairDisplay = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'FINE CARPENTER MASTER CRAFTSMEN - Premium Handmade Furniture',
  description: 'Luxury handmade furniture and custom carpentry by Fine Carpenter Master Craftsmen. Explore our collection of premium woodwork and bespoke designs.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/favicon.png',
        sizes: 'any',
        // sizes: '14x14',


      },
      {
        url: '/favicon.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: '/favicon.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/favicon.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/favicon.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/favicon.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
          :root {
            --font-heading: ${_playfairDisplay.style.fontFamily};
            --font-body: ${_geist.style.fontFamily};
          }
        `}</style>
      </head>
      <body className="font-sans antialiased">
        <AdminProvider>
          {children}
        </AdminProvider>
        <Analytics />
      </body>
    </html>
  )
}
