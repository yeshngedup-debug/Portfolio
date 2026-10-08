import { notFound } from 'next/navigation'
import { createServerSupabase } from '@/lib/supabase/server'
import { deleteSkillGroup } from '../actions'
import SkillGroupForm from '../skill-group-form'
import styles from '../../admin.module.css'

export default async function EditSkillGroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createServerSupabase()
  const { data: group } = await supabase.from('skill_groups').select('*').eq('id', id).limit(1).maybeSingle()
  if (!group) notFound()
  const { data: skills } = await supabase.from('skills').select('name').eq('group_id', id).order('sort_order')
  return (
    <>
      <h1>Edit {group.title}</h1>
      <SkillGroupForm
        id={group.id}
        defaults={{
          title: group.title,
          sortOrder: group.sort_order,
          skills: (skills ?? []).map((s) => s.name),
        }}
      />
      <form action={deleteSkillGroup.bind(null, group.id)} style={{ marginTop: '1rem' }}>
        <button className={`${styles.button} ${styles.danger}`}>Delete</button>
      </form>
    </>
  )
}
