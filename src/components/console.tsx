'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type PointerEvent } from 'react'
import { ArrowUpRight, AtSign, ChevronRight, CornerDownLeft, Layers, Pause, Play, RotateCcw, Trophy, User, Users, Volume2, VolumeX, Wrench } from 'lucide-react'
import { collaborations, competitions, person, projects, toolbox } from '@/content'
import { answer, PROMPTS, type Line } from '@/lib/answers'
import { drawLion, linger } from '@/lib/ascii-lion'
import { useBhutanClock } from '@/lib/bhutan-clock'
import { setMotion, useCalm, useCanvas, type Frame } from '@/lib/use-canvas'
import Logo from './logo'
import Modal from './modal'

type Entry = { id: number; question: string; lines: Line[] }

const ICONS = [User, Layers, Wrench, Users, Trophy, AtSign] // in the order of PROMPTS
const COUNTS = [
  { count: projects.length, label: 'Projects', ask: 'Show the projects' },
  { count: toolbox.length, label: 'Tools', ask: 'Which tools?' },
  { count: collaborations.length, label: 'Collabs', ask: 'Which teams?' },
  { count: competitions.length, label: competitions.length === 1 ? 'Win' : 'Wins', ask: 'What have you won?' },
]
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

function Answer({ line, delay, onAsk }: { line: Line; delay: number; onAsk: (question: string) => void }) {
  const style = { '--i': delay } as CSSProperties
  const { text, href, detail, ask, chips } = line
  if (chips) {
    return (
      <div className="console-chips" style={style}>
        {text && <p>{text}</p>}
        <ul>
          {chips.map((chip) => (
            <li key={chip}>
              <button type="button" onClick={() => onAsk(chip)}>
                {chip}
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  if (detail) {
    const content = (
      <>
        <span>
          <b>{text}</b> <small>{detail}</small>
        </span>
        {ask && <ChevronRight size={16} aria-hidden="true" />}
      </>
    )
    return ask ? (
      <button className="console-row" type="button" style={style} onClick={() => onAsk(ask)}>
        {content}
      </button>
    ) : (
      <div className="console-row" style={style}>
        {content}
      </div>
    )
  }
  if (!href) return <p style={style}>{text}</p>
  const content = (
    <>
      {text}
      <ArrowUpRight size={14} aria-hidden="true" />
    </>
  )
  return href.startsWith('/') ? (
    <Link className="console-go" style={style} href={href}>
      {content}
    </Link>
  ) : (
    <a className="console-go" style={style} href={href}>
      {content}
    </a>
  )
}

export default function Console({ onClose }: { onClose: () => void }) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [text, setText] = useState('')
  const [sound, setSound] = useState(false)
  const calm = useCalm()
  const { text: time } = useBhutanClock()
  const audio = useRef<AudioContext>(null)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)
  const recall = useRef(0) // how many questions back the arrow keys have gone
  const spin = useRef({ turn: -1, from: 0, push: 0 })
  const energy = useRef(0)

  // With a mouse, start in the text box. On a phone that would cover the screen with the keyboard.
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) input.current?.focus()
    return () => void audio.current?.close()
  }, [])

  useEffect(() => {
    // start long answers at their question, not at their end
    const last = log.current?.lastElementChild
    if (entries.length && last instanceof HTMLElement) log.current?.scrollTo({ top: last.offsetTop - 12 })
  }, [entries])

  const drawStage = useCallback((ctx: CanvasRenderingContext2D, { w, h, t, dt, font }: Frame) => {
    const { current: turning } = spin
    turning.push = Math.max(0, turning.push - dt * 0.7)
    turning.turn += dt * (0.5 + turning.push * 6)
    // on a phone the lion shares the row with the counts
    const row = w > h * 1.7
    const scale = row ? Math.min(h * 0.25, w * 0.15) : Math.min(h * 0.2, w * 0.24)
    const cx = w * (row ? 0.25 : 0.5)
    const cy = h * (row ? 0.46 : 0.41)
    drawLion(ctx, { cx, cy, size: scale * 2.9, turn: linger(turning.turn), font })
  }, [])
  const stage = useCanvas(drawStage, 24)

  const drawBars = useCallback((ctx: CanvasRenderingContext2D, { w, h, t, dt }: Frame) => {
    // moves only while you type or ask; with motion off it cannot settle, so it stays at rest
    energy.current = dt ? Math.max(0, energy.current - dt * 1.4) : 0
    const slot = w / BARS
    for (let i = 0; i < BARS; i++) {
      const wave = 0.3 + 0.16 * Math.sin(i * 0.42) + 0.12 * Math.sin(i * 0.17)
      const jump = energy.current * 0.45 * Math.abs(Math.sin(i * 1.7 + t * 9))
      const height = h * Math.min(1, wave + jump)
      // grey at rest, saffron while you type or ask
      ctx.fillStyle = `rgb(${90 + 152 * energy.current} ${90 + 94 * energy.current} ${90 - 15 * energy.current})`
      ctx.beginPath()
      ctx.roundRect(i * slot, (h - height) / 2, Math.max(1.5, slot * 0.3), height, 2)
      ctx.fill()
    }
  }, [])
  const bars = useCanvas(drawBars, 40)

  const ask = (question: string) => {
    const asked = question.trim()
    if (!asked) return
    setText('')
    recall.current = 0
    energy.current = 1
    spin.current.push = 1
    if (asked.toLowerCase() === 'clear') return setEntries([])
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

  /** The up and down arrows bring back earlier questions, as in a terminal. */
  const remember = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    recall.current = Math.max(0, Math.min(entries.length, recall.current + (event.key === 'ArrowUp' ? 1 : -1)))
    setText(recall.current ? entries.at(-recall.current)!.question : '')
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
            <dd>Bhutan, {time}</dd>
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
        <span className="console-hint" aria-hidden="true">
          Drag to spin
        </span>
        <ul className="console-counts">
          {COUNTS.map(({ count, label, ask: question }) => (
            <li key={label}>
              <button type="button" onClick={() => ask(question)}>
                <b>{count}</b> {label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="console-talk" data-started={entries.length > 0}>
        <div className="console-log" ref={log} role="log" aria-label="Conversation" tabIndex={0}>
          {!entries.length && (
            <div className="console-hi">
              <h3>Kuzuzangpo la.</h3>
              <p>That is hello in Bhutan. What would you like to know?</p>
            </div>
          )}
          {entries.map(({ id, question, lines }) => (
            <div key={id}>
              <p className="console-q">
                <span className="sr-only">You asked: </span>
                {question}
              </p>
              <div className="console-a">
                <Logo />
                <div>
                  {lines.map((line, i) => (
                    <Answer key={i} line={line} delay={i} onAsk={ask} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <ul className="console-prompts" aria-label="Suggested questions">
          {PROMPTS.map((prompt, i) => {
            const Icon = ICONS[i]!
            return (
              <li key={prompt}>
                <button type="button" onClick={() => ask(prompt)}>
                  <Icon aria-hidden="true" strokeWidth={1.5} />
                  {prompt}
                </button>
              </li>
            )
          })}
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
            onKeyDown={remember}
          />
          <button type="submit" aria-label="Ask">
            <CornerDownLeft size={18} aria-hidden="true" />
          </button>
        </form>
      </div>

      <footer className="console-foot">
        <canvas ref={bars} aria-hidden="true" />
        {entries.length > 0 && (
          <button type="button" onClick={() => ask('clear')}>
            <RotateCcw size={16} aria-hidden="true" />
            Start over
          </button>
        )}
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
