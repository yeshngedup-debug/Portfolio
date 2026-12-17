'use client'

import { useState, type CSSProperties } from 'react'
import { projects, type Project } from '@/content'
import ProjectDialog from './project-dialog'

const SHAPES = ['M12 4 21 20H3z', 'M4 4h16v16H4z', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z']

/** The first few projects as a column of small cards. Each opens its details. */
export default function RecentWork() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <section className="recent" aria-labelledby="recent">
      <h2 className="sr-only" id="recent">
        Recent work
      </h2>
      <ul>
        {projects.slice(0, SHAPES.length).map((project, i) => (
          <li key={project.slug} className="rise" style={{ '--i': i + 1 } as CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={SHAPES[i]} />
            </svg>
            <div>
              <h3>
                <button type="button" aria-haspopup="dialog" onClick={() => setOpen(project)}>
                  {project.name}
                </button>
              </h3>
              <small>
                {project.category}, {project.year}
              </small>
              <p>{project.summary}</p>
            </div>
          </li>
        ))}
      </ul>
      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
