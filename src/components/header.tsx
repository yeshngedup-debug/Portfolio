import Reveal from '@/components/fx/reveal'

const NAV = [
  { label: 'Services', href: '/#Services' },
  { label: 'Works', href: '/#Works' },
  { label: 'About', href: '/#About' },
  { label: 'Contact', href: '/#Contact' },
]

/**
 * Header — the server component as the export's RSC flight
 * payload describes it. The static HTML carries a stale
 * server render ("Database Engineer", 600ms reveal); on
 * hydration React renders the flight version below, which is
 * what the live page (and the fidelity baseline) shows.
 *
 * Class strings keep the payload's stray spaces verbatim.
 */
export default function Header() {
  return (
    <header className="absolute top-0 z-40 w-full">
      <div className=" section-padding-x mt-[var(--space-md)] flex flex-row items-start justify-between gap-x-[var(--gap-fluid)] lg:grid lg:grid-cols-12 lg:items-center ">
        <div className="col-span-8 flex flex-col items-start gap-x-[var(--space-2xl)] gap-y-[var(--space-3xs)] lg:flex-row lg:items-center">
          <span className=" block w-fit max-w-[14ch] text-balance font-medium leading-snug text-[var(--color-secondary-100)] text-[length:var(--text-base)] sm:max-w-max md:text-[length:var(--text-base-small)] 2xl:text-[length:var(--text-base)] ">
            <Reveal delay={1500}>Web Developer &amp; Designer</Reveal>
          </span>
        </div>
        <nav className="col-span-4 flex justify-end text-[length:var(--text-base)] md:text-[length:var(--text-base-small)] 2xl:text-[length:var(--text-base)] ">
          <ul className=" m-0 flex flex-col items-start text-[var(--color-secondary-100)] gap-y-[var(--space-3xs)] md:flex-row md:items-center md:gap-x-[var(--space-2xs)] md:gap-y-0 font-medium  ">
            {NAV.map((item) => (
              <Reveal
                key={item.label}
                as="li"
                delay={1500}
                className="flex leading-normal  md:leading-snug"
              >
                <a
                  className="group relative block h-fit  overflow-hidden font-medium cursor-pointer select-none"
                  href={item.href}
                >
                  <span className="block w-full transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] translate-y-0 group-hover:-translate-y-full">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 w-full block transition-transform duration-[0.4s] ease-[cubic-bezier(.51,.92,.24,1.15)] translate-y-full group-hover:translate-y-0"
                  >
                    {item.label}
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
