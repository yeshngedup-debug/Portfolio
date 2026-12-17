'use client'

import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { projects, type Project } from '@/content'
import ProjectArt from './project-art'
import ProjectDialog from './project-dialog'

const FILTERS = ['All', ...new Set(projects.map((project) => project.category))]
const matching = (filter: string) => projects.filter((project) => filter === 'All' || project.category === filter)

export default function ProjectsView() {
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [open, setOpen] = useState<Project | null>(null)
  const [hovered, setHovered] = useState<Project['slug'] | null>(null)
  const peek = useRef<HTMLDivElement>(null)
  const shown = matching(filter)

  // In the list, a picture of the project follows the mouse.
  const follow = (event: PointerEvent, project: Project) => {
    if (event.pointerType !== 'mouse' || !peek.current) return
    const { offsetWidth, offsetHeight } = peek.current
    const x = Math.min(event.clientX + 24, window.innerWidth - offsetWidth - 16)
    const y = Math.max(16, Math.min(event.clientY - offsetHeight / 2, window.innerHeight - offsetHeight - 16))
    peek.current.style.transform = `translate(${x}px, ${y}px)`
    setHovered(project.slug)
  }

  return (
    <>
      <div className="page-head">
        <h1 className="page-title">Projects</h1>
        <div className="chips" role="group" aria-label="Filter projects">
          {FILTERS.map((name) => (
            <button key={name} className="chip" type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
              {name} <b>{matching(name).length}</b>
            </button>
          ))}
        </div>
        <div className="viewby" role="group" aria-label="View as">
          <button type="button" aria-label="Grid" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
            <LayoutGrid aria-hidden="true" />
          </button>
          <button type="button" aria-label="List" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            <List aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="sr-only" role="status">
        {shown.length === 1 ? '1 project' : `${shown.length} projects`} shown
      </p>
      <ul className={view === 'grid' ? 'pgrid' : 'plist'}>
        {shown.map((project, i) => (
          <li key={`${view}-${project.slug}`} className="rise" style={{ '--i': i } as CSSProperties}>
            {view === 'grid' ? (
              <article className="pcard">
                <p className="pcard-meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </p>
                <div className="pcard-media">
                  <ProjectArt project={project} sizes="(max-width: 760px) 100vw, 1200px" priority={i === 0} decorative />
                  <span className="pcard-more" aria-hidden="true">
                    View details
                    <ArrowUpRight />
                  </span>
                </div>
                <h2>
                  <button type="button" aria-haspopup="dialog" onClick={() => setOpen(project)}>
                    {project.name}
                  </button>
                </h2>
              </article>
            ) : (
              <article className="prow" onPointerMove={(event) => follow(event, project)} onPointerLeave={() => setHovered(null)}>
                <small aria-hidden="true">{String(i + 1).padStart(2, '0')}</small>
                <h2>
                  <button type="button" aria-haspopup="dialog" onClick={() => setOpen(project)}>
                    <span className="prow-name">{project.name}</span>
                  </button>
                </h2>
                <span>{project.category}</span>
                <span>{project.year}</span>
                <ArrowUpRight aria-hidden="true" />
              </article>
            )}
          </li>
        ))}
      </ul>

      {view === 'list' && (
        <div className="peek" ref={peek} aria-hidden="true" data-on={hovered !== null}>
          {shown.map((project) => (
            <div key={project.slug} data-on={project.slug === hovered}>
              <ProjectArt project={project} sizes="300px" decorative />
            </div>
          ))}
        </div>
      )}

      {open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}
    </>
  )
}
