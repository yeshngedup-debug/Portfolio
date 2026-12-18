'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent } from 'react'
import { ArrowUpRight, CornerDownLeft, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { experience, person, projects, toolbox } from '@/content'
import { answer, PROMPTS, type Line } from '@/lib/answers'
import { LION_SIZE, drawLion } from '@/lib/ascii-lion'
import { setMotion, useCalm, useCanvas, type Frame } from '@/lib/use-canvas'
import Logo from './logo'
import Modal from './modal'

type Entry = { id: number; question?: string; lines: Line[] }

const WELCOME: Entry = {
  id: 0,
  lines: [
    { text: `Read ${projects.length} projects, ${toolbox.length} tools and ${experience.length} experiences.` },
    { text: 'Ready. Ask a question, or pick one below.' },
  ],
}
const FIELDS = ['2D & motion', 'Databases', 'Backend']
const BARS = 72

/** A short key click, made on the spot so there is no sound file to load. */
function click(audio: AudioContext) {
  const tone = audio.createOscillator()
  const volume = audio.createGain()
  const now = audio.currentTime
  tone.type = 'square'
  tone.frequency.value = 1500 + Math.random() * 500
  volume.gain.setValueAtTime(0.04, now)
  volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.035)
  tone.connect(volume).connect(audio.destination)
  tone.start(now)
  tone.stop(now + 0.04)
}

function Answer({ line, delay }: { line: Line; delay: number }) {
  const style = { '--i': delay } as CSSProperties
  if (!line.href) return <p style={style}>{line.text}</p>
  const content = (
    <>
      {line.text}
      <ArrowUpRight size={14} aria-hidden="true" />
    </>
  )
  return (
    <p style={style}>
      {line.href.startsWith('/') ? <Link href={line.href}>{content}</Link> : <a href={line.href}>{content}</a>}
    </p>
  )
}

export default function Console({ onClose }: { onClose: () => void }) {
  const [entries, setEntries] = useState<Entry[]>([WELCOME])
  const [text, setText] = useState('')
  const [sound, setSound] = useState(false)
  const calm = useCalm()
  const audio = useRef<AudioContext>(null)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)
  const spin = useRef({ turn: -0.5, from: 0, push: 0 })
  const energy = useRef(0)

  // With a mouse, start in the text box. On a phone that would cover the screen with the keyboard.
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) input.current?.focus()
    return () => void audio.current?.close()
  }, [])

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight })
  }, [entries])

  const drawStage = useCallback((ctx: CanvasRenderingContext2D, { w, h, t, dt, font }: Frame) => {
    const { current: turning } = spin
    turning.push = Math.max(0, turning.push - dt * 0.7)
    turning.turn += dt * (0.5 + turning.push * 6)
    const labelled = w > 420
    const scale = Math.min(h * 0.235, w * (labelled ? 0.2 : 0.26))
    const cx = labelled ? w * 0.4 : w / 2
    const cy = h * 0.47
    drawLion(ctx, { cx, cy, floor: cy + scale * 1.75, scale, turn: turning.turn, t, font })
    if (!labelled) return
    ctx.font = `500 12px ${font}`
    ctx.textAlign = 'left'
    ctx.strokeStyle = 'rgb(242 184 75 / .6)'
    FIELDS.forEach((label, i) => {
      const y = cy + (i - 1) * scale * 0.62
      const x = cx + scale * (LION_SIZE / 2 + 0.08)
      ctx.fillStyle = '#f2b84b'
      ctx.beginPath()
      ctx.arc(x, y, 2.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + scale * 0.5, y)
      ctx.stroke()
      ctx.fillStyle = '#f3f3f3'
      ctx.fillText(label, x + scale * 0.5 + 10, y)
    })
  }, [])
  const stage = useCanvas(drawStage, 24)

  const drawBars = useCallback((ctx: CanvasRenderingContext2D, { w, h, t, dt }: Frame) => {
    energy.current = Math.max(0, energy.current - dt * 1.4)
    const slot = w / BARS
    for (let i = 0; i < BARS; i++) {
      const wave = 0.3 + 0.16 * Math.sin(i * 0.42 + t * 2) + 0.12 * Math.sin(i * 0.17 - t * 1.3)
      const jump = energy.current * 0.45 * Math.abs(Math.sin(i * 1.7 + t * 9))
      const height = h * Math.min(1, wave + jump)
      ctx.fillStyle = `hsl(${45 + (i / BARS) * 320} 72% 62%)`
      ctx.fillRect(i * slot, h - height, Math.max(1, slot * 0.5), height)
    }
  }, [])
  const bars = useCanvas(drawBars, 40)

  const ask = (question: string) => {
    const asked = question.trim()
    if (!asked) return
    setText('')
    energy.current = 1
    spin.current.push = 1
    if (asked.toLowerCase() === 'clear') return setEntries([{ ...WELCOME, id: nextId.current++ }])
    const entry = { id: nextId.current++, question: asked, lines: answer(asked) }
    setEntries((all) => [...all, entry])
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    ask(text)
  }

  const type = (value: string) => {
    setText(value)
    energy.current = Math.min(1, energy.current + 0.35)
    if (sound && audio.current) click(audio.current)
  }

  const toggleSound = () => {
    // browsers only allow sound that starts from a press like this one
    audio.current ??= new AudioContext()
    if (!sound) click(audio.current)
    setSound(!sound)
  }

  const drag = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    spin.current.turn += (event.clientX - spin.current.from) * 0.012
    spin.current.from = event.clientX
  }

  return (
    <Modal className="console" labelledBy="console-title" onClose={onClose}>
      <header className="console-head">
        <div>
          <h2 id="console-title">
            <Logo />
            Y3N0 console
          </h2>
          <p>Answers come from this site, not from an AI.</p>
        </div>
        <dl>
          <div>
            <dt>Name</dt>
            <dd>{person.name}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{person.role}</dd>
          </div>
          <div>
            <dt>Base</dt>
            <dd>
              {person.latitude}° N {person.longitude}° E
            </dd>
          </div>
        </dl>
      </header>

      <div className="console-stage">
        <canvas
          ref={stage}
          aria-hidden="true"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            spin.current.from = event.clientX
          }}
          onPointerMove={drag}
        />
        <span aria-hidden="true">Drag to spin</span>
      </div>

      <div className="console-talk">
        <div className="console-log" ref={log} role="log" aria-label="Conversation" tabIndex={0}>
          {entries.map(({ id, question, lines }) => (
            <div key={id}>
              {question && (
                <p className="console-q">
                  <span className="sr-only">You asked: </span>
                  {question}
                </p>
              )}
              {lines.map((line, i) => (
                <Answer key={i} line={line} delay={i} />
              ))}
            </div>
          ))}
        </div>
        <ul className="console-prompts" aria-label="Suggested questions">
          {PROMPTS.map((prompt) => (
            <li key={prompt}>
              <button type="button" onClick={() => ask(prompt)}>
                {prompt}
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={submit}>
          <label className="sr-only" htmlFor="console-input">
            Ask about projects, tools or experience
          </label>
          <input
            id="console-input"
            ref={input}
            value={text}
            maxLength={200}
            autoComplete="off"
            placeholder="Ask about projects, tools or experience"
            onChange={(event) => type(event.target.value)}
          />
          <button type="submit" aria-label="Ask">
            <CornerDownLeft size={18} aria-hidden="true" />
          </button>
        </form>
      </div>

      <footer className="console-foot">
        <canvas ref={bars} aria-hidden="true" />
        <button type="button" onClick={() => setMotion(calm)}>
          {calm ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          {calm ? 'Play motion' : 'Pause motion'}
        </button>
        <button type="button" aria-pressed={sound} onClick={toggleSound}>
          {sound ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
          Typing sounds
        </button>
      </footer>
    </Modal>
  )
}
