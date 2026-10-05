import { join } from 'node:path'
import { eq } from 'drizzle-orm'
import { migrate } from 'drizzle-orm/libsql/migrator'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { getPublishedProjects, getAllProjects, getProjectBySlug, getSitemapProjects } from '../../src/server/content/projects'
import { getVisibleServices } from '../../src/server/content/services'
import { getSiteSettings } from '../../src/server/content/settings'
import { getSkillGroups } from '../../src/server/content/skills'
import { getVisibleSocialLinks } from '../../src/server/content/socials'
import { db } from '../../src/server/db/client'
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
 * `next/cache` is a Next runtime, not a library: `cacheTag()` throws
 * ``cacheTag() can only be called inside a "use cache" function.`` and
 * `cacheLife()` throws the same way whenever `workUnitAsyncStorage` holds no
 * store. Measured on this tree (next 16.3.8) — a plain `node -e` calling them
 * with `__NEXT_USE_CACHE=1` reproduces both throws, and Vitest runs no
 * work unit, so the real functions are unrunnable here.
 *
 * The mock therefore records what each function *asks for* instead of
 * performing it, which turns "declares tag `projects` and lives `hours`" from
 * an untestable assumption into an assertion. The `'use cache'` directive
 * itself stays a no-op string literal under Vitest; `npm run build` is what
 * actually compiles it, since `next.config.ts` sets `cacheComponents: true`.
 */
const cacheDirectives = vi.hoisted(() => ({ tags: [] as string[], lives: [] as string[] }))

vi.mock('next/cache', () => ({
  cacheTag: (...tags: string[]) => {
    cacheDirectives.tags.push(...tags)
  },
  cacheLife: (profile: string) => {
    cacheDirectives.lives.push(profile)
  },
}))

const MIGRATIONS_FOLDER = join(process.cwd(), 'src/server/db/migrations')

/** `seed.ts` pins every project to this sentinel; it is the restore value. */
const SEED_PUBLISHED_AT = new Date('2025-01-01T00:00:00.000Z')
const DRAFT_SLUG = 'lhakgay'

/**
 * `db`, not a private `createDb(url)` handle.
 *
 * The content layer reads the `db` singleton, and `client.ts` resolves it once
 * at module scope from `DATABASE_URL` — which `tests/setup/env.ts` has already
 * pointed at a throwaway database unique to this file. Migrating and seeding
 * that handle is therefore the only way the functions under test can see rows.
 * `seed()` also deletes before inserting, so `afterEach` restores the exact
 * baseline no matter which mutation a test performed.
 */
beforeAll(async () => {
  await migrate(db, { migrationsFolder: MIGRATIONS_FOLDER })
  await seed(db)
})

afterEach(async () => {
  await seed(db)
})

afterAll(() => {
  db.$client.close()
})

describe('project visibility', () => {
  it('omits an unpublished project from the public list', async () => {
    await db.update(projects).set({ publishedAt: null }).where(eq(projects.slug, DRAFT_SLUG))

    expect((await getPublishedProjects()).map((p) => p.slug)).toEqual([
      'rigpel',
      'project-03',
      'project-04',
      'project-05',
    ])

    // Restore publishedAt, as the plan's Step 1 requires, and prove it took.
    await db.update(projects).set({ publishedAt: SEED_PUBLISHED_AT }).where(eq(projects.slug, DRAFT_SLUG))
    expect((await getPublishedProjects()).map((p) => p.slug)).toEqual([
      'lhakgay',
      'rigpel',
      'project-03',
      'project-04',
      'project-05',
    ])
  })

  it('orders published projects by sortOrder', async () => {
    await db.update(projects).set({ sortOrder: 0 }).where(eq(projects.slug, 'project-05'))

    expect((await getPublishedProjects()).map((p) => p.slug)).toEqual([
      'project-05',
      'lhakgay',
      'rigpel',
      'project-03',
      'project-04',
    ])
  })

  it('returns null for an unpublished slug and the row for a published one', async () => {
    expect((await getProjectBySlug('rigpel'))?.title).toBe('RIGPEL')
    expect(await getProjectBySlug('no-such-project')).toBeNull()

    await db.update(projects).set({ publishedAt: null }).where(eq(projects.slug, DRAFT_SLUG))

    expect(await getProjectBySlug(DRAFT_SLUG)).toBeNull()
  })

  it('still returns the unpublished project from the admin path', async () => {
    await db.update(projects).set({ publishedAt: null }).where(eq(projects.slug, DRAFT_SLUG))

    const all = await getAllProjects()

    expect(all.map((p) => p.slug)).toEqual([
      'lhakgay',
      'rigpel',
      'project-03',
      'project-04',
      'project-05',
    ])
    expect(all.find((p) => p.slug === DRAFT_SLUG)?.publishedAt).toBeNull()
  })

  it('orders the admin path by sortOrder too', async () => {
    await db.update(projects).set({ sortOrder: 0 }).where(eq(projects.slug, 'project-05'))

    expect((await getAllProjects()).map((p) => p.slug)).toEqual([
      'project-05',
      'lhakgay',
      'rigpel',
      'project-03',
      'project-04',
    ])
  })

  it('omits an unpublished project from the sitemap projection', async () => {
    await db.update(projects).set({ publishedAt: null }).where(eq(projects.slug, DRAFT_SLUG))

    const sitemap = await getSitemapProjects()

    expect(sitemap.map((p) => p.slug)).toEqual(['rigpel', 'project-03', 'project-04', 'project-05'])
    expect(sitemap).toHaveLength((await getPublishedProjects()).length)
  })

  it('selects every project column for the sitemap projection', async () => {
    // A narrower `select` would type-check as `Project[]` only via a cast, so
    // this asserts the route can actually read slug, body and updatedAt.
    const [firstSitemap] = await getSitemapProjects()
    const [firstAdmin] = await getAllProjects()
    if (!firstSitemap || !firstAdmin) throw new Error('expected seeded projects')

    expect(Object.keys(firstSitemap).sort()).toEqual(Object.keys(firstAdmin).sort())
  })
})

describe('service visibility', () => {
  it('drops an invisible service and keeps the rest in sortOrder', async () => {
    await db.update(services).set({ visible: false }).where(eq(services.id, 'database-design'))
    // Scramble the survivors' sortOrder so rowid order cannot pass by accident.
    await db.update(services).set({ sortOrder: 9 }).where(eq(services.id, 'backend-development'))
    await db.update(services).set({ sortOrder: 0 }).where(eq(services.id, '2d-asset-creation'))

    const visible = await getVisibleServices()

    expect(visible.map((s) => s.id)).toEqual(['2d-asset-creation', 'backend-development'])
    expect(visible.every((s) => s.visible)).toBe(true)
  })

  it('returns all three seeded services untouched', async () => {
    expect((await getVisibleServices()).map((s) => s.id)).toEqual([
      'backend-development',
      'database-design',
      '2d-asset-creation',
    ])
  })
})

describe('social link visibility', () => {
  it('drops an invisible social link and keeps the rest in sortOrder', async () => {
    await db.update(socialLinks).set({ visible: false }).where(eq(socialLinks.id, 'social-instagram'))
    await db.update(socialLinks).set({ sortOrder: 0 }).where(eq(socialLinks.id, 'social-github'))

    const visible = await getVisibleSocialLinks()

    expect(visible.map((s) => s.id)).toEqual(['social-github', 'social-linkedin'])
    expect(visible.every((s) => s.visible)).toBe(true)
  })

  it('returns all three seeded social links untouched', async () => {
    expect((await getVisibleSocialLinks()).map((s) => s.id)).toEqual([
      'social-linkedin',
      'social-instagram',
      'social-github',
    ])
  })
})

describe('skill groups', () => {
  it('returns every group with its nested skills in sortOrder', async () => {
    // Scramble one group's members so rowid order cannot pass by accident.
    await db.update(skills).set({ sortOrder: 99 }).where(eq(skills.id, 'db-postgresql'))

    const groups = await getSkillGroups()

    expect(groups.map((g) => g.title)).toEqual(['Languages', 'Databases', 'Tools & Other'])
    expect(groups.map((g) => g.skills.map((s) => s.name))).toEqual([
      ['Golang', 'JavaScript', 'Python', 'Node.js', 'SQL'],
      // PostgreSQL moved to sortOrder 99, so it now sorts last rather than
      // first as it does in rowid order.
      ['MySQL', 'MongoDB', 'Firebase', 'PostgreSQL'],
      ['Nest.js', 'Supabase', 'Docker', 'Git', 'Cisco Packet Tracer'],
    ])
    expect(groups.reduce((total, g) => total + g.skills.length, 0)).toBe(14)
    for (const group of groups) {
      expect(group.skills.every((s) => s.groupId === group.id)).toBe(true)
    }
  })

  it('orders the groups themselves by sortOrder, not insertion', async () => {
    await db.update(skillGroups).set({ sortOrder: 0 }).where(eq(skillGroups.id, 'tools-other'))

    expect((await getSkillGroups()).map((g) => g.title)).toEqual([
      'Tools & Other',
      'Languages',
      'Databases',
    ])
  })

  it('keeps a group with no skills as an empty list', async () => {
    await db.delete(skills).where(eq(skills.groupId, 'databases'))

    const groups = await getSkillGroups()

    expect(groups).toHaveLength(3)
    const databases = groups.find((g) => g.id === 'databases')
    expect(databases).toBeDefined()
    expect(databases?.skills).toEqual([])
    expect(groups.find((g) => g.id === 'languages')?.skills).toHaveLength(5)
    expect(groups.reduce((total, g) => total + g.skills.length, 0)).toBe(10)
  })
})

describe('site settings', () => {
  it('returns the single seeded row', async () => {
    const row = await getSiteSettings()

    expect(await db.$count(siteSettings)).toBe(1)
    expect(row.id).toBe('main')
    expect(row.heroName).toBe('YESHEY NGEDUP')
    expect(row.localTimeZone).toBe('Asia/Thimphu')
  })

  it('throws rather than inventing a default when the row is missing', async () => {
    await db.delete(siteSettings)

    await expect(getSiteSettings()).rejects.toThrow(/site_settings/)
  })
})

describe('cache directives', () => {
  /** Every exported reader, with the tag it is required to declare. */
  const readers: Array<{ name: string; call: () => Promise<unknown>; tag: string }> = [
    { name: 'getSiteSettings', call: () => getSiteSettings(), tag: 'settings' },
    { name: 'getVisibleServices', call: () => getVisibleServices(), tag: 'services' },
    { name: 'getPublishedProjects', call: () => getPublishedProjects(), tag: 'projects' },
    { name: 'getProjectBySlug', call: () => getProjectBySlug('rigpel'), tag: 'projects' },
    { name: 'getAllProjects', call: () => getAllProjects(), tag: 'projects' },
    { name: 'getSitemapProjects', call: () => getSitemapProjects(), tag: 'projects' },
    { name: 'getSkillGroups', call: () => getSkillGroups(), tag: 'skills' },
    { name: 'getVisibleSocialLinks', call: () => getVisibleSocialLinks(), tag: 'socials' },
  ]

  it.each(readers)('$name tags its cache $tag with an hours lifetime', async (reader) => {
    cacheDirectives.tags.length = 0
    cacheDirectives.lives.length = 0

    await reader.call()

    expect(cacheDirectives.tags).toEqual([reader.tag])
    expect(cacheDirectives.lives).toEqual(['hours'])
  })

  /**
   * The directive itself, read off the transpiled function.
   *
   * Vitest's transform keeps the string literal, so `'use cache'` really is the
   * first statement here — but it is still inert, because nothing compiles it
   * outside `next build`. Asserting it costs nothing and stops the directive
   * from being quietly dropped by a refactor that moves it below the first
   * `await`, which would silently turn every read into an uncached one.
   */
  const source = [
    getSiteSettings,
    getVisibleServices,
    getPublishedProjects,
    getProjectBySlug,
    getAllProjects,
    getSitemapProjects,
    getSkillGroups,
    getVisibleSocialLinks,
  ]

  it.each(source)('%s declares use cache as its first statement', (fn) => {
    expect(fn.toString()).toMatch(/^(async\s+)?function[^{]*\{\s*(['"])use cache\2\s*;/)
  })
})