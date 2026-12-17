'use client'

import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Radar } from 'lucide-react'
import type { Story } from '@/lib/news'
import { useCalm, useCanvas, type Frame } from '@/lib/use-canvas'

const LEADS = 5
const SWEEP = 0.9 // radians a second
const FULL = Math.PI * 2

// in UTC, so the server and every visitor print the same day
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

/** The most discussed stories, one at a time, each a blip on a radar screen. */
function Lead({ stories }: { stories: Story[] }) {
  const calm = useCalm()
  const [current, setCurrent] = useState(0)
  const [held, setHeld] = useState(false)
  const story = stories[current]!

  useEffect(() => {
    if (calm || held) return
    const timer = setTimeout(() => setCurrent((current + 1) % stories.length), 7000)
    return () => clearTimeout(timer)
  }, [calm, held, current, stories.length])

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, { w, h, t }: Frame) => {
      const radius = Math.min(w * 0.42, h * 0.62)
      const cx = w * 0.72
      const cy = h * 0.4
      const angle = (t * SWEEP) % FULL

      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgb(255 255 255 / .12)'
      for (const ring of [0.25, 0.5, 0.75, 1]) {
        ctx.beginPath()
        ctx.arc(cx, cy, radius * ring, 0, FULL)
        ctx.stroke()
      }
      ctx.beginPath()
      for (let i = 0; i < 4; i++) {
        const spoke = (i * Math.PI) / 4
        ctx.moveTo(cx - Math.cos(spoke) * radius, cy - Math.sin(spoke) * radius)
        ctx.lineTo(cx + Math.cos(spoke) * radius, cy + Math.sin(spoke) * radius)
      }
      ctx.stroke()

      // the beam, brightest at its front edge
      const beam = ctx.createConicGradient(angle, cx, cy)
      beam.addColorStop(0, 'rgb(242 184 75 / 0)')
      beam.addColorStop(0.78, 'rgb(242 184 75 / 0)')
      beam.addColorStop(1, 'rgb(242 184 75 / .42)')
      ctx.fillStyle = beam
      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, FULL)
      ctx.fill()

      for (let i = 0; i < stories.length; i++) {
        const at = (i * 2.4 + 0.6) % FULL
        const reach = radius * (0.35 + ((i * 37) % 50) / 100)
        const x = cx + Math.cos(at) * reach
        const y = cy + Math.sin(at) * reach
        const passed = (angle - at + FULL) % FULL // how far the beam is past this blip
        ctx.fillStyle = i === current ? '#f2b84b' : '#ffffff'
        ctx.globalAlpha = i === current ? 1 : 0.25 + 0.65 * Math.max(0, 1 - passed / 2.4)
        ctx.beginPath()
        ctx.arc(x, y, i === current ? 5 : 3, 0, FULL)
        ctx.fill()
        if (i !== current) continue
        ctx.strokeStyle = '#f2b84b'
        ctx.globalAlpha = 0.6
        ctx.beginPath()
        ctx.arc(x, y, 12 + Math.sin(t * 2.5) * 2, 0, FULL)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    },
    [current, stories.length],
  )
  const canvas = useCanvas(draw, 30)

  const step = (by: number) => setCurrent((current + by + stories.length) % stories.length)
  const hold = () => setHeld(true) // once someone takes an interest, stop moving on by itself

  return (
    <section className="card lead rise" aria-labelledby="discussed" onPointerEnter={hold} onFocus={hold}>
      <canvas ref={canvas} aria-hidden="true" />
      <h2 className="card-label" id="discussed">
        <Radar aria-hidden="true" strokeWidth={1.5} />
        Most discussed
      </h2>
      <div className="lead-steps">
        <button type="button" aria-label="Previous story" onClick={() => step(-1)}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next story" onClick={() => step(1)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="lead-slot" aria-live={held ? 'polite' : 'off'}>
        <div className="lead-story" key={story.id}>
          <small>
            {story.topic}, {day.format(new Date(story.date))}
          </small>
          <h3>
            <a href={story.href}>{story.title}</a>
          </h3>
          <p>
            <span>{story.site}</span>
            <a href={story.discussion}>{story.points} points on Hacker News</a>
          </p>
        </div>
      </div>
      <div className="lead-bars" aria-hidden="true">
        {stories.map(({ id }, i) => (
          <i key={id} data-on={i === current} />
        ))}
      </div>
    </section>
  )
}

export default function NewsPanel({ stories, topics }: { stories: Story[]; topics: string[] }) {
  const [topic, setTopic] = useState('All')

  if (!stories.length) {
    return (
      <p className="radar-empty">
        The latest stories could not be loaded. You can read them on <a href="https://news.ycombinator.com/">Hacker News</a>.
      </p>
    )
  }

  const leads = [...stories].sort((a, b) => b.points - a.points).slice(0, LEADS)
  const filters = ['All', ...topics.filter((name) => stories.some((story) => story.topic === name))]
  const shown = stories.filter((story) => topic === 'All' || story.topic === topic)

  return (
    <div className="news">
      <Lead stories={leads} />
      <section className="headlines rise" style={{ '--i': 1 } as CSSProperties} aria-labelledby="headlines">
        <div className="headlines-head">
          <h2 id="headlines">Headlines</h2>
          <div className="chips" role="group" aria-label="Filter headlines">
            {filters.map((name) => (
              <button key={name} className="chip chip-plain" type="button" aria-pressed={name === topic} onClick={() => setTopic(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <ol key={topic} aria-label="Headlines, newest first">
          {shown.map((story) => (
            <li key={story.id}>
              <a href={story.href}>
                <time dateTime={story.date}>{day.format(new Date(story.date))}</time>
                <b>{story.title}</b>
                <span>{story.site}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
        <p>
          From <a href="https://news.ycombinator.com/">Hacker News</a>, checked every hour.
        </p>
      </section>
    </div>
  )
}
