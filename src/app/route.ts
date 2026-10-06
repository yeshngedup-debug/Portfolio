import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { db } from '@/server/db/client'
import { SEED_SETTINGS, SEED_SERVICES, SEED_PROJECTS, SEED_SKILL_GROUPS, SEED_SKILLS, SEED_SOCIAL_LINKS } from '@/server/db/seed'

/**
 * One slice of the template, flagged by whether it is script
 * content. Replacements behave differently in each: markup
 * segments escape HTML entities, script segments (the RSC
 * flight payload and JSON-LD blocks) keep the raw value so
 * the embedded JSON stays valid, with only `</` neutralised
 * so a value cannot close the script block early.
 */
type Segment = { text: string; isScript: boolean }

/**
 * Splits the template at <script> boundaries. The opening tag
 * stays with the markup before it; the closing tag starts the
 * next markup segment, so both tags are treated as markup.
 */
function segmentByScripts(template: string): Segment[] {
  const segments: Segment[] = []
  const openTag = /<script\b[^>]*>/i
  let rest = template
  for (;;) {
    const open = openTag.exec(rest)
    if (!open) {
      segments.push({ text: rest, isScript: false })
      return segments
    }
    const openEnd = open.index + open[0].length
    segments.push({ text: rest.slice(0, openEnd), isScript: false })
    const close = /<\/script/i.exec(rest.slice(openEnd))
    if (!close) {
      segments.push({ text: rest.slice(openEnd), isScript: true })
      return segments
    }
    segments.push({ text: rest.slice(openEnd, openEnd + close.index), isScript: true })
    rest = rest.slice(openEnd + close.index)
  }
}

/** Escapes a value for markup (text or attribute) context. */
function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

/**
 * Escapes a value destined for inside a script block: JSON-safe
 * (backslash and quote) plus `</` → `<\/` so the value cannot
 * terminate the block. `<\/` is valid JSON and decodes to `</`.
 */
function escapeScriptValue(value: string): string {
  return value
    .replaceAll('\\', '\\\\')
    .replaceAll('"', '\\"')
    .replaceAll('</', '<\\/')
}

/**
 * Replaces every occurrence of a seed string with the DB value,
 * escaping per segment. The seed itself is trusted (committed
 * template text); only the replacement value is untrusted.
 */
function inject(segments: Segment[], seed: string, value: string): Segment[] {
  const markupValue = escapeHtml(value)
  const scriptValue = escapeScriptValue(value)
  return segments.map((segment) => ({
    ...segment,
    text: segment.isScript
      ? segment.text.replaceAll(seed, scriptValue)
      : segment.text.replaceAll(seed, markupValue),
  }))
}

export async function GET(_request: NextRequest) {
  const htmlPath = join(process.cwd(), 'public', 'index.html')
  let html = await readFile(htmlPath, 'utf8')

  // Keep the old static site's scripts/media working under a public folder that
  // does not collide with Next's own /_next output.
  html = html.replaceAll('/_next/', '/_oldnext/')

  const settings = await db.query.siteSettings.findFirst()
  if (!settings) {
    return new NextResponse('<p>site_settings is empty — run npm run db:seed</p>', {
      headers: { 'content-type': 'text/html; charset=utf-8' },
    })
  }

  // Explicit orderBy: the replacements below correlate rows with
  // the seed arrays by index, and SQLite returns rows in an
  // unspecified order without it.
  const services = await db.query.services.findMany({ orderBy: (s, { asc }) => [asc(s.sortOrder)] })
  const projects = await db.query.projects.findMany({ orderBy: (p, { asc }) => [asc(p.sortOrder)] })
  const skillGroups = await db.query.skillGroups.findMany({ orderBy: (g, { asc }) => [asc(g.sortOrder)] })
  const skills = await db.query.skills.findMany({ orderBy: (s, { asc }) => [asc(s.sortOrder)] })
  const socials = await db.query.socialLinks.findMany({ orderBy: (s, { asc }) => [asc(s.sortOrder)] })

  let segments = segmentByScripts(html)

  segments = inject(segments, SEED_SETTINGS.siteTitle, settings.siteTitle)
  segments = inject(segments, SEED_SETTINGS.seoDescription, settings.seoDescription)
  segments = inject(segments, SEED_SETTINGS.heroName, settings.heroName)
  segments = inject(segments, SEED_SETTINGS.heroRoleLines.join(' '), settings.heroRoleLines.join(' '))
  segments = inject(segments, SEED_SETTINGS.heroBio, settings.heroBio)
  segments = inject(segments, SEED_SETTINGS.heroCtaLabel, settings.heroCtaLabel)
  segments = inject(segments, SEED_SETTINGS.availabilityLabel, settings.availabilityLabel)
  if (SEED_SETTINGS.availabilityHref && settings.availabilityHref) {
    segments = inject(segments, SEED_SETTINGS.availabilityHref, settings.availabilityHref)
  }
  segments = inject(segments, SEED_SETTINGS.servicesHeading, settings.servicesHeading)
  segments = inject(segments, SEED_SETTINGS.worksHeading, settings.worksHeading)
  segments = inject(segments, SEED_SETTINGS.skillsHeading, settings.skillsHeading)
  segments = inject(segments, SEED_SETTINGS.aboutHeading, settings.aboutHeading)
  segments = inject(segments, SEED_SETTINGS.philosophyQuote, settings.philosophyQuote)
  segments = inject(segments, SEED_SETTINGS.contactHeading, settings.contactHeading)
  if (SEED_SETTINGS.closerHeading && settings.closerHeading) {
    segments = inject(segments, SEED_SETTINGS.closerHeading, settings.closerHeading)
  }
  segments = inject(segments, SEED_SETTINGS.localTimeZone, settings.localTimeZone)
  if (SEED_SETTINGS.footerNote && settings.footerNote) {
    segments = inject(segments, SEED_SETTINGS.footerNote, settings.footerNote)
  }

  for (let i = 0; i < SEED_SETTINGS.aboutBlocks.length; i++) {
    const seedBlock = SEED_SETTINGS.aboutBlocks[i]!
    const rowBlock = settings.aboutBlocks[i]
    if (seedBlock && rowBlock && seedBlock.text) {
      segments = inject(segments, seedBlock.text, rowBlock.text)
    }
  }

  for (let i = 0; i < SEED_SERVICES.length; i++) {
    const seed = SEED_SERVICES[i]!
    const row = services[i]
    if (!row) continue
    segments = inject(segments, seed.title, row.title)
    segments = inject(segments, seed.description, row.description)
    if (seed.tags.join(', ') !== row.tags.join(', ')) {
      segments = inject(segments, seed.tags.join(', '), row.tags.join(', '))
    }
  }

  for (let i = 0; i < SEED_PROJECTS.length; i++) {
    const seed = SEED_PROJECTS[i]!
    const row = projects[i]
    if (!row) continue
    segments = inject(segments, seed.title, row.title)
    segments = inject(segments, seed.category, row.category)
    segments = inject(segments, seed.summary, row.summary)
  }

  for (let i = 0; i < SEED_SKILL_GROUPS.length; i++) {
    const seed = SEED_SKILL_GROUPS[i]!
    const row = skillGroups[i]
    if (!row) continue
    segments = inject(segments, seed.title, row.title)
  }

  for (let i = 0; i < SEED_SKILLS.length; i++) {
    const seed = SEED_SKILLS[i]!
    const row = skills[i]
    if (!row) continue
    segments = inject(segments, seed.name, row.name)
  }

  for (let i = 0; i < SEED_SOCIAL_LINKS.length; i++) {
    const seed = SEED_SOCIAL_LINKS[i]!
    const row = socials[i]
    if (!row) continue
    segments = inject(segments, seed.label, row.label)
    segments = inject(segments, seed.url, row.url)
  }

  return new NextResponse(segments.map((segment) => segment.text).join(''), {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-cache, no-store, must-revalidate',
    },
  })
}

export const dynamic = 'force-dynamic'
