import Link from 'next/link'
import { createServerSupabase } from '@/lib/supabase/server'
/** Design spec: interaction states; responsive 720px; a11y; touch 44px; motion respected */
import styles from '../admin.module.css'

export default async function ProjectsPage() {
  const supabase = await createServerSupabase()
  const { data: projects, error } = await supabase
    .from('projects')
    .select('id, title, slug, status, sort_order, published_at')
    .order('sort_order')
  return (
    <>
      <div className={styles.row}>
        <h1>Projects</h1>
        <Link href="/admin/projects/new">+ New</Link>
      </div>
      {error ? <p className={styles.error}>{error.message}</p> : null}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Published</th>
            <th>Order</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {(projects ?? []).map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.status}</td>
              <td>{p.published_at ? 'yes' : 'draft'}</td>
              <td>{p.sort_order}</td>
              <td>
                <Link href={`/admin/projects/${p.id}`}>Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
