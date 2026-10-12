'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './admin.module.css'

const NAV = [
  { href: '/admin', label: 'CMS' },
  { href: '/admin/messages', label: 'Messages' },
]

export default function AdminNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Admin sections">
      {NAV.map((item) => {
        const active = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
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
