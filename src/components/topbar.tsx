'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { links, person } from '@/content'
import { setMotion, useCalm } from '@/lib/use-canvas'
import Logo from './logo'

const TABS = [
  { href: '/', label: 'Dashboard', short: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/library', label: 'Library' },
  { href: '/collaborations', label: 'Collabs' },
  { href: '/profile', label: 'Profile' },
  { href: '/contact', label: 'Contact' },
]

function Menu() {
  const [open, setOpen] = useState(false)
  const calm = useCalm()
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    const onOutside = (event: Event) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
    }
  }, [open])

  return (
    <div className="menu" ref={root} data-calm={calm}>
      <button
        ref={button}
        className="menu-btn"
        type="button"
        aria-expanded={open}
        aria-controls="menu-panel"
        aria-label="Links and settings"
        onClick={() => setOpen(!open)}
      >
        <span className="menu-dots" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
      <ul className="menu-panel" id="menu-panel" inert={!open}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>
              {link.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={() => setMotion(calm)}>
            {calm ? 'Play motion' : 'Pause motion'}
            {calm ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </li>
      </ul>
    </div>
  )
}

export default function Topbar() {
  const pathname = usePathname()
  const index = TABS.findIndex((tab) => tab.href === pathname)

  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <Logo />
        <span>{person.name}</span>
      </Link>
      <nav className="tabs" aria-label="Main" style={{ '--count': TABS.length, '--index': index } as CSSProperties}>
        {index >= 0 && <span className="tabs-pill" aria-hidden="true" />}
        {TABS.map((tab) => (
          <Link key={tab.href} href={tab.href} aria-current={tab.href === pathname ? 'page' : undefined}>
            <span className={tab.short && 'tab-long'}>{tab.label}</span>
            {tab.short && <span className="tab-short">{tab.short}</span>}
          </Link>
        ))}
      </nav>
      <Menu />
    </header>
  )
}
