import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { preload } from 'react-dom'
import '../globals.css'
import { requireAdmin } from './guard'
import AdminFadeIn from './admin-fade-in'
import AdminNav from './admin-nav'
import styles from './admin.module.css'

export const metadata: Metadata = {
  title: 'Admin — Yeshey Ngedup freelancer CMS',
  robots: { index: false, follow: false },
}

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
          <aside className={styles.sidebar} aria-label="Admin navigation">
            <p className={styles.brand}>YN · CMS</p>
            <AdminNav />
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
