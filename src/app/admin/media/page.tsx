import { createServerSupabase } from '@/lib/supabase/server'
import styles from '../admin.module.css'

export default async function MediaPage() {
  const supabase = await createServerSupabase()
  const { data: media, error } = await supabase.from('media').select('id, url, alt, mime, bytes')
  return (
    <>
      <div className={styles.row}>
        <h1>Media</h1>
      </div>
      {error ? <p className={styles.error}>{error.message}</p> : null}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Preview</th>
            <th>Alt</th>
            <th>MIME</th>
            <th>Bytes</th>
            <th>ID</th>
          </tr>
        </thead>
        <tbody>
          {(media ?? []).length === 0 ? (
            <tr>
              <td colSpan={5} className={styles.muted}>
                No media yet
              </td>
            </tr>
          ) : (
            (media ?? []).map((m) => (
              <tr key={m.id}>
                <td>
                  <img src={m.url} alt={m.alt ?? ''} style={{ maxWidth: '96px', maxHeight: '96px' }} />
                </td>
                <td>{m.alt}</td>
                <td>{m.mime}</td>
                <td>{m.bytes}</td>
                <td>{m.id}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  )
}
