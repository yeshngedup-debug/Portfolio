/**
 * The three sticky service cards, verbatim from the home-page
 * chunk's `R` component (incl. its quirks: only the first tech
 * row of each card carries the heading-4 size and a leading
 * class space; trailing " " text children appear only where the
 * chunk has them).
 */

type Card = {
  index: string
  className: string
  style?: React.CSSProperties
  title: string
  titleTrailingSpace: boolean
  body: string
  bodyTrailingSpace: boolean
  rows: [string, string, string]
  firstRowTrailingSpace: boolean
}

const CARDS: Card[] = [
  {
    index: '(01)',
    className:
      'sticky border-t border-t-[var(--color-secondary-300)] bg-[var(--color-secondary-400)] mb-[21.5em] c324:mb-[23em] c343:mb-[23.5em] c358:mb-[25em] c360:mb-[23em] c370:mb-[21em] cs3:mb-[19em]  c387:mb-[19.2em] cs5:mb-[18.2em] cs4:mb-[18em] sm:mb-[19em] md:mb-[19em]  cs1:mb-[18.5em] lg:mb-[20.1em]',
    style: { top: '20vh' },
    title: 'Backend Development',
    titleTrailingSpace: true,
    body: 'I design and build reliable server-side systems, APIs, and services. I work with modern stacks to build backends that are scalable, maintainable, and ready for real-world users.',
    bodyTrailingSpace: true,
    rows: ['Golang, JavaScript, Python', 'Node.js, Nest.js, Supabase', 'REST APIs, Docker, Git'],
    firstRowTrailingSpace: true,
  },
  {
    index: '(02)',
    className:
      'sticky border-t border-t-[var(--color-secondary-300)]  bg-[var(--color-secondary-400)] mb-[15.5em] c343:mb-[17.5em] c358:mb-[16.5em] c360:mb-[15em] c370:mb-[16em] cs3:mb-[13.1em] c387:mb-[13em] cs5:mb-[13em]  cs4:mb-[13em] cs2:mb-[13.2em] sm:mb-[13em] md:mb-[13.5em] cs1:mb-[13em]  lg:mb-[14em] top-[calc(20vh+7em)] cs2:top-[calc(20vh+7em)] sm:top-[calc(20vh+6em)] md:top-[calc(20vh+8em)] cs1:top-[calc(20vh+6em)] lg:top-[calc(20vh+7em)]',
    title: 'Database Design',
    titleTrailingSpace: false,
    body: 'I design clean, well-structured schemas and write optimized queries that scale. From relational to document stores, I keep data consistent, secure, and fast.',
    bodyTrailingSpace: false,
    rows: ['PostgreSQL, MySQL, MongoDB', 'Supabase, Firebase, Prisma', 'ERD, Indexing, Data Modeling'],
    firstRowTrailingSpace: false,
  },
  {
    index: '(03)',
    className:
      'sticky border-t border-t-[var(--color-secondary-300)] bg-[var(--color-secondary-400)] mb-[7.5em] cs1:mb-[7em] lg:mb-[7em] top-[calc(20vh+17em)]',
    title: '2D Asset Creation & Animation',
    titleTrailingSpace: false,
    body: 'I create original 2D assets and bring them to life with clean animation. From sprites and illustrations to motion design, I craft visuals that are consistent, optimized, and production-ready.',
    bodyTrailingSpace: true,
    rows: ['Sprite Design & Illustration', 'Animation & Motion Design', 'Optimized Asset Pipelines'],
    firstRowTrailingSpace: false,
  },
]

const FIRST_ROW =
  ' flex items-start gap-x-[var(--space-sm)] py-[var(--space-3xs)] font-bold text-[var(--color-accent-500)] xl:gap-x-[var(--space-md)] xl:py-[var(--space-2xs)] text-[length:var(--text-heading-4)]'
const OTHER_ROW =
  'flex items-start gap-x-[var(--space-sm)] py-[var(--space-3xs)] font-bold text-[var(--color-accent-500)] xl:gap-x-[var(--space-md)] xl:py-[var(--space-2xs)]'

export default function ServicesCards() {
  return (
    <div className="w-full pt-[var(--space-lg)]">
      <div className="mt-12 gap-y-16 flex flex-col justify-between bg-[var(--color-secondary-400)]">
        {CARDS.map((card) => (
          <div key={card.index} className={card.className} style={card.style}>
            <div className="flex grid-cols-12 items-center justify-start gap-x-[var(--space-xs)] text-left text-[length:var(--text-heading-2)] font-semibold text-[var(--color-accent-400)] md:grid md:justify-between md:gap-x-[var(--gap-fluid)]">
              <span className="col-span-2">{card.index}</span>
              <h3 className="col-span-8 col-start-6 py-[var(--space-md)] 2xl:py-[var(--space-sm)]">
                {card.title}
                {card.titleTrailingSpace && ' '}
              </h3>
            </div>
            <div className="grid-gap relative flex min-h-[30vh] flex-col place-items-start pt-[var(--space-3xs)] md:grid md:min-h-[40vh] md:grid-cols-12">
              <div className="col-span-7 col-start-6 flex w-full flex-col gap-y-[var(--space-sm)] pt-[var(--space-sm)] text-[length:var(--text-heading-4)]">
                <p className="max-w-[40ch] text-balance text-[length:var(--text-base)] font-medium text-[var(--color-secondary-50)]">
                  {card.body}
                  {card.bodyTrailingSpace && ' '}
                </p>
                <div className="flex flex-col divide-y divide-[var(--color-secondary-200)]">
                  {card.rows.map((row, i) => (
                    <span key={row} className={i === 0 ? FIRST_ROW : OTHER_ROW}>
                      <span className="font-mono text-[length:var(--text-base)] font-medium leading-[200%] text-[var(--color-secondary-75)]">
                        {'0'}
                        {String(i + 1)}
                      </span>
                      {row}
                      {i === 0 && card.firstRowTrailingSpace && ' '}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="block h-[8em]" aria-hidden="true" />
      </div>
    </div>
  )
}
