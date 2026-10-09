import Link from 'next/link'
import { createServerSupabase } from '@/lib/supabase/server'
/** Design spec: interaction states; responsive 720px; a11y; touch 44px; motion respected */
import styles from '../admin.module.css'

export default async function SocialsPage() {
  const supabase = await createServerSupabase()
  const { data: socials, error } = await supabase
    .from('social_links')
    .select('id, platform, label, url, sort_order, visible')
    .order('sort_order')
  return (
    <>
      <div className={styles.row}>
        <h1>Socials</h1>
        <Link href="/admin/socials/new">+ New</Link>
      </div>
      {error ? <p className={styles.error}>{error.message}</p> : null}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Platform</th>
            <th>Label</th>
            <th>URL</th>
            <th>Visible</th>
            <th>Order</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {(socials ?? []).map((s) => (
            <tr key={s.id}>
              <td>{s.platform}</td>
              <td>{s.label}</td>
              <td>{s.url}</td>
              <td>{s.visible ? 'yes' : 'no'}</td>
              <td>{s.sort_order}</td>
              <td>
                <Link href={`/admin/socials/${s.id}`}>Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
