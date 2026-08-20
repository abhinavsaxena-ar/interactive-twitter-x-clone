import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'

const fontDisplay = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})
const fontBody = Inter({
  variable: '--font-body',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Chirp — say it louder',
  description:
    'A bold, playful place to post your thoughts, reply to friends, and explore what the world is buzzing about.',
  openGraph: {
    title: 'Chirp — say it louder',
    description:
      'A bold, playful place to post your thoughts, reply to friends, and explore what the world is buzzing about.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Chirp — say it louder',
    description:
      'A bold, playful place to post your thoughts, reply to friends, and explore what the world is buzzing about.',
  },
}

export const viewport: Viewport = {
  themeColor: '#f7efe2',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
