'use client'

import Link from 'next/link'

/**
 * The chunk joins classes with clsx (module 2596) — no conflict
 * resolution, so e.g. `block` and a caller's `flex` both survive,
 * exactly as on the live page. twMerge would drop `block`.
 */
const join = (...parts: Array<string | undefined>) => parts.filter(Boolean).join(' ')

/**
 * LinkWithArrow — module 9178 of the home-page chunk.
 *
 * A two-span slide-over link: the label sits in a pair of
 * stacked spans (the second, absolute, is the hover state)
 * that translate on group-hover with the chunk's easing
 * cubic-bezier(0.19,1,0.22,1). Renders a next/link when
 * given an href, a plain span otherwise.
 *
 * The base strings carry the chunk's exact (extra) spaces —
 * class attributes are whitespace-split, so the spacing is
 * cosmetic, but it is kept verbatim.
 */
export default function LinkWithArrow({
  href,
  children,
  className,
  ...rest
}: {
  href?: string
  children: React.ReactNode
  className?: string
  [key: string]: unknown
}) {
  let merged = join(
    'group relative block h-fit   overflow-hidden font-medium select-none',
    className,
  )
  if (href) {
    merged = join(
      'group relative block h-fit  overflow-hidden font-medium cursor-pointer select-none',
      className,
    )
  }

  const content = (
    <>
      <span className="block w-full transition-transform duration-[0.4s] ease-[cubic-bezier(0.19,1,0.22,1)] translate-y-0 group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 w-full block transition-transform duration-[0.4s] ease-[cubic-bezier(0.19,1,0.22,1)] translate-y-full group-hover:translate-y-0"
      >
        {children}
      </span>
    </>
  )

  return href ? (
    <Link href={href} className={merged} {...rest}>
      {content}
    </Link>
  ) : (
    <span className={merged} {...rest}>
      {content}
    </span>
  )
}
