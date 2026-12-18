import type { IncomingMessage } from 'node:http'
import { get } from 'node:https'
import { json } from 'node:stream/consumers'
import { z } from 'zod'

const DAY = 24 * 60 * 60
const PER_TOPIC = 12

/** Topic, the words that must appear in a headline, and how many days back to look. */
const TOPICS = [
  { topic: 'Databases', words: ['Postgres', 'PostgreSQL', 'SQLite', 'MySQL', 'MongoDB', 'Redis', 'SQL'], days: 30 },
  { topic: 'Backend', words: ['Backend', 'Golang', 'Node.js', 'Docker', 'Kubernetes', 'API'], days: 30 },
  { topic: '2D & motion', words: ['Pixel art', 'Animation', 'Sprite', 'Illustration', 'Game engine'], days: 120 },
] as const

export const TOPIC_NAMES = TOPICS.map(({ topic }) => topic)
export type Story = { id: string; title: string; href: string; site: string; discussion: string; points: number; date: string; topic: string }

const resultSchema = z.object({
  hits: z.array(
    z.object({
      objectID: z.string().regex(/^\d+$/),
      title: z.string().min(1),
      url: z.url({ protocol: /^https?$/ }).optional().catch(undefined),
      points: z.number(),
      created_at: z.iso.datetime(),
    }),
  ),
})

/** Not `fetch`: Next.js keeps the page waiting on a stalled one even after it is given up. The page itself is cached. */
async function load(url: string): Promise<unknown> {
  const signal = AbortSignal.timeout(15_000)
  const response = await new Promise<IncomingMessage>((resolve, reject) => {
    get(url, { signal }, resolve).on('error', reject)
  })
  if (response.statusCode !== 200) {
    response.resume()
    throw new Error(`Hacker News search answered ${response.statusCode}`)
  }
  return json(response)
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

async function search({ topic, words, days }: (typeof TOPICS)[number]): Promise<Story[]> {
  const since = Math.floor(Date.now() / 1000) - days * DAY
  const query = new URLSearchParams({
    query: words.join(' '),
    optionalWords: words.join(' '), // any of them will do
    tags: 'story',
    restrictSearchableAttributes: 'title',
    hitsPerPage: '100',
    numericFilters: `created_at_i>${since},points>20`,
  })
  const { hits } = resultSchema.parse(await load(`https://hn.algolia.com/api/v1/search?${query}`))
  // the search also accepts near misses and half phrases, so check for the words themselves
  const whole = new RegExp(`(^|\\W)(${words.map(escape).join('|')})s?(\\W|$)`, 'i')
  return hits
    .filter(({ title }) => whole.test(title))
    .sort((a, b) => b.points - a.points)
    .slice(0, PER_TOPIC)
    .map(({ objectID, title, url, points, created_at }) => {
      const discussion = `https://news.ycombinator.com/item?id=${objectID}`
      const href = url ?? discussion
      return { id: objectID, title, href, site: new URL(href).hostname.replace(/^www\./, ''), discussion, points, date: created_at, topic }
    })
}

/** Recent stories, newest first. Empty when the news service cannot be reached. */
export async function getStories(): Promise<Story[]> {
  const results = await Promise.allSettled(TOPICS.map(search))
  const failed = results.filter((result) => result.status === 'rejected')
  if (failed.length) console.error(`[radar] ${failed.length} of ${results.length} searches failed: ${failed[0]!.reason}`)
  // On the live site, failing here keeps the last complete page. A build has none to keep, so it shows what it got.
  if (failed.length && process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') {
    throw new Error('The news service could not be reached')
  }

  const found = results.flatMap((result) => (result.status === 'fulfilled' ? result.value : []))
  // a story that fits two topics stays under the first
  const unique = found.filter((story, i) => found.findIndex(({ id }) => id === story.id) === i)
  return unique.sort((a, b) => b.date.localeCompare(a.date))
}
