import { asc } from 'drizzle-orm'
import { cacheLife, cacheTag } from 'next/cache'
import { db } from '../db/client'
import { skillGroups, skills } from '../db/schema'

export type Skill = typeof skills.$inferSelect

/** A group row plus its nested skills — the shape the Skills section renders. */
export type SkillGroup = typeof skillGroups.$inferSelect & { skills: Skill[] }

/**
 * Skill groups with their nested skills, in display order.
 *
 * Nested because both consumers need it: the design spec calls the section "3
 * groups ... with nested items" (`spec:40`, `spec:151`), and Task 15 has to
 * render a group that has no skills at all, which a bare `skill_groups` row
 * cannot express.
 *
 * Two ordered selects joined here rather than one relational query. Drizzle's
 * `db.query.skillGroups.findMany({ with: { skills: true } })` throws
 * `TypeError: Cannot read properties of undefined (reading 'referencedTable')`
 * on this schema — `drizzle-orm` 0.45.3's *inferred* relations path
 * (`schema.ts` declares no `relations()`), verified by probe. The same nested
 * query works against a schema that declares them explicitly, so this is the
 * inferred-relations gap, not the API. Sorting happens in SQL either way; only
 * the grouping is done here, and an empty group still yields `skills: []`
 * because the outer list is built from the groups, never from the skills.
 */
export async function getSkillGroups(): Promise<SkillGroup[]> {
  'use cache'
  cacheTag('skills')
  cacheLife('hours')

  const groups = await db.select().from(skillGroups).orderBy(asc(skillGroups.sortOrder))
  const allSkills = await db.select().from(skills).orderBy(asc(skills.groupId), asc(skills.sortOrder))

  // Local accumulator: each bucket appends in the order the query returned.
  const skillsByGroup = new Map<string, Skill[]>()
  for (const skill of allSkills) {
    const existing = skillsByGroup.get(skill.groupId)
    if (existing) {
      existing.push(skill)
    } else {
      skillsByGroup.set(skill.groupId, [skill])
    }
  }

  return groups.map((group) => ({ ...group, skills: skillsByGroup.get(group.id) ?? [] }))
}