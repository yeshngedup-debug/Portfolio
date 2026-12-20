'use client'

import Image from 'next/image'
import { useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type Ref } from 'react'

/** From the bottom up. Each is the real page with everything else taken away. */
const LAYERS = [
  { name: 'Layout', src: '/images/ypc-layer-layout.webp' },
  { name: 'Photo', src: '/images/ypc-layer-photo.webp' },
  { name: 'Panels', src: '/images/ypc-layer-boxes.webp' },
  { name: 'Words', src: '/images/ypc-layer-words.webp' },
]

export type Layers = {
  /** How far apart, from 0 to 100. Scrolling may say so until the visitor takes the slider. */
  open: (apart: number) => void
}

/** One screen of a real site, pulled apart into what it is made of. It opens with the scrolling, or else once when it is first seen. */
export default function PageLayers({ ref }: { ref?: Ref<Layers> }) {
  const [open, setOpen] = useState(0)
  const [led, setLed] = useState(false) // by the scrolling, which is smooth by itself
  const taken = useRef(false)
  const stage = useRef<HTMLDivElement>(null)

  /** From here on the scrolling leaves it alone, also the last bit that is still to be drawn. */
  const take = (value: string) => {
    taken.current = true
    setLed(false)
    setOpen(Number(value))
  }

  useImperativeHandle(
    ref,
    () => ({
      open: (apart) => {
        if (taken.current) return
        setLed(true)
        setOpen(Math.round(apart * 10) / 10)
      },
    }),
    [],
  )

  useEffect(() => {
    if (!stage.current) return
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        seen.disconnect()
        // in a section that holds still, the scrolling opens it
        if (!taken.current && !stage.current?.closest('[data-pinned="true"]')) setOpen(100)
      },
      { threshold: 0.6 },
    )
    seen.observe(stage.current)
    return () => seen.disconnect()
  }, [])

  return (
    <figure className="layers" data-led={led}>
      <div className="layers-stage" ref={stage} role="img" aria-label="The first screen of the YPC demo website in four layers: layout, photo, panels and words">
        {/* it gets smaller faster than it opens, so it always stays in its card */}
        <div className="layers-stack" style={{ '--open': open / 100, '--small': Math.min(1, (open / 100) ** 0.45) } as CSSProperties}>
          {LAYERS.map(({ name, src }, i) => (
            <div key={name} style={{ '--k': i } as CSSProperties}>
              <Image src={src} alt="" fill sizes="(max-width: 960px) 90vw, 720px" />
            </div>
          ))}
        </div>
        <ul style={{ '--open': open / 100 } as CSSProperties}>
          {LAYERS.toReversed().map(({ name }) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
      <figcaption>
        <label>
          Pull it apart
          <input type="range" min={0} max={100} value={Math.round(open)}
            aria-valuetext={open < 5 ? 'Put together' : `${Math.round(open)}% apart`}
            // also when it does not change anything, as it is at the end already
            onPointerDown={(event) => take(event.currentTarget.value)}
            onKeyDown={(event) => event.key !== 'Tab' && take(event.currentTarget.value)}
            onChange={(event) => take(event.target.value)}
          />
        </label>
        <span>The first screen of YPC, a demo site I made.</span>
      </figcaption>
    </figure>
  )
}
