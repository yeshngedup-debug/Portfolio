'use client'

/**
 * ArrowButton — module 9960 of the home-page chunk.
 *
 * The pill behind the hero CTA. Two stacked layers: a
 * rounded-t-full highlight that slides up on hover, and the
 * label, which is painted twice (the text node and its
 * data-after pseudo-element) so the hover swap can slide the
 * current label up while the next slides in.
 *
 * It renders a <span>: the hero wraps it in the next/link that
 * is the actual interactive element, so the CTA has exactly one
 * focusable control. (It used to be a <button> nested inside
 * that <a>, which is invalid and ambiguous for assistive tech.)
 */
export default function ArrowButton({
  text,
  ...rest
}: {
  text: string
  [key: string]: unknown
}) {
  return (
    <span
      className="group pointer-events-auto relative flex h-fit w-fit items-center justify-center overflow-hidden rounded-full bg-[var(--color-secondary-300)] px-[var(--space-md)] sm:py-[var(--space-sm)] py-[var(--space-xs)] font-bold uppercase tracking-wide text-[#232322] sm:text-[length:var(--text-base)] text-[length:var(--text-base-small)]"
      {...rest}
    >
      <span className="absolute inset-0 z-10 block overflow-hidden">
        <span className="block h-full w-full translate-y-full rounded-t-[15rem] bg-[var(--color-accent-600)] transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] sm:group-hover:translate-y-0 sm:group-hover:rounded-none" />
      </span>
      <span className="relative z-20 block overflow-hidden transition-all">
        <span
          className="block after:absolute after:left-0 after:block after:translate-y-0 after:transition-all after:duration-500 after:ease-[cubic-bezier(0.77,0,0.175,1)] after:content-[attr(data-after)] sm:group-hover:after:-translate-y-full"
          data-after={text}
        >
          <span className="flex transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] sm:group-hover:-translate-y-full">
            {text}
          </span>
        </span>
      </span>
    </span>
  )
}
