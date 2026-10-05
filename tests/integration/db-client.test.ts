import { join } from 'node:path'
import { eq } from 'drizzle-orm'
import { migrate } from 'drizzle-orm/libsql/migrator'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createTempDbUrl } from '../helpers/temp-db'
import { createDb } from '../../src/server/db/client'
import {
  media,
  services,
  sessions,
  siteSettings,
  skillGroups,
  skills,
  users,
} from '../../src/server/db/schema'

/**
 * Exercises the FK actions the schema declares, which are inert unless the
 * client turns foreign-key enforcement on.
 *
 * SQLite defaults `foreign_keys` to OFF and libSQL inherits that default
 * (Turso documents the same for remote databases), so without an explicit
 * pragma every `cascade` and `restrict` below is only a declaration. Each
 * test therefore asserts real behaviour — rows actually cascade, and deletes
 * actually fail — rather than reading `PRAGMA foreign_keys` back, which would
 * only describe whichever pooled connection served the query.
 */
const MIGRATIONS_FOLDER = join(process.cwd(), 'src/server/db/migrations')

let url: string
let db: ReturnType<typeof createDb>

/** `users` requires id, email and passwordHash; role and timestamps default. */
const newUser = (id: string) => ({
  id,
  email: `${id}@example.com`,
  passwordHash: `argon2id$${id}`,
})

/** `media` requires everything except `parentId`. */
const newMedia = (id: string, uploadedBy: string, parentId: string | null = null) => ({
  id,
  key: `${id}.webp`,
  url: `https://cdn.example.com/${id}.webp`,
  mime: 'image/webp',
  width: 800,
  height: 600,
  bytes: 1234,
  alt: `alt for ${id}`,
  blurDataUrl: 'data:image/webp;base64,AA',
  uploadedBy,
  parentId,
})

/** Every `siteSettings` NOT NULL column, so the FK to `media` is the only variable. */
const newSettings = (id: string, ogImageId: string | null = null) => ({
  id,
  siteTitle: 'Yeshey Ngedup',
  seoDescription: 'Portfolio',
  heroName: 'Yeshey',
  heroRoleLines: ['Full Stack Developer'],
  heroBio: 'Bio',
  heroCtaLabel: 'Contact',
  availabilityLabel: 'Available',
  servicesHeading: 'Services',
  worksHeading: 'Works',
  skillsHeading: 'Skills',
  aboutHeading: 'About',
  aboutBlocks: [],
  philosophyQuote: 'Quote',
  contactHeading: 'Have a project in mind?',
  closerHeading: "Let's Make It Happen",
  localTimeZone: 'Africa/Addis_Ababa',
  ogImageId,
})

beforeAll(async () => {
  url = createTempDbUrl().url
  db = createDb(url)
  await migrate(db, { migrationsFolder: MIGRATIONS_FOLDER })
})

afterAll(() => {
  db.$client.close()
})

describe('createDb', () => {
  it('round-trips a row through the schema', async () => {
    await db.insert(users).values(newUser('user-roundtrip'))

    const found = await db.query.users.findFirst({
      where: (u, { eq }) => eq(u.id, 'user-roundtrip'),
    })

    expect(found?.email).toBe('user-roundtrip@example.com')
  })
})

describe('foreign key enforcement', () => {
  it('rejects an insert that violates a foreign key', async () => {
    // `skills.groupId` is NOT NULL and references `skillGroups.id`. This can
    // only fail if enforcement is actually on.
    await expect(
      db.insert(skills).values({ id: 'skill-orphan', groupId: 'no-such-group', name: 'Orphan', sortOrder: 0 }),
    ).rejects.toThrow()
  })

  it('rejects a delete of a parent row that is still referenced with no action', async () => {
    await db.insert(users).values(newUser('user-no-action'))
    await db.insert(media).values(newMedia('media-no-action', 'user-no-action'))
    // A cascade FK to the same parent, so this row must not rescue the delete.
    await db.insert(sessions).values({
      id: 'session-no-action',
      userId: 'user-no-action',
      tokenHash: 'hash-no-action',
      expiresAt: new Date(Date.now() + 60_000),
    })

    await expect(db.delete(users).where(eq(users.id, 'user-no-action'))).rejects.toThrow()

    const survivor = await db.query.media.findMany()
    expect(survivor.map((m) => m.id)).toContain('media-no-action')
  })
})

describe('cascade actions', () => {
  it('deletes a group’s skills when the group is deleted', async () => {
    await db.insert(skillGroups).values({ id: 'group-1', title: 'Languages', sortOrder: 0 })
    await db.insert(skills).values([
      { id: 'skill-ts', groupId: 'group-1', name: 'TypeScript', sortOrder: 0 },
      { id: 'skill-rust', groupId: 'group-1', name: 'Rust', sortOrder: 1 },
    ])

    await db.delete(skillGroups).where(eq(skillGroups.id, 'group-1'))

    const remaining = await db.query.skills.findMany()
    expect(remaining.map((s) => s.id)).not.toContain('skill-ts')
    expect(remaining.map((s) => s.id)).not.toContain('skill-rust')
  })

  it('deletes a media parent’s variants when the parent is deleted', async () => {
    await db.insert(users).values(newUser('user-media'))
    await db.insert(media).values([
      newMedia('media-parent', 'user-media'),
      newMedia('media-variant-sm', 'user-media', 'media-parent'),
      newMedia('media-variant-lg', 'user-media', 'media-parent'),
    ])

    await db.delete(media).where(eq(media.id, 'media-parent'))

    const remaining = await db.query.media.findMany()
    expect(remaining.map((m) => m.id)).not.toContain('media-parent')
    expect(remaining.map((m) => m.id)).not.toContain('media-variant-sm')
    expect(remaining.map((m) => m.id)).not.toContain('media-variant-lg')
  })

  it('deletes a user’s sessions when the user is deleted', async () => {
    await db.insert(users).values(newUser('user-sessions'))
    await db.insert(sessions).values({
      id: 'session-cascade',
      userId: 'user-sessions',
      tokenHash: 'hash-cascade',
      expiresAt: new Date(Date.now() + 60_000),
    })

    await db.delete(users).where(eq(users.id, 'user-sessions'))

    const remaining = await db.query.sessions.findMany()
    expect(remaining.map((s) => s.id)).not.toContain('session-cascade')
  })
})

describe('restrict actions', () => {
  it('blocks deleting an asset a service still points at', async () => {
    await db.insert(users).values(newUser('user-restrict'))
    await db.insert(media).values(newMedia('media-in-use', 'user-restrict'))
    await db.insert(services).values({
      id: 'service-1',
      indexLabel: '01',
      title: 'Service',
      description: 'Description',
      tags: [],
      imageId: 'media-in-use',
      sortOrder: 0,
    })

    await expect(db.delete(media).where(eq(media.id, 'media-in-use'))).rejects.toThrow()

    const survivor = await db.query.media.findMany()
    expect(survivor.map((m) => m.id)).toContain('media-in-use')
  })

  it('deletes an asset nothing points at', async () => {
    await db.insert(users).values(newUser('user-unused'))
    await db.insert(media).values(newMedia('media-unused', 'user-unused'))

    await db.delete(media).where(eq(media.id, 'media-unused'))

    const survivor = await db.query.media.findMany()
    expect(survivor.map((m) => m.id)).not.toContain('media-unused')
  })

  it('deletes the asset once the referencing row is gone', async () => {
    // Proves the previous block was `restrict` doing its job and not the
    // asset simply being undeletable.
    await db.insert(media).values(newMedia('media-og', 'user-unused'))
    await db.insert(siteSettings).values(newSettings('settings-1', 'media-og'))
    await expect(db.delete(media).where(eq(media.id, 'media-og'))).rejects.toThrow()

    await db.delete(siteSettings).where(eq(siteSettings.id, 'settings-1'))
    await db.delete(media).where(eq(media.id, 'media-og'))

    const survivor = await db.query.media.findMany()
    expect(survivor.map((m) => m.id)).not.toContain('media-og')
  })
})