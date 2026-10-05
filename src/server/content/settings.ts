import { asc } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '../db/client'
import { siteSettings } from '../db/schema'

export type SiteSettings = typeof siteSettings.$inferSelect

/**
 * The one settings row that holds every section's copy.
 *
 * Throws rather than returning a default: this row is seeded and is the input
 * to every section's heading, so a fabricated fallback would render an empty
 * site with no signal that the seed never ran. A build that reads it without
 * one should fail loudly instead.
 *
 * No `id` predicate — the schema has exactly one settings row by convention
 * (`id = 'main'`), and filtering on the literal would reject a rename. Ordered
 * by `id` anyway so the choice stays deterministic if a second row ever exists.
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  'use cache'
  cacheTag('settings')
  cacheLife('hours')

  const rows = await db.select().from(siteSettings).orderBy(asc(siteSettings.id)).limit(1)
  const row = rows[0]

  if (!row) {
    throw new Error(
      'site_settings is empty: the singleton settings row is missing. Run `npm run setup` (or `npm run db:seed`) before reading site content.',
    )
  }

  return row
}