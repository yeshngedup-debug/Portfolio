import { asc, eq, isNotNull } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '../db/client'
import { socialLinks } from '../db/schema'

export type SocialLink = typeof socialLinks.$inferSelect

/** The footer social links, in display order. Invisible links are dropped in SQL. */
export async function getVisibleSocialLinks(): Promise<SocialLink[]> {
  'use cache'
  cacheTag('socials')
  cacheLife('hours')

  return db
    .select()
    .from(socialLinks)
    .where(eq(socialLinks.visible, true))
    .orderBy(asc(socialLinks.sortOrder))
}