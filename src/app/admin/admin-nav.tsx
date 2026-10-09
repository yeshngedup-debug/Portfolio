'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './admin.module.css'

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
 * Sidebar navigation. Client-side so the current section can be marked
 * with aria-current="page" and the .navLinkActive pill, so keyboard and
 * screen-reader users always know where they are. Exact match for the
 * overview root; prefix match for the section pages.
 */
export default function AdminNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Admin sections">
      {NAV.map((item) => {
        const active =
          item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.navLink}${active ? ` ${styles.navLinkActive}` : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}