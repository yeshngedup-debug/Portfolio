import { cacheLife, cacheTag } from 'next/cache'
import { createPublicClient } from '@/lib/supabase/public'
import { unwrap } from './query'
import { toService, type Service } from './types'

export type { Service }

/**
 * The service cards the public site renders, in card order.
 *
 * Filtered and sorted in the query, not in JS: a cached function must return
 * what the query returned. RLS enforces `visible` as well.
 */
export async function getVisibleServices(): Promise<Service[]> {
  'use cache'
  cacheTag('services')
  cacheLife('hours')

  const rows = unwrap(
    await createPublicClient()
      .from('services')
      .select('*')
      .eq('visible', true)
      .order('sort_order', { ascending: true }),
    'getVisibleServices',
  )
  return rows.map(toService)
}
