'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { LabPart, LabScene } from '@/lib/lab-scene'
import { useCalm } from '@/lib/use-canvas'
import { useScene } from '@/lib/use-scene'
import { settle, useGlide, useSteps } from '@/lib/use-steps'
import CodeText from './code-text'

/** In the order the lab is built. */
const PARTS: { id: LabPart; name: string; text: string }[] = [
  { id: 'host', name: 'Your computer', text: 'The machine everything runs on, with your own files in it. Nothing you practise on should be able to reach them.' },
  { id: 'box', name: 'VirtualBox', text: 'Runs whole systems in windows of their own. On an internal network they can only reach each other.' },
  { id: 'kali', name: 'Kali Linux', text: 'The system you test from. It comes with the security tools already installed.' },
  { id: 'target', name: 'Practice target', text: 'A system made to be broken into, so nobody real is harmed. Its holes are left in on purpose.' },
  { id: 'owasp', name: 'OWASP', text: 'Its Top Ten lists the main security risks of web applications, so you know which holes to look for.' },
]
const LAST = PARTS.length - 1

/** https://owasp.org/Top10/2025/, in its order. The target has a hole for each. */
const TOP_TEN = [
  'Broken Access Control', 'Security Misconfiguration', 'Software Supply Chain Failures', 'Cryptographic Failures', 'Injection',
  'Insecure Design', 'Authentication Failures', 'Software or Data Integrity Failures', 'Security Logging and Alerting Failures', 'Mishandling of Exceptional Conditions',
]

/**
 * How the security tools fit together: a glass case in a box, with two systems made of cells. Scrolling puts
 * them in one after the other, and at the end ten tests leave Kali and find the ten holes in the target. On a
 * phone the picture stays on top while the words scroll past. Without WebGL the boxes are flat.
 */
export default function LabDiagram() {
  const { root, step, pinned, narrow, pick, show } = useSteps({ phone: '.lab-words article' })
  const calm = useCalm()
  const scene = useRef<LabScene>(null)
  const walked = useRef<number>(null)
  const labels = useRef({} as Record<LabPart, HTMLButtonElement>)
  const [pointed, setPointed] = useState<number | null>(null)
  const [tried, setTried] = useState(false)
  // all of it is there where scrolling does not build it, and on a phone as soon as a risk is picked
  const whole = calm || (!pinned && (!narrow || pointed !== null))

  const stage = useScene<HTMLDivElement>(
    async (host, onLost) => {
      const { createLabScene } = await import('@/lib/lab-scene')
      const made = await createLabScene(host, labels.current, TOP_TEN, setPointed, onLost)
      scene.current = made
      made.walk(walked.current)
      return made
    },
    whole ? LAST : step,
  )

  useGlide(root, pinned, (at) => {
    const place = settle(at, LAST)
    walked.current = place
    show(Math.round(place))
    scene.current?.walk(place)
  })
  useEffect(() => {
    if (pinned) return
    walked.current = null
    scene.current?.walk(null)
  }, [pinned])

  const point = (index: number | null) => {
    setPointed(index)
    scene.current?.point(index)
  }

  // a function that returns markup, not a component, so the buttons keep focus
  const box = (id: LabPart, inside?: ReactNode) => {
    const i = PARTS.findIndex((part) => part.id === id)
    return (
      <div className={`lab-box lab-${id}`} data-in={whole || i <= step}>
        <button
          type="button"
          aria-pressed={i === step}
          ref={(element) => {
            if (element) labels.current[id] = element
          }}
          onClick={() => pick(i)}
        >
          {PARTS[i]!.name}
        </button>
        {inside}
      </div>
    )
  }

  return (
    <section className="steps lab" ref={root} data-pinned={pinned} style={{ '--steps': PARTS.length } as CSSProperties} aria-labelledby="lab-title">
      {PARTS.map(({ id }, i) => (
        <i key={id} className="step-mark" style={{ '--i': i } as CSSProperties} aria-hidden="true" />
      ))}
      <div className="steps-view">
        <div className="lab-view">
          <div className="lab-head">
            <h2 id="lab-title">
              <CodeText>A practice lab</CodeText>
            </h2>
            <p>How the security tools I am learning fit together.</p>
          </div>
          <div className="lab-stage" ref={stage}>
            {box(
              'host',
              box(
                'box',
                <div className="lab-row">
                  {box('kali')}
                  <div className="lab-link">{box('owasp')}</div>
                  {box('target')}
                </div>,
              ),
            )}
          </div>
          <div className="lab-words" aria-live={narrow ? 'off' : 'polite'}>
            {PARTS.map(({ id, name, text }, i) => (
              <article key={id} data-on={i === step}>
                <div className="hold">
                  <h3>{name}</h3>
                  <p>{text}</p>
                  {id === 'kali' && !calm && (
                    <div className="lab-try">
                      <button
                        type="button"
                        onClick={() => {
                          setTried(true)
                          scene.current?.escape()
                        }}
                      >
                        Try to get out of the box
                      </button>
                      <p role="status">{tried && 'It bounces off. Your own files stay out of reach.'}</p>
                    </div>
                  )}
                  {id === 'owasp' && (
                    <ol className="lab-ten" aria-label="OWASP Top Ten, 2025" onMouseLeave={() => point(null)}>
                      {TOP_TEN.map((risk, n) => (
                        <li key={risk}>
                          <button
                            type="button"
                            data-on={n === pointed}
                            onMouseEnter={() => point(n)}
                            onFocus={() => point(n)}
                            onBlur={() => point(null)}
                            onClick={() => {
                              point(n)
                              scene.current?.send(n)
                            }}
                          >
                            {risk}
                          </button>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
