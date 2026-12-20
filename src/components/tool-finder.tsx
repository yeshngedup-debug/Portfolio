'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Search } from 'lucide-react'
import { TOOL_AREAS, toolbox } from '@/content'
import { createFlipDots, type FlipDots } from '@/lib/flip-dots'
import { toolLogos } from '@/lib/tool-logos'
import { useCalm } from '@/lib/use-canvas'
import { useMedia } from '@/lib/use-steps'
import FlapText from './flap-text'

const FILTERS = ['All', ...TOOL_AREAS]
const LINE = 330 // on a phone, where a row is when its logo shows: under the display that stays on top
const LONGEST = Math.max(...toolbox.map(({ name }) => name.length))

/** Marks the words that were searched for. */
function Marked({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return text
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  return text.split(new RegExp(`(${escaped.join('|')})`, 'gi')).map((piece, i) => (i % 2 ? <mark key={i}>{piece}</mark> : piece))
}

/**
 * The tools as a departure board. Its rows never move: when something is searched for or an area is picked,
 * the letters flip to the tools that are left and the other rows go blank. The display beside it draws the
 * logo of the tool that is pointed at, in cells of the same kind. On a phone it stays on top, and scrolling points.
 */
export default function ToolFinder() {
  const [area, setArea] = useState('All')
  const [text, setText] = useState('')
  const [turn, setTurn] = useState(0)
  const root = useRef<HTMLElement>(null)
  const board = useRef<HTMLUListElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const display = useRef<FlipDots>(null)
  const [pointed, setPointed] = useState('')
  const narrow = useMedia('(max-width: 1000px)')
  const calm = useCalm()
  const words = useMemo(() => text.toLowerCase().split(/\s+/).filter(Boolean), [text])
  const shown = toolbox.filter((tool) => {
    const searched = `${tool.name} ${tool.area} ${tool.about}`.toLowerCase()
    return (area === 'All' || tool.area === area) && words.every((word) => searched.includes(word))
  })

  const chosen = shown.find(({ name }) => name === pointed) ?? shown[0]
  const name = chosen?.name
  const left = shown.length

  useEffect(() => {
    const made = createFlipDots(canvas.current!)
    display.current = made
    return () => made.dispose()
  }, [])
  useEffect(() => display.current?.setCalm(calm), [calm])
  useEffect(() => {
    const path = name ? toolLogos[name] : ''
    display.current?.show(path === undefined ? { word: name! } : { path })
  }, [name])

  useEffect(() => {
    if (!narrow) return
    const rows = [...board.current!.querySelectorAll<HTMLElement>('li:not([data-empty="true"])')]
    const point = () => {
      if (!board.current) return // the page was left on the way
      const { top, bottom } = board.current.getBoundingClientRect()
      if (bottom < 0 || top > window.innerHeight) return
      // at the end of the page the line comes down to the rows that cannot come up to it
      const ahead = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
      const line = LINE + Math.max(0, LINE - ahead)
      const row = rows.findLast((one) => one.getBoundingClientRect().top <= line)
      if (row) setPointed(row.dataset.tool!)
    }
    window.addEventListener('scroll', point, { passive: true })
    return () => window.removeEventListener('scroll', point)
  }, [narrow, left, area, text])

  // the shelf and the lab above grow once the page knows its size, so a link to the toolbox is followed after that
  useEffect(() => {
    if (window.location.hash !== '#toolbox') return
    const timer = setTimeout(() => root.current?.scrollIntoView({ behavior: 'instant' }), 200)
    return () => clearTimeout(timer)
  }, [])

  // the board turns once when it is scrolled to
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1)?.isIntersecting) return
        seen.disconnect()
        setTurn(1)
      },
      { rootMargin: '0px 0px -30% 0px' },
    )
    seen.observe(board.current!)
    return () => seen.disconnect()
  }, [])

  return (
    <section className="finder" id="toolbox" ref={root} aria-labelledby="toolbox-title">
      <div className="finder-head">
        <h2 id="toolbox-title">Toolbox</h2>
        <div className="finder-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" aria-label="Search the tools I use" placeholder="Search the tools I use" value={text} onChange={(event) => setText(event.target.value)} />
        </div>
        <div className="finder-filters" role="group" aria-label="Filter tools">
          {FILTERS.map((name) => (
            <button key={name} type="button" aria-pressed={name === area} onClick={() => setArea(name)}>
              {name}
            </button>
          ))}
        </div>
        <p role="status">{shown.length ? `${shown.length} ${shown.length === 1 ? 'tool' : 'tools'}` : 'No tools match. Try another word or area.'}</p>
      </div>
      <div className="finder-body">
        <canvas className="finder-display" ref={canvas} aria-hidden="true" />
      <ul className="board" ref={board} style={{ '--cells': LONGEST } as CSSProperties}>
        {toolbox.map((_, row) => {
          const tool = shown[row]
          const flaps = <FlapText text={tool?.name ?? ''} length={LONGEST} lit={words} late={row} turn={turn} calm={calm} />
          return (
            <li key={row} aria-hidden={!tool} data-empty={!tool} data-tool={tool?.name} data-on={!!tool && tool === chosen} onPointerEnter={(event) => tool && event.pointerType === 'mouse' && setPointed(tool.name)} onFocus={() => tool && setPointed(tool.name)}>
              {tool ? (
                <a href={tool.href} aria-label={tool.name}>
                  {flaps}
                </a>
              ) : (
                <span>{flaps}</span>
              )}
              {/* a new element for every tool, so its words come in with the letters */}
              <p key={tool?.name}>{tool && <Marked text={tool.about} words={words} />}</p>
            </li>
          )
        })}
      </ul>
      </div>
    </section>
  )
}
