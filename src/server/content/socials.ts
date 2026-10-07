import { cacheLife, cacheTag } from 'next/cache'
import { createPublicClient } from '@/lib/supabase/public'
import { unwrap } from './query'
import { toSocialLink, type SocialLink } from './types'

export type { SocialLink }

/** The footer social links, in display order. Hidden links are filtered out (query + RLS). */
export async function getVisibleSocialLinks(): Promise<SocialLink[]> {
  'use cache'
  cacheTag('socials')
  cacheLife('hours')

  const rows = unwrap(
    await createPublicClient()
      .from('social_links')
      .select('*')
      .eq('visible', true)
      .order('sort_order', { ascending: true }),
    'getVisibleSocialLinks',
  )
  return rows.map(toSocialLink)
}
