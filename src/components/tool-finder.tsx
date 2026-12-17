'use client'

import { useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { TOOL_AREAS, toolbox } from '@/content'

const FILTERS = ['All', ...TOOL_AREAS]

export default function ToolFinder() {
  const [area, setArea] = useState('All')
  const [text, setText] = useState('')
  const words = text.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = toolbox.filter((tool) => {
    const searched = `${tool.name} ${tool.area} ${tool.about}`.toLowerCase()
    return (area === 'All' || tool.area === area) && words.every((word) => searched.includes(word))
  })

  return (
    <section className="finder" id="toolbox" aria-labelledby="toolbox-title">
      <div className="page-head">
        <h2 className="page-title" id="toolbox-title">
          Toolbox
        </h2>
        <div className="chips" role="group" aria-label="Filter tools">
          {FILTERS.map((name) => (
            <button key={name} className="chip chip-plain" type="button" aria-pressed={name === area} onClick={() => setArea(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="finder-search">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          aria-label="Search the tools I use"
          placeholder="Search the tools I use"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </div>
      <p className="finder-count" role="status">
        {shown.length ? `${shown.length} ${shown.length === 1 ? 'tool' : 'tools'}` : 'No tools match. Try another word or area.'}
      </p>
      <ul className="finder-grid">
        {shown.map((tool) => (
          <li key={tool.name}>
            <a href={tool.href}>
              <small>{tool.area}</small>
              <h3>
                {tool.name}
                <ArrowUpRight size={16} aria-hidden="true" />
              </h3>
              <p>{tool.about}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
