import Link from 'next/link'
import { createServerSupabase } from '@/lib/supabase/server'
/** Design spec: interaction states; responsive 720px; a11y; touch 44px; motion respected */
import styles from '../admin.module.css'

export default async function ServicesPage() {
  const supabase = await createServerSupabase()
  const { data: services, error } = await supabase
    .from('services')
    .select('id, index_label, title, sort_order, visible')
    .order('sort_order')
  return (
    <>
      <div className={styles.row}>
        <h1>Services</h1>
        <Link href="/admin/services/new">+ New</Link>
      </div>
      {error ? <p className={styles.error}>{error.message}</p> : null}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Index</th>
            <th>Title</th>
            <th>Visible</th>
            <th>Order</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {(services ?? []).map((s) => (
            <tr key={s.id}>
              <td data-label="Index">{s.index_label}</td>
              <td data-label="Title">{s.title}</td>
              <td data-label="Visible">{s.visible ? 'yes' : 'no'}</td>
              <td data-label="Order">{s.sort_order}</td>
              <td data-label="Actions">
                <Link href={`/admin/services/${s.id}`}>Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
