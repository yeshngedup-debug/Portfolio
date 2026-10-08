'use server'

import { revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { createServerSupabase } from '@/lib/supabase/server'

const skillGroupSchema = z.object({
  title: z.string().trim().min(1, 'Title is required.'),
  sort_order: z.coerce.number().int(),
  skills: z.array(z.string()),
})

export type SkillGroupFormState = { error?: string }

function parseForm(formData: FormData) {
  const list = (v: FormDataEntryValue | null) =>
    String(v ?? '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
  return {
    title: formData.get('title'),
    sort_order: formData.get('sort_order') ?? 0,
    skills: list(formData.get('skills')),
  }
}

export async function createSkillGroup(_prev: SkillGroupFormState, formData: FormData): Promise<SkillGroupFormState> {
  const parsed = skillGroupSchema.safeParse(parseForm(formData))
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input.' }
  }
  const supabase = await createServerSupabase()
  const { data: group, error } = await supabase
    .from('skill_groups')
    .insert({ title: parsed.data.title, sort_order: parsed.data.sort_order })
    .select('id')
    .single()
  if (error) return { error: error.message }
  if (parsed.data.skills.length > 0) {
    const { error: skillsError } = await supabase
      .from('skills')
      .insert(parsed.data.skills.map((name, i) => ({ group_id: group.id, name, sort_order: i })))
    if (skillsError) return { error: skillsError.message }
  }
  revalidateTag('skills', 'max')
  redirect('/admin/skills')
}

export async function updateSkillGroup(id: string, _prev: SkillGroupFormState, formData: FormData): Promise<SkillGroupFormState> {
  const parsed = skillGroupSchema.safeParse(parseForm(formData))
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input.' }
  }
  const supabase = await createServerSupabase()
  const { error } = await supabase
    .from('skill_groups')
    .update({ title: parsed.data.title, sort_order: parsed.data.sort_order, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) return { error: error.message }
  const { error: deleteError } = await supabase.from('skills').delete().eq('group_id', id)
  if (deleteError) return { error: deleteError.message }
  if (parsed.data.skills.length > 0) {
    const { error: skillsError } = await supabase
      .from('skills')
      .insert(parsed.data.skills.map((name, i) => ({ group_id: id, name, sort_order: i })))
    if (skillsError) return { error: skillsError.message }
  }
  revalidateTag('skills', 'max')
  redirect('/admin/skills')
}

export async function deleteSkillGroup(id: string): Promise<void> {
  const supabase = await createServerSupabase()
  await supabase.from('skills').delete().eq('group_id', id)
  await supabase.from('skill_groups').delete().eq('id', id)
  revalidateTag('skills', 'max')
  redirect('/admin/skills')
}
