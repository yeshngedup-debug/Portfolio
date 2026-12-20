import Link from 'next/link'
import type { CSSProperties } from 'react'
import { collaborations, projects } from '@/content'

const COUNTS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const inWords = (count: number) => COUNTS[count] ?? String(count)

const live = projects.find((project) => project.href)
const events = collaborations.filter((item) => item.group)
const teams = new Set(events.map((item) => item.group)).size

const SENTENCE: { text: string; href?: string }[] = [
  { text: 'Third place out of 24 teams', href: '/library#competitions' },
  { text: 'at the AI4Tarayana Challenge,' },
  { text: `${inWords(events.length)} events`, href: '/collaborations' },
  { text: `with ${inWords(teams)} teams in 2026${live ? ', and' : ''}` },
  ...(live ? [{ text: 'a website you can visit', href: live.href }] : []),
]
const WORDS = SENTENCE.reduce((sum, { text }) => sum + text.split(' ').length, 0)

/** Words that light up one after the other. `from` is how many came before. */
const Words = ({ text, from }: { text: string; from: number }) =>
  text.split(' ').map((word, i) => (
    <span key={i} style={{ '--at': (from + i) / WORDS } as CSSProperties}>
      {i > 0 && ' '}
      {word}
    </span>
  ))

const ACROSS = 40
const ROWS = 3

/** An edge of the field: squares that fill up, the rows next to the field first. */
const Edge = ({ side }: { side: 'top' | 'bottom' }) => (
  <div className="results-edge" data-side={side} aria-hidden="true">
    {Array.from({ length: ACROSS * ROWS }, (_, i) => {
      const row = Math.floor(i / ACROSS)
      const away = side === 'top' ? ROWS - 1 - row : row
      // the same spread every time, without looking like a pattern
      const chance = (Math.imul(i + 7, 2654435761) >>> 0) / 2 ** 32
      return <i key={i} style={{ '--at': ((away + chance) / ROWS).toFixed(2) } as CSSProperties} />
    })}
  </div>
)

/** What a visitor can check for themselves, as one sentence that links to each proof. It fills in as it is scrolled through. */
export default function Results() {
  return (
    <section className="results" aria-label="Results so far">
      <Edge side="top" />
      <p>
        {SENTENCE.map(({ text, href }, i) => {
          const from = SENTENCE.slice(0, i).reduce((sum, part) => sum + part.text.split(' ').length, 0)
          const words = <Words text={text} from={from} />
          return (
            <span key={text}>
              {i > 0 && ' '}
              {href?.startsWith('/') ? <Link href={href}>{words}</Link> : href ? <a href={href}>{words}</a> : words}
            </span>
          )
        })}
        .
      </p>
      <Edge side="bottom" />
    </section>
  )
}
