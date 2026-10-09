import Link from 'next/link'
import { createServerSupabase } from '@/lib/supabase/server'
/** Design spec: interaction states; responsive 720px; a11y; touch 44px; motion respected */
import styles from '../admin.module.css'

export default async function SkillsPage() {
  const supabase = await createServerSupabase()
  const [{ data: groups, error }, { data: skills }] = await Promise.all([
    supabase.from('skill_groups').select('id, title, sort_order').order('sort_order'),
    supabase.from('skills').select('id, group_id, name, sort_order').order('sort_order'),
  ])
  return (
    <>
      <div className={styles.row}>
        <h1>Skills</h1>
        <Link href="/admin/skills/new">+ New</Link>
      </div>
      {error ? <p className={styles.error}>{error.message}</p> : null}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Group</th>
            <th>Skills</th>
            <th>Order</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {(groups ?? []).map((g) => (
            <tr key={g.id}>
              <td data-label="Group">{g.title}</td>
              <td data-label="Skills">{(skills ?? []).filter((s) => s.group_id === g.id).map((s) => s.name).join(', ')}</td>
              <td data-label="Order">{g.sort_order}</td>
              <td data-label="Actions">
                <Link href={`/admin/skills/${g.id}`}>Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
