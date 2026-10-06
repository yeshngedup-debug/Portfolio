import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { db } from '@/server/db/client'
import { SEED_SETTINGS, SEED_SERVICES, SEED_PROJECTS, SEED_SKILL_GROUPS, SEED_SKILLS, SEED_SOCIAL_LINKS } from '@/server/db/seed'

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

  const services = await db.query.services.findMany()
  const projects = await db.query.projects.findMany()
  const skillGroups = await db.query.skillGroups.findMany()
  const skills = await db.query.skills.findMany()
  const socials = await db.query.socialLinks.findMany()

  html = html.replaceAll(SEED_SETTINGS.siteTitle, settings.siteTitle)
  html = html.replaceAll(SEED_SETTINGS.seoDescription, settings.seoDescription)
  html = html.replaceAll(SEED_SETTINGS.heroName, settings.heroName)
  html = html.replaceAll(SEED_SETTINGS.heroRoleLines.join(' '), settings.heroRoleLines.join(' '))
  html = html.replaceAll(SEED_SETTINGS.heroBio, settings.heroBio)
  html = html.replaceAll(SEED_SETTINGS.heroCtaLabel, settings.heroCtaLabel)
  html = html.replaceAll(SEED_SETTINGS.availabilityLabel, settings.availabilityLabel)
  if (SEED_SETTINGS.availabilityHref && settings.availabilityHref) {
    html = html.replaceAll(SEED_SETTINGS.availabilityHref, settings.availabilityHref)
  }
  html = html.replaceAll(SEED_SETTINGS.servicesHeading, settings.servicesHeading)
  html = html.replaceAll(SEED_SETTINGS.worksHeading, settings.worksHeading)
  html = html.replaceAll(SEED_SETTINGS.skillsHeading, settings.skillsHeading)
  html = html.replaceAll(SEED_SETTINGS.aboutHeading, settings.aboutHeading)
  html = html.replaceAll(SEED_SETTINGS.philosophyQuote, settings.philosophyQuote)
  html = html.replaceAll(SEED_SETTINGS.contactHeading, settings.contactHeading)
  if (SEED_SETTINGS.closerHeading && settings.closerHeading) {
    html = html.replaceAll(SEED_SETTINGS.closerHeading, settings.closerHeading)
  }
  html = html.replaceAll(SEED_SETTINGS.localTimeZone, settings.localTimeZone)
  if (SEED_SETTINGS.footerNote && settings.footerNote) {
    html = html.replaceAll(SEED_SETTINGS.footerNote, settings.footerNote)
  }

  for (let i = 0; i < SEED_SETTINGS.aboutBlocks.length; i++) {
    const seedBlock = SEED_SETTINGS.aboutBlocks[i]!
    const rowBlock = settings.aboutBlocks[i]!
    if (seedBlock && rowBlock && seedBlock.text) {
      html = html.replaceAll(seedBlock.text, rowBlock.text)
    }
  }

  for (let i = 0; i < SEED_SERVICES.length; i++) {
    const seed = SEED_SERVICES[i]!
    const row = services[i]
    if (!row) continue
    html = html.replaceAll(seed.title, row.title)
    html = html.replaceAll(seed.description, row.description)
    if (seed.tags.join(', ') !== row.tags.join(', ')) {
      html = html.replaceAll(seed.tags.join(', '), row.tags.join(', '))
    }
  }

  for (let i = 0; i < SEED_PROJECTS.length; i++) {
    const seed = SEED_PROJECTS[i]!
    const row = projects[i]
    if (!row) continue
    html = html.replaceAll(seed.title, row.title)
    html = html.replaceAll(seed.category, row.category)
    html = html.replaceAll(seed.summary, row.summary)
  }

  for (let i = 0; i < SEED_SKILL_GROUPS.length; i++) {
    const seed = SEED_SKILL_GROUPS[i]!
    const row = skillGroups[i]
    if (!row) continue
    html = html.replaceAll(seed.title, row.title)
  }

  for (let i = 0; i < SEED_SKILLS.length; i++) {
    const seed = SEED_SKILLS[i]!
    const row = skills[i]
    if (!row) continue
    html = html.replaceAll(seed.name, row.name)
  }

  for (let i = 0; i < SEED_SOCIAL_LINKS.length; i++) {
    const seed = SEED_SOCIAL_LINKS[i]!
    const row = socials[i]
    if (!row) continue
    html = html.replaceAll(seed.label, row.label)
    html = html.replaceAll(seed.url, row.url)
  }

  return new NextResponse(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-cache, no-store, must-revalidate',
    },
  })
}

export const dynamic = 'force-dynamic'
