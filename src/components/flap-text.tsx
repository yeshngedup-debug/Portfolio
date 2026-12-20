'use client'

import { memo, useEffect, useRef, useState } from 'react'

const FLAPS = ' abcdefghijklmnopqrstuvwxyz.ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const BEAT = 42 // ms for one flap
const LEAST = 3 // flaps before the first letter stands

/** The flap that is up while there are still some to go. They come in order, so the right one is always next. */
function flap(target: string, left: number) {
  const size = FLAPS.length
  return FLAPS[(((Math.max(0, FLAPS.indexOf(target)) - left) % size) + size) % size]!
}

type Props = {
  text: string
  /** How many cells there are. */
  length: number
  /** Letters to light up. */
  lit: string[]
  /** Flaps to wait before it starts, so rows follow each other. */
  late: number
  /** Flips every letter once more when this changes. */
  turn: number
  calm: boolean
}

/** A row of a departure board: one letter in each cell. When the text changes, the cells flip to the new one. */
export default memo(function FlapText({ text, length, lit, late, turn, calm }: Props) {
  const goal = text.padEnd(length)
  const [shown, setShown] = useState(goal)
  const now = useRef({ shown: goal, turn })

  useEffect(() => {
    const from = now.current.shown
    const all = now.current.turn !== turn
    now.current.turn = turn
    if (calm || (from === goal && !all)) {
      now.current.shown = goal
      return
    }
    let beat = -late
    const timer = setInterval(() => {
      beat++
      if (beat < 0) return
      const next = [...goal]
        .map((letter, i) => {
          if (from[i] === letter && !(all && letter !== ' ')) return letter
          const left = LEAST + Math.floor(i / 2) - beat
          return left > 0 ? flap(letter, left) : letter
        })
        .join('')
      now.current.shown = next
      setShown(next)
      if (next === goal && beat > LEAST + length / 2) clearInterval(timer)
    }, BEAT)
    return () => clearInterval(timer)
  }, [goal, turn, late, length, calm])

  const letters = calm ? goal : shown
  const bright = new Set<number>()
  if (letters === goal)
    for (const word of lit)
      for (let at = goal.toLowerCase().indexOf(word); at >= 0; at = goal.toLowerCase().indexOf(word, at + 1)) for (let i = 0; i < word.length; i++) bright.add(at + i)

  return (
    <span className="flaps" aria-hidden="true">
      {[...letters].map((letter, i) => (
        <i key={i} data-lit={bright.has(i)} data-blank={letter === ' '}>
          {/* a new element for every flap, so each one falls */}
          <b key={letter}>{letter}</b>
        </i>
      ))}
    </span>
  )
})
