import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { eq } from 'drizzle-orm'
import { migrate } from 'drizzle-orm/libsql/migrator'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createTempDbUrl } from '../helpers/temp-db'
import { createDb } from '../../src/server/db/client'
import { seed } from '../../src/server/db/seed'
import {
  projects,
  services,
  siteSettings,
  skillGroups,
  skills,
  socialLinks,
} from '../../src/server/db/schema'

/**
 * Guards the seed against the failure mode that matters most here: copy that
 * drifts away from the site being rebuilt.
 *
 * The check cannot be a raw substring search. `public/index.html` renders
 * headings as one `<span>` per *character* — including a `<span>` holding a
 * single space — and renders word-lines as `pr-2` spans with no whitespace
 * between them at all. Measured: `YESHEY` occurs 0 times, and
 * "Build the thing" is unfindable, even though both are plainly on the page.
 * An earlier pass of this task searched the raw file, concluded
 * `philosophyQuote` was fabricated, and was wrong.
 *
 * So both sides are normalised — entities decoded, every whitespace character
 * removed — before comparing. That still fails a genuine mistranscription
 * (a missing word, a wrong name) while surviving the animation markup.
 *
 * Two tiers, because they catch different mistakes:
 *
 *  1. `expectInDocument` searches the whole normalised file, so copy that
 *     legitimately lives in an attribute passes. Project `summary` is seeded
 *     from each card's `alt` text, and stripping tags would delete it.
 *  2. `expectInVisibleText` searches tag-stripped text only, so copy that
 *     exists *solely* in an attribute fails. A heading that ended up in an
 *     `alt` instead of an `h2` passes tier 1 and fails this one.
 */
const MIGRATIONS_FOLDER = join(process.cwd(), 'src/server/db/migrations')
const PAGE = join(process.cwd(), 'public/index.html')

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  mdash: '—',
  ndash: '–',
}

/** Decodes the numeric and named entities `public/index.html` actually uses. */
function decodeEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (match, name: string) => NAMED_ENTITIES[name] ?? match)
}

const squash = (input: string): string => decodeEntities(input).replace(/\s+/g, '')

/**
 * `documentHaystack` keeps attribute values, so alt text and hrefs survive.
 * `visibleHaystack` strips tags, so character-split headings concatenate into
 * readable words. Neither alone covers the page:
 * `alt="LHAKGAY web platform dashboard…"` is only in the first, while the
 * hero name is one `<span>` per character (`Y`,`E`,`S`…) and is only in the
 * second — measured: `YESHEY` occurs 0 times in the raw file.
 */
const rawHtml = readFileSync(PAGE, 'utf8')
const documentHaystack = squash(rawHtml)
const visibleHaystack = squash(rawHtml.replace(/<[^>]*>/g, ' '))

/**
 * Tier 1: the copy must exist somewhere on the page — either as rendered text
 * or as an attribute value.
 */
function expectOnPage(value: string, label: string): void {
  const needle = squash(value)
  expect(
    documentHaystack.includes(needle) || visibleHaystack.includes(needle),
    `${label} must appear in public/index.html`,
  ).toBe(true)
}

/**
 * Tier 2: the copy must be *rendered*, not merely present in an attribute.
 * Catches a heading that ended up in an `alt` instead of an `h2`, which
 * tier 1 would happily accept.
 */
function expectInVisibleText(value: string, label: string): void {
  expect(visibleHaystack, `${label} must render as visible text`).toContain(squash(value))
}

let url: string
let db: ReturnType<typeof createDb>

/** The singleton row. Its presence is asserted by the count test above. */
async function settings() {
  const row = await db.query.siteSettings.findFirst()
  if (!row) throw new Error('site_settings row missing')
  return row
}

beforeAll(async () => {
  url = createTempDbUrl().url
  db = createDb(url)
  await migrate(db, { migrationsFolder: MIGRATIONS_FOLDER })
  await seed(db)
})

afterAll(() => {
  db.$client.close()
})

describe('seed row counts', () => {
  it('writes exactly the rows the live page renders', async () => {
    expect(await db.$count(siteSettings)).toBe(1)
    expect(await db.$count(services)).toBe(3)
    expect(await db.$count(projects)).toBe(5)
    expect(await db.$count(skillGroups)).toBe(3)
    expect(await db.$count(skills)).toBe(14)
    expect(await db.$count(socialLinks)).toBe(3)
  })

  it('stores the singleton settings row under id "main"', async () => {
    const row = await db.query.siteSettings.findFirst()
    expect(row?.id).toBe('main')
  })
})

describe('transcription guard — site settings', () => {
  it('seeds every copy string from the live page verbatim', async () => {
    const row = await settings()

    const copy: Array<[string, string]> = [
      ['siteTitle', row.siteTitle],
      ['seoDescription', row.seoDescription],
      ['heroName', row.heroName],
      ['heroBio', row.heroBio],
      ['heroCtaLabel', row.heroCtaLabel],
      ['availabilityLabel', row.availabilityLabel],
      ['availabilityHref', row.availabilityHref ?? ''],
      ['servicesHeading', row.servicesHeading],
      ['worksHeading', row.worksHeading],
      ['skillsHeading', row.skillsHeading],
      ['aboutHeading', row.aboutHeading],
      ['philosophyQuote', row.philosophyQuote],
      ['contactHeading', row.contactHeading],
      ['closerHeading', row.closerHeading],
    ]

    for (const [label, value] of copy) expectOnPage(value, label)
    for (const line of row.heroRoleLines) expectOnPage(line, 'heroRoleLines entry')
    for (const block of row.aboutBlocks) expectOnPage(block.text, 'aboutBlocks entry')
  })

  it('renders the headings as visible text, not attribute values', async () => {
    const row = await settings()

    for (const heading of [
      row.heroName,
      row.servicesHeading,
      row.worksHeading,
      row.skillsHeading,
      row.aboutHeading,
      row.contactHeading,
      row.closerHeading,
      row.philosophyQuote,
    ]) {
      expectInVisibleText(heading, 'heading')
    }

    for (const block of row.aboutBlocks) expectInVisibleText(block.text, 'aboutBlocks entry')
  })

  it('seeds the hero role as the single line the page renders', async () => {
    const row = await settings()
    // The live hero renders all 16 words in one <div> with zero <br>.
    expect(row.heroRoleLines).toHaveLength(1)
    expect(row.heroRoleLines[0]).toBe(
      'Computer Science student focused on backend architecture, database design, and 2D asset creation & animation.',
    )
  })

  it(`keeps "Let's Make It Happen" out of contactHeading`, async () => {
    const row = await settings()
    // They are two different elements on the page: the closer is a bare <h2>
    // outside #Contact; contactHeading is the h2#contact-heading that
    // <section id="Contact" aria-labelledby="contact-heading"> points at.
    expect(row.contactHeading).toBe('Have a project in mind?')
    expect(row.closerHeading).toBe("Let's Make It Happen")
  })

  it('seeds the CTA label without the SVG arrow', async () => {
    const row = await settings()
    expect(row.heroCtaLabel).toBe('CONTACT')
  })

  it('seeds null for copy the live page does not have', async () => {
    const row = await settings()
    // No eyebrow markup exists (0 `eyebrow` matches), no subheading, no (c).
    for (const nullable of [
      row.servicesEyebrow,
      row.worksEyebrow,
      row.skillsEyebrow,
      row.aboutEyebrow,
      row.contactEyebrow,
      row.contactSubheading,
      row.footerNote,
    ]) {
      expect(nullable).toBeNull()
    }
  })

  it('seeds the timezone the built chunk actually renders', async () => {
    const row = await settings()
    // home-page.js: timezone:"Asia/Thimphu", shortName:"BTT". The page itself
    // only ever renders "Loading...", so this cannot come from index.html.
    expect(row.localTimeZone).toBe('Asia/Thimphu')
  })
})

describe('transcription guard — services, skills, socials', () => {
  it('seeds service copy and the three tag groups each card shows', async () => {
    const rows = await db.select().from(services).orderBy(services.sortOrder)

    expect(rows.map((r) => r.indexLabel)).toEqual(['01', '02', '03'])
    for (const row of rows) {
      expectOnPage(row.title, 'services.title')
      expectInVisibleText(row.description, 'services.description')
      expect(row.tags).toHaveLength(3)
      for (const tag of row.tags) expectOnPage(tag, 'services.tags entry')
    }
  })

  it('seeds three skill groups holding 5, 4 and 5 skills', async () => {
    const groups = await db.select().from(skillGroups).orderBy(skillGroups.sortOrder)
    expect(groups.map((g) => g.title)).toEqual(['Languages', 'Databases', 'Tools & Other'])

    const counts: number[] = []
    for (const group of groups) {
      const members = await db.select().from(skills).where(eq(skills.groupId, group.id))
      expect(members.length).toBeGreaterThan(0)
      counts.push(members.length)
      for (const member of members) expectOnPage(member.name, 'skills.name')
    }
    expect(counts).toEqual([5, 4, 5])
  })

  it('seeds the three external social links the page links to', async () => {
    const rows = await db.select().from(socialLinks).orderBy(socialLinks.sortOrder)
    expect(rows.map((r) => r.label)).toEqual(['Linkedin', 'Instagram', 'Github'])
    for (const row of rows) {
      expect(row.visible).toBe(true)
      // Labels render as text; URLs only ever appear in href attributes.
      expectInVisibleText(row.label, 'socialLinks.label')
      expect(documentHaystack).toContain(squash(row.url))
    }
  })
})

describe('projects', () => {
  it('seeds two live and three placeholder cards', async () => {
    const rows = await db.select().from(projects).orderBy(projects.sortOrder)
    expect(rows.filter((r) => r.status === 'live').map((r) => r.title)).toEqual([
      'LHAKGAY',
      'RIGPEL',
    ])
    expect(rows.filter((r) => r.status === 'coming_soon').map((r) => r.title)).toEqual([
      'Project 03',
      'Project 04',
      'Project 05',
    ])
  })

  it('transcribes the card label slot verbatim, including the placeholder swap', async () => {
    const rows = await db.select().from(projects).orderBy(projects.sortOrder)
    // The small mono label above each title reads "Web Platform" on the two
    // shipped cards and "Coming Soon" on the three placeholders.
    expect(rows.map((r) => r.category)).toEqual([
      'Web Platform',
      'Web Platform',
      'Coming Soon',
      'Coming Soon',
      'Coming Soon',
    ])
    for (const row of rows) expectOnPage(row.category, 'projects.category')
  })

  it('seeds the "Development" pill every card renders', async () => {
    const rows = await db.select().from(projects)
    expect(rows.every((r) => r.tag === 'Development')).toBe(true)
  })

  it('takes summary from each card alt text and leaves body empty', async () => {
    const rows = await db.select().from(projects).orderBy(projects.sortOrder)
    expect(rows.map((r) => r.summary)).toEqual([
      'LHAKGAY web platform dashboard showing project management interface',
      'RIGPEL web platform interface showing database management tools',
      'Project 03 - Coming Soon placeholder',
      'Project 04 - Coming Soon placeholder',
      'Project 05 - Coming Soon placeholder',
    ])
    // The live site has no project detail copy at all, so nothing is invented.
    expect(rows.every((r) => r.body === '')).toBe(true)
    for (const row of rows) expectOnPage(row.summary, 'projects.summary')
  })

  it('leaves cover images null rather than fabricating media rows', async () => {
    const rows = await db.select().from(projects)
    // media.uploadedBy is a non-null FK to users, which needs an argon2
    // passwordHash; seeding it would mean inventing a credential.
    expect(rows.every((r) => r.coverImageId === null)).toBe(true)
  })
})

describe('idempotency', () => {
  it('leaves identical row counts when run twice', async () => {
    const before = {
      siteSettings: await db.$count(siteSettings),
      services: await db.$count(services),
      projects: await db.$count(projects),
      skillGroups: await db.$count(skillGroups),
      skills: await db.$count(skills),
      socialLinks: await db.$count(socialLinks),
    }

    await seed(db)

    expect({
      siteSettings: await db.$count(siteSettings),
      services: await db.$count(services),
      projects: await db.$count(projects),
      skillGroups: await db.$count(skillGroups),
      skills: await db.$count(skills),
      socialLinks: await db.$count(socialLinks),
    }).toEqual(before)
  })

  it('clears rows an owner added before re-seeding', async () => {
    await db.insert(skills).values({ id: 'stale-skill', groupId: 'languages', name: 'Rust', sortOrder: 99 })
    expect(await db.$count(skills)).toBe(15)

    await seed(db)

    expect(await db.$count(skills)).toBe(14)
    expect(await db.query.skills.findFirst({ where: eq(skills.id, 'stale-skill') })).toBeUndefined()
  })
})