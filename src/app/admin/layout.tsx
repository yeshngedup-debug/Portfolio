import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { preload } from 'react-dom'
import '../globals.css'
import { requireAdmin } from './guard'
import AdminFadeIn from './admin-fade-in'
import styles from './admin.module.css'

export const metadata: Metadata = {
  title: 'Admin — Yeshey Ngedup CMS',
  robots: { index: false, follow: false },
}

const NAV = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/services', label: 'Services' },
  { href: '/admin/skills', label: 'Skills' },
  { href: '/admin/socials', label: 'Socials' },
  { href: '/admin/settings', label: 'Settings' },
  { href: '/admin/media', label: 'Media' },
  { href: '/admin/messages', label: 'Messages' },
]

/**
 * Admin root layout. No layout above it renders <html>/<body>, so this one
 * does — the same duty login/layout.tsx carries for the auth surface.
 * Metadata robots:noindex because the CMS must never be indexed.
 */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const { email } = await requireAdmin()
  preload('/fonts/Inter-Regular.ttf', { as: 'font', type: 'font/ttf', crossOrigin: '' })
  preload('/fonts/BebasNeue-Regular.ttf', { as: 'font', type: 'font/ttf', crossOrigin: '' })
  return (
    <html lang="en" className="__variable_fb8f2c __variable_f910ec">
      <body className="font-Inter __variable_a8863e __variable_c4ef81 __variable_f367f3 antialiased">
        <div className={styles.shell}>
          <aside className={styles.sidebar}>
            <p className={styles.brand}>yn · cms</p>
            <nav aria-label="Admin sections">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href} className={styles.navLink}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className={styles.user}>{email}</p>
          </aside>
          <main className={styles.main}>
            <AdminFadeIn>{children}</AdminFadeIn>
          </main>
        </div>
      </body>
    </html>
  )
}
