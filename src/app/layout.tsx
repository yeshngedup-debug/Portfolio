import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import Topbar from '@/components/topbar'
import { person, SITE_URL } from '@/content'
import './globals.css'

// Stored here (all under the SIL Open Font License) so builds never depend on a font server.
const sans = localFont({ src: './fonts/inter-tight.woff2', weight: '100 900', variable: '--font-sans' })
const mono = localFont({ src: './fonts/jetbrains-mono.woff2', weight: '100 800', variable: '--font-mono', preload: false })
const serif = localFont({ src: './fonts/instrument-serif.woff2', weight: '400', variable: '--font-serif', preload: false })

const title = `${person.name} | ${person.role}`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${person.name}` },
  description: person.description,
  openGraph: { type: 'website', siteName: person.name, title, description: person.description },
  twitter: { card: 'summary_large_image', title, description: person.description },
}

export const viewport: Viewport = { themeColor: '#f2f2f2' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Topbar />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
