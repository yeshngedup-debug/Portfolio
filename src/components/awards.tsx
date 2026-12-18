'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { person, type Award, type Book } from '@/content'
import { useBookScene } from '@/lib/use-book-scene'
import Logo from './logo'
import Modal from './modal'
import { colours } from './shelf'

type Cloth = Pick<Book, 'cover' | 'spine' | 'spineInk' | 'ink'>
type Kind = 'seal' | 'cup'

const CLOTHS: Record<Kind, Cloth[]> = {
  seal: [
    { cover: '#efe4cb', spine: '#8f2f1b', ink: '#3a1a10' },
    { cover: '#1c3157', spine: '#c99a2e', spineInk: '#1c1c1c', ink: '#f4ead2' },
    { cover: '#23524a', spine: '#14332e', ink: '#f4ead2' },
  ],
  cup: [
    { cover: '#1f1f22', spine: '#b4472b', ink: '#f0c24f' },
    { cover: '#b4472b', spine: '#8f2f1b', ink: '#fff1e0' },
    { cover: '#b9cfe6', spine: '#2a4f86', ink: '#14284a' },
  ],
}

function AwardDialog({ award, onClose }: { award: Award; onClose: () => void }) {
  const [shown, setShown] = useState(0)
  const titleId = useId()
  const photo = award.photos[shown]

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      {photo && (
        <div className="award-stage">
          <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="760px" />
        </div>
      )}
      <div className="modal-body">
        {award.photos.length > 1 && (
          <div className="chips award-photos" role="group" aria-label="Photos">
            {award.photos.map(({ src, label }, i) => (
              <button key={src} className="chip chip-plain" type="button" aria-pressed={i === shown} onClick={() => setShown(i)}>
                {label}
              </button>
            ))}
          </div>
        )}
        <small>
          {award.by}, {award.year}
        </small>
        <h2 id={titleId}>{award.title}</h2>
        {award.summary && <p>{award.summary}</p>}
        {(award.result || award.prize) && (
          <dl className="award-facts">
            {award.result && (
              <div>
                <dt>Result</dt>
                <dd>{award.result}</dd>
              </div>
            )}
            {award.prize && (
              <div>
                <dt>Prize</dt>
                <dd>{award.prize}</dd>
              </div>
            )}
          </dl>
        )}
        {photo && (
          <a className="btn" href={photo.src} target="_blank" rel="noreferrer">
            Open full size
            <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </Modal>
  )
}

/** Certificates or competitions as a shelf of books, like `Shelf`. */
export default function Awards({ awards, kind, empty }: { awards: Award[]; kind: Kind; empty: string }) {
  const [open, setOpen] = useState<Award | null>(null)
  const cloths = CLOTHS[kind]
  const books = awards.length
    ? awards.map((award, i) => ({ award, title: award.title, by: `${award.by}, ${award.year}`, ...cloths[i % cloths.length]! }))
    : cloths.map((cloth) => ({ award: null, title: 'Coming soon', by: person.name, ...cloth }))
  const host = useBookScene(books.map(({ spineInk = '#fff', ...book }) => ({ ...book, spineInk, ornament: kind })))

  return (
    <div className="lib-card rise" ref={host}>
      {!awards.length && <p className="sr-only">{empty}</p>}
      <ul className="shelf" aria-hidden={!awards.length}>
        {books.map(({ award, title, by, ...cloth }, i) => {
          const photo = award?.photos[0]
          const faces = (
            <>
              <span className="book-cover">
                <strong>{title}</strong>
                <span className="book-art">{photo ? <Image src={photo.src} alt="" fill sizes="400px" /> : <Logo />}</span>
                <em>{by}</em>
              </span>
              <span className="book-spine">
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span>{title}</span>
              </span>
            </>
          )
          return (
            <li key={`${title}-${i}`}>
              {award ? (
                <button className="book" type="button" aria-haspopup="dialog" aria-label={title} style={colours(cloth)} onClick={() => setOpen(award)}>
                  {faces}
                </button>
              ) : (
                <div className="book" style={colours(cloth)}>
                  {faces}
                </div>
              )}
            </li>
          )
        })}
      </ul>
      {open && <AwardDialog award={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
