import { cacheLife, cacheTag } from 'next/cache'
import { createPublicClient } from '@/lib/supabase/public'
import { createServerSupabase } from '@/lib/supabase/server'
import { unwrap } from './query'
import { toProject, type Project } from './types'

export type { Project }

/**
 * The work grid the public site renders, in card order.
 *
 * `published_at` is the only visibility control (`status` is editorial state
 * only). Filtered in the query *and* by RLS: the explicit filter states the
 * rule here, and RLS guarantees it even if this line is ever dropped.
 */
export async function getPublishedProjects(): Promise<Project[]> {
  'use cache'
  cacheTag('projects')
  cacheLife('hours')

  const rows = unwrap(
    await createPublicClient()
      .from('projects')
      .select('*')
      .not('published_at', 'is', null)
      .order('sort_order', { ascending: true }),
    'getPublishedProjects',
  )
  return rows.map(toProject)
}

/**
 * One published project, by slug, for the detail route.
 *
 * Returns `null` rather than throwing: an unknown slug and an unpublished slug
 * are both a 404 to the visitor, and keeping them identical keeps drafts from
 * being distinguishable from missing rows.
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  'use cache'
  cacheTag('projects')
  cacheLife('hours')

  const row = unwrap(
    await createPublicClient()
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .not('published_at', 'is', null)
      .limit(1),
    'getProjectBySlug',
  )[0]
  return row ? toProject(row) : null
}

/**
 * Every project includes drafts; cached readers only expose published rows.
 *
 * **Not cached, and not the public client.** Drafts are only visible to an
 * admin's session (RLS), and a cached function cannot read the session's
 * cookies. A non-admin caller simply gets the published rows.
 */
export async function getAllProjects(): Promise<Project[]> {
  const supabase = await createServerSupabase()
  const rows = unwrap(
    await supabase.from('projects').select('*').order('sort_order', { ascending: true }),
    'getAllProjects',
  )
  return rows.map(toProject)
}

/**
 * The rows `app/sitemap.ts` enumerates.
 *
 * Currently the same query as `getPublishedProjects`, kept separate because
 * the sitemap and the work grid are allowed to diverge (the sitemap must keep
 * listing a project later hidden from the grid).
 */
export async function getSitemapProjects(): Promise<Project[]> {
  'use cache'
  cacheTag('projects')
  cacheLife('hours')

  const rows = unwrap(
    await createPublicClient()
      .from('projects')
      .select('*')
      .not('published_at', 'is', null)
      .order('sort_order', { ascending: true }),
    'getSitemapProjects',
  )
  return rows.map(toProject)
}
