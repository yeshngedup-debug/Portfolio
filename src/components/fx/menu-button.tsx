'use client'

import gsap from 'gsap'
import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useLenis } from './lenis'
import LinkWithArrow from './link-with-arrow'
import { useMotionAllowed } from './reduced-motion'
import ScrambleText from './scramble-text'
import CustomCursor from './custom-cursor'

const MENU_ITEMS = ['Home', 'Services', 'Works', 'About', 'Contact']

/**
 * MobileMenu — the `H` component of the home-page chunk.
 *
 * The full-screen takeover that slides in from the right.
 * Rendered only while the menu button is visible; its x
 * transform is driven by gsap (in: 100% → 0 over 1.3s
 * power3.out; out: → 100% over 1s, then display:none).
 */
function MobileMenu({
  isOpen,
  setIsOpen,
  triggerRef,
}: {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  triggerRef: React.RefObject<HTMLButtonElement | null>
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const wasOpen = useRef(false)
  const motionAllowed = useMotionAllowed()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.killTweensOf(el)
    if (!motionAllowed) {
      // Reduced motion: no slide — show/hide instantly.
      el.style.display = isOpen ? 'flex' : 'none'
      if (isOpen) el.style.transform = 'translateX(0px)'
      return
    }
    if (isOpen) {
      el.style.display = 'flex'
      gsap.fromTo(el, { x: '100%' }, { x: '0%', duration: 1.3, ease: 'power3.out' })
    } else {
      gsap.to(el, {
        x: '100%',
        duration: 1,
        ease: 'power3.out',
        onComplete: () => {
          if (el) el.style.display = 'none'
        },
      })
    }
  }, [isOpen, motionAllowed])

  // Dialog semantics: focus moves into the panel on open, Tab is trapped
  // inside it, Escape closes, and focus returns to the trigger on close.
  useEffect(() => {
    const el = ref.current
    if (!isOpen || !el) return
    const focusables = () =>
      Array.from(el.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
    focusables()[0]?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setIsOpen(false)
        return
      }
      if (e.key !== 'Tab') return
      const nodes = focusables()
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (!first || !last) return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    el.addEventListener('keydown', onKeyDown)
    return () => el.removeEventListener('keydown', onKeyDown)
  }, [isOpen, setIsOpen])

  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true
    } else if (wasOpen.current) {
      wasOpen.current = false
      triggerRef.current?.focus()
    }
  }, [isOpen, triggerRef])

  return (
    <div
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed top-0  right-0 z-[99999999] h-screen w-screen justify-end backdrop-blur-xl text-[var(--color-accent-200)]"
      style={{ display: 'none' }}
    >
      {!isOpen && <CustomCursor />}
      <div className=" w-full relative z-20 flex max-w-2xl flex-col justify-end overflow-hidden rounded-md xl:max-w-3xl 3xl:max-w-4xl ">
        <nav className="relative h-full px-[var(--space-md)] text-[length:var(--text-menu)] font-[700] uppercase leading-[100%] sm:px-[var(--space-xl)]">
          <ul className="flex h-full flex-col justify-center gap-y-[var(--space-3xs)]">
            {MENU_ITEMS.map((item) => (
              <li key={item} className="relative flex w-fit cursor-pointer items-center">
                <LinkWithArrow
                  onClick={() => setIsOpen(false)}
                  href={`#${item}`}
                  className="relative inline-block text-[length:var(--text-menu)] text-[var(--color-accent-200)] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[var(--color-accent-200)] after:transition-all after:duration-500 hover:after:w-full"
                >
                  {item}
                </LinkWithArrow>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-start justify-start gap-y-[var(--space-md)] px-[var(--space-md)] pb-[var(--space-md)] sm:px-[var(--space-xl)] sm:pb-[var(--space-xl)]">
          <div className="flex flex-col">
            <span className="text-left text-[length:var(--text-base-small)] font-bold text-[--color-secondary-50] 2xl:text-[length:var(--text-base-small)]">
              EMAIL ADDRESS
            </span>
            <a
              href="mailto:yeshngedup@gmail.com"
              onClick={() => setIsOpen(false)}
              className="link-text relative block h-fit overflow-hidden font-mono font-medium"
            >
              {' '}
              <LinkWithArrow>yeshngedup@gmail.com</LinkWithArrow>
            </a>
          </div>
          <ul className="flex flex-nowrap justify-start gap-x-[var(--space-2xs)]">
            <LinkWithArrow
              target="_blank"
              href="https://linkedin.com/in/yeshey-ngedup-644489414"
            >
              LinkedIn
            </LinkWithArrow>
            <LinkWithArrow target="_blank" href="https://github.com/yeshngedup-debug">
              Github
            </LinkWithArrow>
          </ul>
        </div>
      </div>
    </div>
  )
}

/**
 * MenuButton — the `z` component.
 *
 * The floating hamburger (fixed top-9 right-8) that
 * appears once #Services scrolled into view (the
 * ServicesSection passes `show`). Framer-motion
 * scales it in; while the menu is open it stops the
 * Lenis instance so the takeover cannot scroll.
 */
export default function MenuButton({ show }: { show: boolean }) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const lenis = useLenis()

  useEffect(() => {
    if (lenis) {
      if (open) lenis.stop()
      else lenis.start()
    }
  }, [open, lenis])

  const lineProps = {
    stroke: 'black',
    strokeWidth: '2',
    strokeLinecap: 'round' as const,
    transition: { duration: 0.3 },
    style: { transformOrigin: '17.5px 17.5px' },
  }

  return (
    <div className="relative">
      {show && (
        <MobileMenu isOpen={open} setIsOpen={setOpen} triggerRef={triggerRef} />
      )}
      <motion.button
        ref={triggerRef}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-hidden={show ? undefined : true}
        tabIndex={show ? 0 : -1}
        initial={{ opacity: 0, scale: 0 }}
        animate={
          show
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0, pointerEvents: 'none' }
        }
        transition={{ duration: 0.3 }}
        className="fixed top-9 right-8 z-[99999999] p-3 bg-[var(--color-accent-400)] rounded-full shadow-lg"
        onClick={() => setOpen(!open)}
        style={{ cursor: 'pointer' }}
      >
        <svg width={35} height={35} viewBox="0 0 35 35">
          <motion.line
            x1={2}
            y1={13.5}
            x2={33}
            y2={13.5}
            {...lineProps}
            animate={{ translateY: 4 * Number(open), rotate: 45 * Number(open) }}
          />
          <motion.line
            x1={2}
            y1={21.5}
            x2={33}
            y2={21.5}
            {...lineProps}
            animate={{
              translateY: open ? -4 : 0,
              rotate: open ? -45 : 0,
            }}
          />
        </svg>
      </motion.button>
    </div>
  )
}
