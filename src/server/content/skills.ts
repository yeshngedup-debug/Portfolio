import { cacheLife, cacheTag } from 'next/cache'
import { createPublicClient } from '@/lib/supabase/public'
import { unwrap } from './query'
import { toSkill, toSkillGroup, type Skill, type SkillGroup } from './types'

export type { Skill, SkillGroup }

/**
 * Skill groups with their nested skills, in display order.
 *
 * Two ordered queries grouped here, so a group with no skills still yields
 * `skills: []` — the outer list is built from the groups, never the skills.
 */
export async function getSkillGroups(): Promise<SkillGroup[]> {
  'use cache'
  cacheTag('skills')
  cacheLife('hours')

  const supabase = createPublicClient()
  const [groupsResult, skillsResult] = await Promise.all([
    supabase.from('skill_groups').select('*').order('sort_order', { ascending: true }),
    supabase
      .from('skills')
      .select('*')
      .order('group_id', { ascending: true })
      .order('sort_order', { ascending: true }),
  ])
  const groups = unwrap(groupsResult, 'getSkillGroups (groups)')
  const allSkills = unwrap(skillsResult, 'getSkillGroups (skills)').map(toSkill)

  const skillsByGroup = new Map<string, Skill[]>()
  for (const skill of allSkills) {
    skillsByGroup.set(skill.groupId, [...(skillsByGroup.get(skill.groupId) ?? []), skill])
  }

  return groups.map((group) => toSkillGroup(group, skillsByGroup.get(group.id) ?? []))
}
