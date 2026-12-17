'use client'

import { useCallback, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ChartNoAxesColumn } from 'lucide-react'
import { skills, toolbox } from '@/content'
import { useCanvas, type Frame } from '@/lib/use-canvas'

const PER_SKILL = 16
const COUNT = skills.length * PER_SKILL

const hue = (skill: number) => (45 + (skill * 320) / skills.length) % 360

export default function SkillsCard() {
  const [active, setActive] = useState<number | null>(null)
  const heights = useRef<number[]>([])

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, { w, h, t, dt }: Frame) => {
      const slot = w / COUNT
      for (let i = 0; i < COUNT; i++) {
        const skill = Math.floor(i / PER_SKILL)
        const along = (i % PER_SKILL) / (PER_SKILL - 1)
        const wave = 0.42 + 0.2 * Math.sin(t * 0.8 + skill * 2.1) + 0.16 * Math.sin(along * Math.PI + t * 0.5 + skill)
        const target = skill === active ? 0.72 + 0.28 * Math.sin(along * Math.PI) : active === null ? wave : wave * 0.5
        const from = heights.current[i] ?? target
        // no time passes when motion is off, so jump straight to the target
        const height = dt ? from + (target - from) * Math.min(1, dt * 9) : target
        heights.current[i] = height
        ctx.fillStyle = `hsl(${hue(skill)} 72% 62% / ${active === null || skill === active ? 1 : 0.35})`
        ctx.fillRect(i * slot, h * (1 - height), Math.max(1, slot * 0.55), h * height)
      }
    },
    [active],
  )
  const canvas = useCanvas(draw, 40)

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const at = Math.floor(((event.clientX - box.left) / box.width) * skills.length)
    setActive(Math.max(0, Math.min(skills.length - 1, at)))
  }

  return (
    <article className="card matrix rise" style={{ '--i': 2 } as CSSProperties}>
      <h2 className="card-label">
        <ChartNoAxesColumn aria-hidden="true" strokeWidth={1.8} />
        Skill matrix
      </h2>
      <div className="matrix-cols">
        <div>
          <h3>Skill</h3>
          <ul className="matrix-skills" onPointerLeave={() => setActive(null)}>
            {skills.map((skill, i) => (
              <li
                key={skill}
                data-on={i === active}
                style={i === active ? { color: `hsl(${hue(i)} 80% 70%)` } : undefined}
                onPointerEnter={() => setActive(i)}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <div className="matrix-tools">
          <h3>Tool</h3>
          <ul>
            {toolbox.map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="matrix-bars" onPointerMove={pick} onPointerLeave={() => setActive(null)}>
        <canvas ref={canvas} aria-hidden="true" />
      </div>
    </article>
  )
}
