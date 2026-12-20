import type { ReactNode } from 'react'
import type { Book } from '@/content'
import Logo from './logo'

const ART: Record<Book['art'], ReactNode> = {
  network: (
    <>
      <path d="M50 18v30M50 48 20 78M50 48l30 30M20 78v28M80 78v28M20 78h60" />
      {[[50, 18], [50, 48], [20, 78], [80, 78], [20, 106], [80, 106]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="var(--b-spine)" />
      ))}
    </>
  ),
  cylinders: [84, 56, 28].map((y) => (
    <path key={y} d={`M16 ${y}v16c0 8 15 14 34 14s34-6 34-14V${y}`} fill="var(--b-cover)" />
  )).concat([84, 56, 28].map((y) => <ellipse key={`top-${y}`} cx="50" cy={y} rx="34" ry="13" fill="var(--b-cover)" />)),
  frames: [0, 1, 2, 3].map((i) => (
    <g key={i} transform={`translate(${8 + i * 10} ${14 + i * 16})`}>
      <rect width="54" height="42" rx="4" fill="var(--b-cover)" />
      <circle cx={14 + i * 9} cy={30 - [0, 12, 12, 0][i]!} r="6" fill="currentColor" />
    </g>
  )),
  brackets: (
    <>
      <path d="M34 30 10 60l24 30M66 30l24 30-24 30" strokeWidth="5" />
      <path d="M57 22 43 98" strokeWidth="5" stroke="var(--b-spine)" />
    </>
  ),
  table: (
    <>
      <rect x="10" y="24" width="80" height="76" rx="4" />
      <path d="M10 43h80M10 62h80M10 81h80M38 24v76M64 24v76" />
      <path d="M38 43h26v19H38zM64 62h26v19H64zM10 81h28v19H10z" fill="currentColor" />
    </>
  ),
  blocks: [[10, 76], [38, 76], [66, 76], [24, 50], [52, 50], [38, 24]].map(([x, y]) => (
    <rect key={`${x}-${y}`} x={x} y={y} width="24" height="22" rx="3" fill={y === 50 ? 'currentColor' : 'none'} />
  )),
}

/** A flat book, for browsers without WebGL. */
export default function BookCover({ title, by, art }: { title: string; by: string; art: Book['art'] | 'seal' | 'cup' }) {
  return (
    <span className="book-cover">
      <strong>{title}</strong>
      {art === 'seal' || art === 'cup' ? (
        <Logo />
      ) : (
        <svg viewBox="0 0 100 120" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          {ART[art]}
        </svg>
      )}
      <em>{by}</em>
    </span>
  )
}
