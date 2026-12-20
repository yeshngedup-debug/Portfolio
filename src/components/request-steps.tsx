'use client'

import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
import { projects } from '@/content'

const STOPS = ['Browser', 'Golang server', 'PostgreSQL']

/** Where the message is, what it says, and what happens there. `line` is the line of code at work. */
const STEPS = [
  { at: 0, carries: 'GET /projects', text: 'Someone opens the projects page, and the browser asks for the list.' },
  { at: 1, line: 1, carries: 'SELECT name, year FROM projects', text: 'The server picks up the request and asks the database a question.' },
  { at: 2, carries: `${projects.length} rows`, text: 'The database finds the rows and hands them back.' },
  { at: 1, line: 6, carries: `[{ "name": "${projects[0]!.name}", … }]`, text: 'The server turns the rows into JSON, which a browser can read.' },
  { at: 0, carries: '200 OK', text: 'The browser has its answer and draws the page.' },
]

const CODE = [
  'func list(w http.ResponseWriter, r *http.Request) {',
  '  rows, err := db.Query("SELECT name, year FROM projects")',
  '  if err != nil {',
  '    http.Error(w, "try again later", 500)',
  '    return',
  '  }',
  '  json.NewEncoder(w).Encode(read(rows))',
  '}',
]

/** One request there and back, a step for every press, and what each place looks like meanwhile. */
export default function RequestSteps() {
  const [step, setStep] = useState(0)
  const { at, line, carries, text } = STEPS[step]!
  const last = step === STEPS.length - 1
  return (
    <div className="request" style={{ '--stop': at } as CSSProperties}>
      <ol>
        {STOPS.map((stop, i) => (
          <li key={stop} data-on={i === at}>
            {stop}
          </li>
        ))}
      </ol>
      <div className="request-line" aria-hidden="true">
        <i />
      </div>
      {/* the words below say what happens */}
      <div className="place" key={`${at}-${last}`} data-back={step > 2} aria-hidden="true">
        {at === 0 && (
          <div className="place-window">
            <span>/projects</span>
            {last ? (
              <ul>
                {projects.map((project, i) => (
                  <li key={project.slug} style={{ '--n': i } as CSSProperties}>
                    <div>{project.image ? <Image src={project.image.src} alt="" fill sizes="160px" /> : project.name[0]}</div>
                    {project.name}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="place-waiting">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <div />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {at === 1 && (
          <pre>
            {CODE.map((code, i) => (
              <code key={i} data-on={i === line}>
                {code}
              </code>
            ))}
          </pre>
        )}
        {at === 2 && (
          <table>
            <tbody>
              {projects.map(({ slug, name, year }, i) => (
                <tr key={slug} style={{ '--n': i } as CSSProperties}>
                  <td>{i + 1}</td>
                  <td>{name}</td>
                  <td>{year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="request-foot">
        <div aria-live="polite">
          <code>{carries}</code>
          <p>{text}</p>
        </div>
        <button type="button" onClick={() => setStep(last ? 0 : step + 1)}>
          {last ? 'Start again' : 'Next step'}
        </button>
      </div>
    </div>
  )
}
