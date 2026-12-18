/** Letters typed in the contact form, waiting for the globe to fly them to Bhutan. */
const waiting: { letter: string; posted: number }[] = []
const MOST = 60
const FRESH = 6000 // milliseconds; older ones were typed while the globe was out of sight

export function postLetters(text: string) {
  const posted = Date.now()
  for (const letter of text) if (letter.trim()) waiting.push({ letter, posted })
  waiting.splice(0, waiting.length - MOST)
}

export function nextLetter() {
  while (waiting.length) {
    const { letter, posted } = waiting.shift()!
    if (Date.now() - posted < FRESH) return letter
  }
}
