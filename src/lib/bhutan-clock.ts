'use client'

import { useSyncExternalStore } from 'react'

const BHUTAN_OFFSET = 6 * 60 // minutes ahead of UTC; Bhutan has no daylight saving
const DAY = 24 * 60

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 1000)
  return () => clearInterval(timer)
}
const currentMinute = () => Math.floor(Date.now() / 60_000)

function compareToVisitor() {
  const difference = BHUTAN_OFFSET + new Date().getTimezoneOffset()
  if (difference === 0) return 'Same time as you'
  const hours = Math.floor(Math.abs(difference) / 60)
  const minutes = Math.abs(difference) % 60
  const amount = [hours && `${hours} h`, minutes && `${minutes} min`].filter(Boolean).join(' ')
  return `${amount} ${difference > 0 ? 'ahead of' : 'behind'} you`
}

/** The time in Bhutan, how much of the day has passed (0 to 1), and how it compares to the visitor's clock. */
export function useBhutanClock() {
  // The server cannot know the visitor's "now", so it renders a blank clock.
  const minute = useSyncExternalStore(subscribe, currentMinute, () => null)
  if (minute === null) return { text: '--:--', progress: 0, compared: '' }
  const ofDay = (minute + BHUTAN_OFFSET) % DAY
  const pad = (n: number) => String(n).padStart(2, '0')
  return { text: `${pad(Math.floor(ofDay / 60))}:${pad(ofDay % 60)}`, progress: ofDay / DAY, compared: compareToVisitor() }
}
