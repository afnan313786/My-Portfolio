import type React from 'react'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Outfit, Cormorant_Garamond, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { SiteBackground } from '@/components/site-background'
import { Navbar } from '@/components/navbar'
import { WhatsAppButton } from '@/components/whatsapp-button'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Muhammad Afnan Nawaz — Hafiz-e-Quran & AI Developer',
  description:
    'Portfolio of Muhammad Afnan Nawaz — Hafiz-e-Quran and Islamic Scholar with a background in Robotics & Artificial Intelligence, specializing in web development and intelligent digital solutions.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#12131f',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${outfit.variable} ${cormorant.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans antialiased overflow-x-hidden">
        <SiteBackground />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
