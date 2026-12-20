'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Project } from '@/content'

const DEVICES = ['Computer', 'Phone'] as const

/** The whole site to scroll through, as it looks on a computer and on a phone. It opens with the one that suits the visitor. */
export default function ProjectScreens({ project }: { project: Project }) {
  const [device, setDevice] = useState<(typeof DEVICES)[number]>(() => (project.phone && window.matchMedia('(max-width: 760px)').matches ? 'Phone' : 'Computer'))
  const screens = device === 'Phone' ? project.phone : project.walk
  if (!screens) return null
  return (
    <div className="device">
      {/* focusable, so the arrow keys can scroll it */}
      <div className="device-screen" data-device={device} key={device} role="region" aria-label={`${project.name} on a ${device === 'Phone' ? 'phone' : 'computer'}`} tabIndex={0}>
        <Image src={screens.src} alt={project.image?.alt ?? ''} width={screens.width} height={screens.height} sizes={device === 'Phone' ? '280px' : '760px'} />
      </div>
      {project.phone && (
        <div className="device-switch" role="group" aria-label="Screen size">
          {DEVICES.map((name) => (
            <button key={name} type="button" aria-pressed={name === device} onClick={() => setDevice(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
