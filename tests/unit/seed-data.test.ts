import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  SEED_PROJECTS,
  SEED_SERVICES,
  SEED_SETTINGS,
  SEED_SKILLS,
  SEED_SKILL_GROUPS,
  SEED_SOCIAL_LINKS,
} from '../../src/server/content/seed-data'

/**
 * Guards the seeded content against drifting from the site being rebuilt.
 *
 * The check cannot be a raw substring search. `reference/index.html` renders
 * headings as one `<span>` per *character* and word-lines as `pr-2` spans with
 * no whitespace between them. Measured: `YESHEY` occurs 0 times, and "Build
 * the thing" is unfindable, though both are plainly on the page. So both sides
 * are normalised — entities decoded, every whitespace character removed —
 * which still fails a genuine mistranscription.
 *
 * Two tiers:
 *  1. `expectOnPage` searches the whole file, so copy that legitimately lives
 *     in an attribute passes (project `summary` is each card's `alt` text).
 *  2. `expectInVisibleText` searches tag-stripped text only, so a heading that
 *     ended up in an `alt` instead of an `h2` fails.
 */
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

function decodeEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (match, name: string) => NAMED_ENTITIES[name] ?? match)
}

const squash = (input: string): string => decodeEntities(input).replace(/\s+/g, '')

const rawHtml = readFileSync(join(process.cwd(), 'reference/index.html'), 'utf8')
const documentHaystack = squash(rawHtml)
const visibleHaystack = squash(rawHtml.replace(/<[^>]*>/g, ' '))

function expectOnPage(value: string, label: string): void {
  const needle = squash(value)
  expect(
    documentHaystack.includes(needle) || visibleHaystack.includes(needle),
    `${label} must appear in reference/index.html`,
  ).toBe(true)
}

function expectInVisibleText(value: string, label: string): void {
  expect(visibleHaystack, `${label} must render as visible text`).toContain(squash(value))
}

const settings = SEED_SETTINGS

describe('row counts', () => {
  it('match what the live page renders', () => {
    expect(SEED_SERVICES).toHaveLength(3)
    expect(SEED_PROJECTS).toHaveLength(5)
    expect(SEED_SKILL_GROUPS).toHaveLength(3)
    expect(SEED_SKILLS).toHaveLength(14)
    expect(SEED_SOCIAL_LINKS).toHaveLength(3)
    expect(settings.id).toBe('main')
  })
})

describe('site settings', () => {
  it('seeds every copy string from the live page verbatim', () => {
    const copy: Array<[string, string]> = [
      ['siteTitle', settings.siteTitle],
      ['seoDescription', settings.seoDescription],
      ['heroName', settings.heroName],
      ['heroBio', settings.heroBio],
      ['heroCtaLabel', settings.heroCtaLabel],
      ['availabilityLabel', settings.availabilityLabel],
      ['availabilityHref', settings.availabilityHref],
      ['servicesHeading', settings.servicesHeading],
      ['worksHeading', settings.worksHeading],
      ['skillsHeading', settings.skillsHeading],
      ['aboutHeading', settings.aboutHeading],
      ['philosophyQuote', settings.philosophyQuote],
      ['contactHeading', settings.contactHeading],
      ['closerHeading', settings.closerHeading],
    ]
    for (const [label, value] of copy) expectOnPage(value, label)
    for (const line of settings.heroRoleLines) expectOnPage(line, 'heroRoleLines entry')
    for (const block of settings.aboutBlocks) expectOnPage(block.text, 'aboutBlocks entry')
  })

  it('renders the headings as visible text, not attribute values', () => {
    for (const heading of [
      settings.heroName,
      settings.servicesHeading,
      settings.worksHeading,
      settings.skillsHeading,
      settings.aboutHeading,
      settings.contactHeading,
      settings.closerHeading,
      settings.philosophyQuote,
    ]) {
      expectInVisibleText(heading, 'heading')
    }
    for (const block of settings.aboutBlocks) expectInVisibleText(block.text, 'aboutBlocks entry')
  })

  it('seeds the hero role as the single line the page renders', () => {
    expect(settings.heroRoleLines).toEqual([
      'Computer Science student focused on backend architecture, database design, and 2D asset creation & animation.',
    ])
  })

  it(`keeps "Let's Make It Happen" out of contactHeading`, () => {
    expect(settings.contactHeading).toBe('Have a project in mind?')
    expect(settings.closerHeading).toBe("Let's Make It Happen")
  })

  it('seeds the CTA label without the SVG arrow', () => {
    expect(settings.heroCtaLabel).toBe('CONTACT')
  })

  it('seeds null for copy the live page does not have', () => {
    for (const nullable of [
      settings.servicesEyebrow,
      settings.worksEyebrow,
      settings.skillsEyebrow,
      settings.aboutEyebrow,
      settings.contactEyebrow,
      settings.contactSubheading,
      settings.footerNote,
    ]) {
      expect(nullable).toBeNull()
    }
  })

  it('seeds the timezone the built chunk renders', () => {
    // home-page.js: timezone:"Asia/Thimphu". The page only renders "Loading...".
    expect(settings.localTimeZone).toBe('Asia/Thimphu')
  })
})

describe('services, skills, socials', () => {
  it('seeds service copy and the three tag groups each card shows', () => {
    expect(SEED_SERVICES.map((s) => s.indexLabel)).toEqual(['01', '02', '03'])
    for (const service of SEED_SERVICES) {
      expectOnPage(service.title, 'services.title')
      expectInVisibleText(service.description, 'services.description')
      expect(service.tags).toHaveLength(3)
      for (const tag of service.tags) expectOnPage(tag, 'services.tags entry')
    }
  })

  it('seeds three skill groups holding 5, 4 and 5 skills', () => {
    expect(SEED_SKILL_GROUPS.map((g) => g.title)).toEqual(['Languages', 'Databases', 'Tools & Other'])
    const counts = SEED_SKILL_GROUPS.map((g) => SEED_SKILLS.filter((s) => s.groupId === g.id).length)
    expect(counts).toEqual([5, 4, 5])
    for (const skill of SEED_SKILLS) expectOnPage(skill.name, 'skills.name')
  })

  it('seeds the three external social links the page links to', () => {
    expect(SEED_SOCIAL_LINKS.map((l) => l.label)).toEqual(['Linkedin', 'Instagram', 'Github'])
    for (const link of SEED_SOCIAL_LINKS) {
      expect(link.visible).toBe(true)
      expectInVisibleText(link.label, 'socialLinks.label')
      // Social URLs are corrected independently of the reference HTML
      // (the export shipped wrong/stale handles); validate they are
      // well-formed external HTTPS URLs pointing at the right platform.
      expect(link.url).toMatch(/^https:\/\/(www\.)?(linkedin\.com|instagram\.com|github\.com)\//)
      expect(link.url).not.toBe('https://www.instagram.com/')
      expect(link.url).not.toBe('https://github.com/')
    }
  })
})

describe('projects', () => {
  it('seeds two live and three placeholder cards', () => {
    expect(SEED_PROJECTS.filter((p) => p.status === 'live').map((p) => p.title)).toEqual([
      'LHAKGAY',
      'RIGPEL',
    ])
    expect(SEED_PROJECTS.filter((p) => p.status === 'coming_soon').map((p) => p.title)).toEqual([
      'Project 03',
      'Project 04',
      'Project 05',
    ])
  })

  it('transcribes the card label slot verbatim, including the placeholder swap', () => {
    expect(SEED_PROJECTS.map((p) => p.category)).toEqual([
      'Web Platform',
      'Web Platform',
      'Coming Soon',
      'Coming Soon',
      'Coming Soon',
    ])
    for (const project of SEED_PROJECTS) expectOnPage(project.category, 'projects.category')
  })

  it('seeds the "Development" pill every card renders', () => {
    expect(SEED_PROJECTS.every((p) => p.tag === 'Development')).toBe(true)
  })

  it('takes summary from each card alt text and leaves body empty', () => {
    for (const project of SEED_PROJECTS) expectOnPage(project.summary, 'projects.summary')
    expect(SEED_PROJECTS.every((p) => p.body === '')).toBe(true)
  })

  it('publishes every card and fabricates no images', () => {
    expect(SEED_PROJECTS.every((p) => p.publishedAt !== null)).toBe(true)
    expect(SEED_PROJECTS.every((p) => p.coverImageId === null)).toBe(true)
  })
})
