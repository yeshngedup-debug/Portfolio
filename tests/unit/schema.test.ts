import { describe, expect, it } from 'vitest'
import { fail, ok, type ActionResult } from '../../src/lib/action-result'
import { createId } from '../../src/server/db/ids'
import * as schema from '../../src/server/db/schema'

/**
 * drizzle-orm 0.45 collects column-level `.references()` foreign keys
 * onto the table object under this symbol (see drizzle-orm/sqlite-core/table.js,
 * `rawTable[InlineForeignKeys].push(...)`).
 */
const InlineForeignKeys = Symbol.for('drizzle:SQLiteInlineForeignKeys')

interface InlineForeignKey {
  reference: () => {
    columns: unknown[]
    foreignTable: unknown
    foreignColumns: unknown[]
  }
  onDelete: string | undefined
}

const tableNames = [
  'users',
  'sessions',
  'siteSettings',
  'services',
  'projects',
  'skillGroups',
  'skills',
  'socialLinks',
  'media',
  'contactMessages',
  'rateLimits',
] as const

type TableName = (typeof tableNames)[number]

const expectedColumns: Record<TableName, string[]> = {
  users: ['id', 'email', 'passwordHash', 'role', 'createdAt', 'updatedAt'],
  sessions: [
    'id',
    'userId',
    'tokenHash',
    'expiresAt',
    'userAgent',
    'ip',
    'createdAt',
  ],
  // Provenance for every name below. Two sources, and it matters that both
  // were consulted — an earlier round deleted columns by grepping the plan
  // for identifiers, which cannot see prose like spec §4's "section
  // eyebrows/headings ... footer note", and wrongly removed 7 columns. A
  // later round then wrongly removed skillsHeading on the reasoning that a
  // missing `id` meant the copy was not section-level; the live <h2>Skills</h2>
  // is the page's only <h2>, while skill-group titles are <h3>.
  //
  //   plan:370  seed fields        plan:691  localTimeZone (footer clock)
  //   plan:726  hero fields        plan:901  aboutHeading + aboutBlocks
  //   plan:761  Section's `eyebrow?`/`intro?` props -> eyebrows + subheading
  //   spec §4    "section eyebrows/headings", contact copy, footer note
  //
  // The five eyebrow columns, `contactSubheading` and `footerNote` are
  // nullable because the live page has no eyebrow, subheading or copyright
  // markup at all — `plan:358` requires every seeded string to appear in
  // `public/index.html`, so `notNull()` would force invented copy.
  //
  // `closerHeading` was added in Task 4, not Task 2. "Let's Make It Happen"
  // is a real <h2> the plan gave no column to: it is not `contactHeading`,
  // which holds the h2#contact-heading that <section id="Contact"
  // aria-labelledby="contact-heading"> points at. Leaving real page copy
  // unstored is worse than one added column.
  siteSettings: [
    'id',
    'siteTitle',
    'seoDescription',
    'heroName',
    'heroRoleLines',
    'heroBio',
    'heroCtaLabel',
    'availabilityLabel',
    'availabilityHref',
    'servicesEyebrow',
    'servicesHeading',
    'worksEyebrow',
    'worksHeading',
    'skillsEyebrow',
    'skillsHeading',
    'aboutEyebrow',
    'aboutHeading',
    'aboutBlocks',
    'philosophyQuote',
    'contactEyebrow',
    'contactHeading',
    'contactSubheading',
    'closerHeading',
    'ogImageId',
    'localTimeZone',
    'footerNote',
    'createdAt',
    'updatedAt',
  ],
  services: [
    'id',
    'indexLabel',
    'title',
    'description',
    'tags',
    'imageId',
    'sortOrder',
    'visible',
    'createdAt',
    'updatedAt',
  ],
  // The brief pins this list exactly — no more, no fewer.
  projects: [
    'id',
    'slug',
    'title',
    'category',
    'year',
    'status',
    // Added in Task 4 for the "Development" pill every card renders in its
    // own slot. Kept per-project so the owner can vary it in the CMS.
    'tag',
    'summary',
    'body',
    'coverImageId',
    'galleryImageIds',
    'stack',
    'links',
    'featured',
    'sortOrder',
    'publishedAt',
    'seoTitle',
    'seoDescription',
    'ogImageId',
    'createdAt',
    'updatedAt',
  ],
  skillGroups: ['id', 'title', 'sortOrder', 'createdAt', 'updatedAt'],
  skills: ['id', 'groupId', 'name', 'sortOrder', 'createdAt', 'updatedAt'],
  socialLinks: [
    'id',
    'platform',
    'label',
    'url',
    'iconKey',
    'sortOrder',
    'visible',
    'createdAt',
    'updatedAt',
  ],
  media: [
    'id',
    'key',
    'url',
    'mime',
    'width',
    'height',
    'bytes',
    'alt',
    'blurDataUrl',
    'parentId',
    'uploadedBy',
    'createdAt',
    'updatedAt',
  ],
  contactMessages: [
    'id',
    'name',
    'email',
    'message',
    'status',
    'readAt',
    'createdAt',
    'updatedAt',
  ],
  rateLimits: ['id', 'key', 'count', 'windowStart'],
}

const timestampColumns: Record<TableName, string[]> = {
  users: ['createdAt', 'updatedAt'],
  sessions: ['expiresAt', 'createdAt'],
  siteSettings: ['createdAt', 'updatedAt'],
  services: ['createdAt', 'updatedAt'],
  projects: ['publishedAt', 'createdAt', 'updatedAt'],
  skillGroups: ['createdAt', 'updatedAt'],
  skills: ['createdAt', 'updatedAt'],
  socialLinks: ['createdAt', 'updatedAt'],
  media: ['createdAt', 'updatedAt'],
  contactMessages: ['readAt', 'createdAt', 'updatedAt'],
  rateLimits: ['windowStart'],
}

function columnsOf(tableName: TableName): Record<string, unknown> {
  return schema[tableName] as unknown as Record<string, unknown>
}

function foreignKeysOf(tableName: TableName): InlineForeignKey[] {
  const fks = (schema[tableName] as unknown as Record<symbol, InlineForeignKey[]>)[
    InlineForeignKeys
  ]
  return fks ?? []
}

function foreignKeyFor(tableName: TableName, columnName: string): InlineForeignKey {
  const column = columnsOf(tableName)[columnName]
  const fk = foreignKeysOf(tableName).find((candidate) =>
    candidate.reference().columns.includes(column),
  )
  if (!fk) {
    throw new Error(`${tableName}.${columnName} has no foreign key`)
  }
  return fk
}

describe('schema', () => {
  it('exports exactly the 11 specified tables', () => {
    // Set equality, not a length check on our own `as const` array — the
    // previous `toHaveLength(11)` could never fail.
    expect(Object.keys(schema).sort()).toEqual([...tableNames].sort())
  })

  it('every table carries exactly its expected columns', () => {
    // Exact set equality on all 11 tables, not `toHaveProperty`: presence
    // checks silently tolerate a column that should not be there, which is
    // how a typo'd `siteSettings` column would have shipped.
    for (const name of tableNames) {
      expect(Object.keys(columnsOf(name)).sort(), `${name} columns`).toEqual(
        [...expectedColumns[name]].sort(),
      )
    }
  })

  it('copy columns the live page does not contain are nullable', () => {
    // These 7 are spec §4 columns with zero live-page markup (`eyebrow`
    // occurs 0 times, no `subheading`, no copyright/`©`). `plan:358` requires
    // every seeded string to appear in `public/index.html`, so `notNull()`
    // would force the seed to invent copy and fail its own guard.
    const nullable: [TableName, string][] = [
      ['siteSettings', 'servicesEyebrow'],
      ['siteSettings', 'worksEyebrow'],
      ['siteSettings', 'skillsEyebrow'],
      ['siteSettings', 'aboutEyebrow'],
      ['siteSettings', 'contactEyebrow'],
      ['siteSettings', 'contactSubheading'],
      ['siteSettings', 'footerNote'],
      ['siteSettings', 'availabilityHref'],
      ['siteSettings', 'ogImageId'],
    ]
    for (const [name, column] of nullable) {
      const col = columnsOf(name)[column] as { notNull: boolean }
      expect(col.notNull, `${name}.${column} must be nullable`).toBe(false)
    }
    // Guard the other direction too: the copy the live page *does* contain
    // must stay required, or a seed could silently ship an empty section.
    for (const column of [
      'servicesHeading',
      'worksHeading',
      'skillsHeading',
      'aboutHeading',
      'contactHeading',
      'philosophyQuote',
    ] as const) {
      const col = columnsOf('siteSettings')[column] as { notNull: boolean }
      expect(col.notNull, `siteSettings.${column} must be notNull`).toBe(true)
    }
  })

  it('sessions.tokenHash is unique', () => {
    // `.unique()` on the builder writes `config.isUnique` (drizzle-orm
    // sqlite-core/columns/common.js), not a top-level `unique` flag.
    const column = columnsOf('sessions').tokenHash as unknown as {
      config: { isUnique?: boolean; notNull?: boolean }
      notNull: boolean
    }
    expect(column.notNull, 'sessions.tokenHash').toBe(true)
    expect(
      column.config?.isUnique,
      `sessions.tokenHash must be unique; config was ${JSON.stringify(column.config)}`,
    ).toBe(true)
  })

  it('every id column is a text primary key', () => {
    for (const name of tableNames) {
      const id = columnsOf(name).id as {
        primary: boolean
        notNull: boolean
        dataType: string
        columnType: string
      }
      expect(id.primary, `${name}.id`).toBe(true)
      expect(id.notNull, `${name}.id`).toBe(true)
      expect(id.dataType, `${name}.id`).toBe('string')
      expect(id.columnType, `${name}.id`).toBe('SQLiteText')
    }
  })

  it('every timestamp column uses timestamp_ms mode', () => {
    for (const [name, columns] of Object.entries(timestampColumns)) {
      const table = columnsOf(name as TableName)
      for (const column of columns) {
        const col = table[column] as {
          dataType: string
          mode?: string
          mapFromDriverValue: (value: unknown) => unknown
        }
        expect(col.dataType, `${name}.${column}`).toBe('date')
        expect(col.mode, `${name}.${column}`).toBe('timestamp_ms')
        expect(
          col.mapFromDriverValue(0),
          `${name}.${column} should map a driver integer to a Date`,
        ).toBeInstanceOf(Date)
      }
    }
  })

  it('projects.slug is unique', () => {
    expect(schema.projects.slug.isUnique).toBe(true)
  })

  it('skills.groupId references skillGroups.id and cascades on delete', () => {
    const fk = foreignKeyFor('skills', 'groupId')
    expect(fk.reference().foreignColumns[0]).toBe(schema.skillGroups.id)
    expect(fk.onDelete).toBe('cascade')
  })

  it('media.parentId self-references media.id and cascades to variants', () => {
    const fk = foreignKeyFor('media', 'parentId')
    expect(fk.reference().foreignColumns[0]).toBe(schema.media.id)
    // Spec §4: foreign keys cascade from media → media (variants).
    // The cascade deletes variants when their parent asset is
    // deleted; it can never cascade away the parent itself.
    expect(fk.onDelete).toBe('cascade')
  })

  it('JSON columns are json-mode text that parse driver strings', () => {
    const jsonColumns: [TableName, string][] = [
      ['siteSettings', 'aboutBlocks'],
      ['siteSettings', 'heroRoleLines'],
      ['services', 'tags'],
      ['projects', 'stack'],
      ['projects', 'links'],
      ['projects', 'galleryImageIds'],
    ]
    for (const [name, column] of jsonColumns) {
      const col = columnsOf(name)[column] as {
        dataType: string
        columnType: string
        mapFromDriverValue: (value: unknown) => unknown
      }
      expect(col.dataType, `${name}.${column}`).toBe('json')
      expect(col.columnType, `${name}.${column}`).toBe('SQLiteTextJson')
      expect(
        col.mapFromDriverValue('["a","b"]'),
        `${name}.${column} should parse its driver string`,
      ).toEqual(['a', 'b'])
    }
  })

  it('projects.publishedAt is nullable — the only visibility control', () => {
    const publishedAt = schema.projects.publishedAt as { notNull: boolean }
    expect(publishedAt.notNull).toBe(false)
    // status is a display badge on an already-published project,
    // deliberately independent of publishedAt.
    expect(schema.projects.status.enumValues).toEqual(['live', 'coming_soon'])
  })

  it('JSON payloads keep their precise TypeScript shape through $inferSelect', () => {
    type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y
      ? 1
      : 2
      ? true
      : false
    type Expect<T extends true> = T
    type ProjectRow = (typeof schema.projects)['$inferSelect']
    type SettingsRow = (typeof schema.siteSettings)['$inferSelect']
    const checks: [
      Expect<Equal<ProjectRow['stack'], string[]>>,
      Expect<Equal<ProjectRow['links'], schema.ProjectLink[]>>,
      Expect<Equal<ProjectRow['galleryImageIds'], string[]>>,
      Expect<Equal<SettingsRow['aboutBlocks'], schema.AboutBlock[]>>,
      Expect<Equal<ProjectRow['publishedAt'], Date | null>>,
    ] = [true, true, true, true, true]
    expect(checks).toEqual([true, true, true, true, true])
  })
})

describe('createId', () => {
  it('builds prefixed, dash-free uuid ids', () => {
    const id = createId('proj')
    expect(id).toMatch(/^proj_[0-9a-f]{32}$/)
    expect(createId('usr')).not.toBe(id)
    expect(createId('proj')).not.toBe(id)
  })
})

describe('action result', () => {
  it('ok wraps data', () => {
    const result: ActionResult<{ n: number }> = ok({ n: 1 })
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.data).toEqual({ n: 1 })
    }
  })

  it('fail wraps field errors and an optional form error', () => {
    const result = fail({ slug: ['required'] }, 'Could not save')
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.fieldErrors).toEqual({ slug: ['required'] })
      expect(result.formError).toBe('Could not save')
    }
  })
})
