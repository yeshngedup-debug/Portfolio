import type { ReactNode } from 'react'
import { preload } from 'react-dom'
import '../globals.css'
import Footer from '@/components/footer'
import Header from '@/components/header'
import IntroOverlay from '@/components/fx/intro-overlay'
import LenisProvider from '@/components/fx/lenis'
import { Analytics } from '@vercel/analytics/next'

export const metadata = {
  title: 'Yeshey Ngedup - freelancer',
  description:
    'Portfolio of Yeshey Ngedup — selected works (LHAKGAY, RIGPEL, Phudro Goenpa) showcasing backend architecture, database design, and 2D assets.',
}

/**
 * Root layout — mirrors the export's body order:
 * the intro curtain, the server-rendered header, the
 * page, and the client footer, all inside the Lenis
 * smooth-scroll provider.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  // The export's RSC payload carries these as :HL preload hints.
  // They are load-bearing: the compiled sheet's Inter and
  // "Bebas Neue" range faces are font-display: optional, so they
  // only win if the file is ready almost immediately. Without the
  // preload the hero name falls back to the real Bebas outlines.
  preload('/fonts/Inter-Regular.ttf', { as: 'font', type: 'font/woff2', crossOrigin: '' })
  preload('/fonts/inter-variable.woff2', { as: 'font', type: 'font/woff2', crossOrigin: '' })
  return (
    // The __variable_* classes are the export's next/font class
    // hooks; the compiled stylesheet keys its font variables
    // off them, so they are kept verbatim (body string included).
    <html lang="en" className="__variable_fb8f2c __variable_f910ec">
      <body
        className={`
          font-Inter     
          __variable_a8863e
          __variable_c4ef81
          __variable_f367f3
          antialiased
        `}
      >
        <LenisProvider>
          <IntroOverlay />
          <Analytics />
          <Header />
          {children}
          <Footer />
          {/* eslint-disable react/no-danger */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'LHAKGAY', url: '#' },
                  { '@type': 'ListItem', position: 2, name: 'RIGPEL', url: '#' },
                  { '@type': 'ListItem', position: 3, name: 'Phudro Goenpa', url: 'https://heritage-r6p0.onrender.com/' },
                  { '@type': 'ListItem', position: 4, name: 'Project 04', url: '#' },
                  { '@type': 'ListItem', position: 5, name: 'Project 05', url: '#' },
                ],
              }),
            }}
          />
        </LenisProvider>
      </body>
    </html>
  )
}
