import { asc, eq } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '../db/client'
import { services } from '../db/schema'

export type Service = typeof services.$inferSelect

/**
 * The service cards the public site renders, in card order.
 *
 * `visible` is filtered and `sortOrder` is sorted in SQL, not in JS: a cached
 * function must return what the query returned, and re-ordering or filtering
 * here would mean the cache tag was applied to a different set of rows than
 * the ones a revalidation invalidates.
 */
export async function getVisibleServices(): Promise<Service[]> {
  'use cache'
  cacheTag('services')
  cacheLife('hours')

  return db.select().from(services).where(eq(services.visible, true)).orderBy(asc(services.sortOrder))
}