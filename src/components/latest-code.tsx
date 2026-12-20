import type { CSSProperties } from 'react'
import { github, repositories } from '@/content'
import CodeText from './code-text'

type Repository = { name: string; language: string | null; html_url: string; pushed_at: string }

const SHOWN = 4
const SIX_HOURS = 21_600
const WEEKS = 20

const ask = (path: string) =>
  fetch(`https://api.github.com/${path}`, { next: { revalidate: SIX_HOURS }, signal: AbortSignal.timeout(20_000) })

/** How many commits each of the last weeks had, oldest first. Null if GitHub does not say. */
async function commits(name: string) {
  try {
    // it answers 202 without a body while it is still counting
    for (let tries = 0; tries < 3; tries++) {
      if (tries) await new Promise((resolve) => setTimeout(resolve, 2500))
      const response = await ask(`repos/${github}/${name}/stats/participation`)
      if (response.status === 202) continue
      if (!response.ok) return null
      const { all } = (await response.json()) as { all: number[] }
      return all.slice(-WEEKS)
    }
  } catch {
    // too slow: the repository is still listed, without its weeks
  }
  return null
}

/** The newest public work, straight from GitHub. Nothing if GitHub does not answer. */
async function latest() {
  try {
    const response = await ask(`users/${github}/repos?sort=pushed&per_page=30`)
    if (!response.ok) return []
    const found = (await response.json()) as Repository[]
    const shown = found
      .flatMap((item) => {
        const known = repositories[item.name]
        return known ? [{ ...item, ...known, repository: item.name }] : []
      })
      .slice(0, SHOWN)
    return Promise.all(
      shown.map(async (item) => ({
        href: item.html_url,
        name: item.name,
        about: item.about,
        language: item.language,
        when: new Date(item.pushed_at).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }),
        weeks: await commits(item.repository),
      })),
    )
  } catch {
    return []
  }
}

export default async function LatestCode() {
  const work = await latest()
  return (
    <section className="code" aria-labelledby="code">
      <h2 id="code">
        <CodeText>Latest code</CodeText>
      </h2>
      <p>A square for each of the last {WEEKS} weeks, larger with more commits.</p>
      {work.length ? (
        <ul>
          {work.map((item) => (
            <li key={item.href}>
              <a href={item.href}>
                <b>{item.name}</b>
                <small>{[item.language, item.when].filter(Boolean).join(', ')}</small>
                <span>{item.about}</span>
                {item.weeks && (
                  <span className="commits">
                    <span className="sr-only">
                      {item.weeks.reduce((sum, count) => sum + count, 0)} commits in {WEEKS} weeks
                    </span>
                    {item.weeks.map((count, i) => (
                      <i key={i} data-on={count > 0} style={{ '--n': i, '--much': Math.min(1, 0.45 + count / 12) } as CSSProperties} aria-hidden="true" />
                    ))}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>All of my public code is on GitHub.</p>
      )}
      <a className="text-link" href={`https://github.com/${github}`}>
        See all on GitHub
      </a>
    </section>
  )
}
