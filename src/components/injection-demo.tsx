'use client'

import { useId, useState, type CSSProperties } from 'react'

const START = "' OR '1'='1"
const WAYS = { joined: 'Joined to the query', apart: 'Sent apart from it' } as const
const USERS = ['pema', 'karma', 'sonam', 'dechen', 'jigme', 'choki'] // made up

/** Splits what was typed at the first quote: what the database still reads as a name, and what it reads as a command. */
function read(typed: string) {
  const end = typed.indexOf("'")
  return end < 0 ? { name: typed, command: '' } : { name: typed.slice(0, end), command: typed.slice(end) }
}

/** True for a command such as OR '1'='1, which holds for every user. */
function holdsForAll(command: string) {
  const sides = /\bor\s+'?([^'=\s]+)'?\s*=\s*'?([^'=\s]+)/i.exec(command)
  return Boolean(sides && sides[1] === sides[2])
}

const Tiles = ({ text, from = 0 }: { text: string; from?: number }) =>
  [...text].map((letter, i) => (
    <i key={from + i} style={{ '--n': i } as CSSProperties}>
      {letter === ' ' ? '\u00a0' : letter}
    </i>
  ))

/**
 * The oldest lesson on the OWASP list: why text must not be joined into a database query. Every letter is
 * a tile. A name stays in its box; a quote breaks the box open. Nothing here is sent or run.
 */
export default function InjectionDemo() {
  const [typed, setTyped] = useState(START)
  const [way, setWay] = useState<keyof typeof WAYS>('joined')
  const id = useId()
  const { name, command } = way === 'joined' ? read(typed) : { name: typed, command: '' }
  const leaks = holdsForAll(command)
  const found = USERS.filter((user) => leaks || (!command && user === name.trim().toLowerCase()))
  return (
    <div className="injection">
      <div className="injection-top">
        <div>
          <label htmlFor={id}>Name, in a login form</label>
          <input id={id} type="text" value={typed} maxLength={22} autoComplete="off" spellCheck={false} onChange={(event) => setTyped(event.target.value)} />
        </div>
        <div className="injection-ways" role="group" aria-label="How the name reaches the database">
          {(Object.keys(WAYS) as (keyof typeof WAYS)[]).map((key) => (
            <button key={key} type="button" aria-pressed={key === way} onClick={() => setWay(key)}>
              {WAYS[key]}
            </button>
          ))}
        </div>
      </div>
      <code>SELECT * FROM users WHERE name =</code>
      <div className="tiles">
        <span className="tiles-box" data-broken={command !== ''}>
          <Tiles text={name} />
        </span>
        {command && (
          <mark>
            <Tiles text={command} from={name.length} />
          </mark>
        )}
      </div>
      <ul className="injection-users" aria-label="Users in the table, made up">
        {USERS.map((user, i) => (
          <li key={user} data-out={found.includes(user)} style={{ '--n': i } as CSSProperties}>
            {user}
          </li>
        ))}
      </ul>
      <p role="status">
        <b>
          {found.length} of {USERS.length} users come back.
        </b>{' '}
        {leaks
          ? 'The quote ended the name early, and the rest was read as a command that is always true.'
          : command
            ? 'The quote ended the name early and the query broke. An attacker would keep trying.'
            : way === 'joined'
              ? 'This works, until somebody types a quote.'
              : 'The name travels in a box of its own, so it stays a name whatever is typed.'}
      </p>
    </div>
  )
}
