import { cacheLife, cacheTag } from 'next/cache'
import { createPublicClient } from '@/lib/supabase/public'
import { unwrap } from './query'
import { toSiteSettings, type SiteSettings } from './types'

export type { SiteSettings }

/**
 * The one settings row that holds every section's copy.
 *
 * Throws rather than returning a default: this row is the input to every
 * section's heading, so a fabricated fallback would render an empty site with
 * no signal that the content migration never ran.
 *
 * No `id` predicate — there is exactly one row by convention (`id = 'main'`),
 * and filtering on the literal would reject a rename. Ordered by `id` so the
 * choice stays deterministic if a second row ever exists.
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  'use cache'
  cacheTag('settings')
  cacheLife('hours')

  const row = unwrap(
    await createPublicClient()
      .from('site_settings')
      .select('*')
      .order('id', { ascending: true })
      .limit(1),
    'getSiteSettings',
  )[0]

  if (!row) {
    throw new Error(
      'site_settings is empty: the singleton settings row is missing. Run `npx supabase db push` to apply the content migration.',
    )
  }
  return toSiteSettings(row)
}
