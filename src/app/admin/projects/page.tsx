import Link from 'next/link'
import { createServerSupabase } from '@/lib/supabase/server'
import styles from '../admin.module.css'

/** Design spec: interaction states; responsive 720px; a11y; touch 44px; motion respected */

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
              <td data-label="Title">{p.title}</td>
              <td data-label="Status">{p.status}</td>
              <td data-label="Published">{p.published_at ? 'yes' : 'draft'}</td>
              <td data-label="Order">{p.sort_order}</td>
              <td data-label="Actions">
                <Link href={`/admin/projects/${p.id}`}>Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
