import Image from 'next/image'
import type { Project } from '@/content'

type Props = { project: Project; sizes: string; priority?: boolean; decorative?: boolean }

/** The project's screenshot, or an abstract cover for projects that have no picture yet. */
export default function ProjectArt({ project, sizes, priority = false, decorative = false }: Props) {
  if (project.image) {
    return <Image src={project.image.src} alt={decorative ? '' : project.image.alt} fill sizes={sizes} loading={priority ? 'eager' : 'lazy'} />
  }
  return (
    <svg className="art" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {project.slug === 'rigpel' ? (
        <>
          <rect width="640" height="360" fill="#14332e" />
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse
              key={i}
              cx={455}
              cy={60 + i * 22}
              rx={150}
              ry={44}
              fill="#14332e"
              stroke="#46d6b0"
              strokeOpacity={i % 4 === 0 ? 1 : 0.3}
              strokeWidth={i % 4 === 0 ? 2.5 : 1.2}
            />
          )).reverse()}
        </>
      ) : (
        <>
          <rect width="640" height="360" fill="#d9593a" />
          {[0, 1, 2, 3, 4, 5].map((column) =>
            Array.from({ length: 6 - Math.abs(column - 3) }, (_, i) => (
              <rect
                key={`${column}-${i}`}
                x={270 + column * 60}
                y={304 - i * 50}
                width="48"
                height="38"
                rx="8"
                fill={(column + i) % 3 === 0 ? '#f6c65b' : '#7c2514'}
                opacity={(column + i) % 3 === 2 ? 0.45 : 1}
              />
            )),
          )}
        </>
      )}
      <text x="36" y="324" fill="#fff" fontSize="64" fontWeight="300" letterSpacing="-3.5">
        {project.name}
      </text>
    </svg>
  )
}
