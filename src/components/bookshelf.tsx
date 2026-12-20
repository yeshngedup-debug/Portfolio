'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { certificates, competitions, person, services, toolkit, type Award, type Book } from '@/content'
import type { LibraryScene } from '@/lib/library-scene'
import { useScene } from '@/lib/use-scene'
import { clamp, settle, useGlide, useSteps } from '@/lib/use-steps'
import AwardDialog from './award-dialog'
import BookCover from './book-cover'

type Cloth = Pick<Book, 'cover' | 'spine' | 'spineInk' | 'ink'>
type Shelved = Cloth & { title: string; by: string; summary?: string; lines: string[]; art: Book['art'] | 'seal' | 'cup'; award?: Award }

/** The cloth of the books about awards. They take turns. */
const CUPS: Cloth[] = [
  { cover: '#6b2137', spine: '#c99a2e', spineInk: '#1c1c1c', ink: '#ffe6c2' },
  { cover: '#1f4a63', spine: '#12303f', ink: '#f4ead2' },
]
const SEALS: Cloth[] = [
  { cover: '#efe4cb', spine: '#8f2f1b', ink: '#3a1a10' },
  { cover: '#1c3157', spine: '#c99a2e', spineInk: '#1c1c1c', ink: '#f4ead2' },
]
const written = ({ items, ...book }: Book): Shelved => ({ ...book, by: person.name, lines: items })
const won = (awards: Award[], cloths: Cloth[], art: 'seal' | 'cup') =>
  awards.map((award, i): Shelved => {
    const { title, by, year, summary, result, prize } = award
    return { ...cloths[i % cloths.length]!, title, by: `${by}, ${year}`, summary, lines: [result, prize].filter((line) => line !== undefined), art, award }
  })

const GROUPS = [
  { id: 'services', name: 'What I do', books: services.map(written) },
  { id: 'toolkit', name: 'Toolkit', books: toolkit.map(written) },
  { id: 'competitions', name: 'Competitions', books: won(competitions, CUPS, 'cup') },
  { id: 'certificates', name: 'Certificates', books: won(certificates, SEALS, 'seal') },
]
const BOOKS = GROUPS.flatMap(({ books }) => books)
/** Where each group starts. */
const FIRST = GROUPS.map((_, i) => GROUPS.slice(0, i).reduce((sum, { books }) => sum + books.length, 0))

const colours = ({ cover, spine, spineInk = '#fff', ink }: Cloth) => ({ '--b-cover': cover, '--b-spine': spine, '--b-spine-ink': spineInk, '--b-ink': ink }) as CSSProperties

/**
 * Every book on one shelf. Scrolling takes them down one after the other: a book opens, its pages turn,
 * and what it is about stands up from the paper, in a room of its colour. Pressing one on the shelf goes to
 * it. On a phone the open book stays on top while the words scroll past under it.
 */
export default function Bookshelf() {
  const { root, step: current, pinned, narrow, pick, show } = useSteps({ phone: '.reading-text article' })
  const [award, setAward] = useState<Award | null>(null)
  const scene = useRef<LibraryScene>(null)
  const walked = useRef<number>(null)
  const last = BOOKS.length - 1

  const stage = useScene<HTMLDivElement>(async (host, onLost) => {
    const { createLibraryScene } = await import('@/lib/library-scene')
    const volumes = BOOKS.map(({ title, by, lines, art, award: prize, cover, spine, spineInk = '#fff', ink }) => ({ title, by, lines, photo: prize?.photos[0]?.src, cover, spine, spineInk, ink, ornament: art }))
    const made = await createLibraryScene(host, volumes, onLost)
    scene.current = made
    made.walk(walked.current)
    return made
  }, current)

  useGlide(root, pinned, (at) => {
    const place = settle(at, last)
    walked.current = place
    show(Math.round(place))
    root.current!.querySelectorAll<HTMLElement>('.reading-text article').forEach((article, i) => {
      const away = i - place
      article.style.opacity = clamp(1 - (Math.abs(away) - 0.1) * 2.4).toFixed(3)
      article.style.transform = `translateY(${(away * 90).toFixed(1)}px)`
    })
    scene.current?.walk(place)
  })
  useEffect(() => {
    if (pinned) return
    walked.current = null
    scene.current?.walk(null)
    root.current?.querySelectorAll('.reading-text article').forEach((article) => article.removeAttribute('style'))
  }, [pinned, root])

  // a link such as /library#competitions opens the first book of that group
  const latest = useRef(pick)
  useEffect(() => {
    latest.current = pick
  })
  useEffect(() => {
    const open = () => {
      const group = GROUPS.findIndex(({ id }) => `#${id}` === window.location.hash)
      if (group >= 0) latest.current(Math.min(FIRST[group]!, last))
    }
    // once it is known how the page is laid out
    const timer = setTimeout(open, 200)
    window.addEventListener('hashchange', open)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('hashchange', open)
    }
  }, [last])

  return (
    <div className="steps books" ref={root} data-pinned={pinned} style={{ '--steps': BOOKS.length } as CSSProperties}>
      {BOOKS.map(({ title }, i) => (
        <i key={title} className="step-mark" style={{ '--i': i } as CSSProperties} aria-hidden="true" />
      ))}
      <div className="steps-view">
        <div className="reading" style={colours(BOOKS[current]!)}>
          <div className="reading-stage" ref={stage}>
            <div className="reading-spot" aria-hidden="true">
              <BookCover title={BOOKS[current]!.title} by={BOOKS[current]!.by} art={BOOKS[current]!.art} />
            </div>
            <div className="reading-shelf">
              {GROUPS.map(({ id, name, books }, group) => (
                <section key={id} aria-labelledby={`shelf-${id}`}>
                  {books.length ? (
                    <ul>
                      {books.map((book, i) => {
                        const index = FIRST[group]! + i
                        return (
                          <li key={book.title}>
                            <button className="book" type="button" aria-pressed={index === current} aria-label={book.title} style={colours(book)} onClick={() => pick(index)}>
                              <BookCover title={book.title} by={book.by} art={book.art} />
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <p>They will be added here.</p>
                  )}
                  <h2 id={`shelf-${id}`}>{name}</h2>
                </section>
              ))}
            </div>
          </div>
          <section className="reading-text" aria-label="The open book" aria-live={narrow ? 'off' : 'polite'}>
            {BOOKS.map(({ title, by, summary, lines, award: prize }, i) => (
              <article key={title} data-on={i === current}>
                <div className="hold">
                  <h3>{title}</h3>
                  {prize && <p>{by}</p>}
                  {summary && <p>{summary}</p>}
                  <ul>
                    {lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  {prize && prize.photos.length > 0 && (
                    <button type="button" aria-haspopup="dialog" onClick={() => setAward(prize)}>
                      See the photos
                    </button>
                  )}
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
      {award && <AwardDialog award={award} onClose={() => setAward(null)} />}
    </div>
  )
}
