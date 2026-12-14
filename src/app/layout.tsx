import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './console.css'
import { Schema } from '@/components/seo/Schema'

export const metadata: Metadata = {
  metadataBase: new URL('https://abdulbasit23415.vercel.app'),
  title: 'Abdul Basit | AI Implementation & Automation Specialist',
  description: 'Abdul Basit designs AI workflows, API integrations and business process automation with Python, Next.js and PostgreSQL.',
  keywords: ['AI Engineer', 'Full-Stack Developer', 'Data Scientist', 'Machine Learning', 'Next.js', 'Python', 'Abdul Basit'],
  authors: [{ name: 'Abdul Basit', url: 'https://abdulbasit23415.vercel.app' }],
  creator: 'Abdul Basit',
  generator: 'Next.js',
  alternates: { canonical: '/' },
  twitter: { card: 'summary_large_image' },
  openGraph: {
    title: 'Abdul Basit | AI Implementation & Automation Specialist',
    description: 'Abdul Basit designs AI workflows, API integrations and business process automation with Python, Next.js and PostgreSQL.',
    url: 'https://abdulbasit23415.vercel.app',
    siteName: 'Abdul Basit Portfolio',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080b0e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark console">
      <head>
        <Schema />
      </head>
      <body className="antialiased bg-background text-foreground font-sans noise-overlay">
        <a className="skip-link" href="#home">Skip to content</a>
        {children}
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
