import { and, asc, eq, isNotNull } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '../db/client'
import { projects } from '../db/schema'

export type Project = typeof projects.$inferSelect

/**
 * The work grid the public site renders, in card order.
 *
 * `publishedAt` is the only visibility control in this schema (`schema.ts` says
 * so on the column, and `status` is editorial state only), so `is not null` is
 * the whole predicate. Filtered in SQL rather than JS for the same reason as
 * the services read: what gets cached must be what the query returned.
 */
export async function getPublishedProjects(): Promise<Project[]> {
  'use cache'
  cacheTag('projects')
  cacheLife('hours')

  return db
    .select()
    .from(projects)
    .where(isNotNull(projects.publishedAt))
    .orderBy(asc(projects.sortOrder))
}

/**
 * One published project, by slug, for the detail route.
 *
 * Returns `null` rather than throwing: an unknown slug and an unpublished slug
 * are both a 404 to the visitor, and letting the route decide keeps drafts from
 * being distinguishable from missing rows.
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  'use cache'
  cacheTag('projects')
  cacheLife('hours')

  const rows = await db
    .select()
    .from(projects)
    .where(and(eq(projects.slug, slug), isNotNull(projects.publishedAt)))
    .limit(1)

  return rows[0] ?? null
}

/**
 * Every project including drafts, for the admin list.
 *
 * Deliberately unfiltered — the CMS has to show the owner their drafts. The
 * `projects` cache tag is shared with the public reads on purpose: one tag
 * invalidates all four reads, so publishing a draft can never leave a stale
 * public list behind.
 */
export async function getAllProjects(): Promise<Project[]> {
  'use cache'
  cacheTag('projects')
  cacheLife('hours')

  return db.select().from(projects).orderBy(asc(projects.sortOrder))
}

/**
 * The rows `app/sitemap.ts` enumerates.
 *
 * Currently the same predicate and projection as `getPublishedProjects` — it
 * selects every column rather than the handful a sitemap needs, so that is the
 * seam to narrow once the route exists. It is kept as its own named function
 * because the sitemap and the work grid are allowed to diverge: the sitemap
 * must keep listing a project that is later hidden from the grid, and that
 * divergence is only visible if the two reads are separate.
 */
export async function getSitemapProjects(): Promise<Project[]> {
  'use cache'
  cacheTag('projects')
  cacheLife('hours')

  return db
    .select()
    .from(projects)
    .where(isNotNull(projects.publishedAt))
    .orderBy(asc(projects.sortOrder))
}