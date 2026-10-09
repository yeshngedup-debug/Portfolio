import { createServerSupabase } from '@/lib/supabase/server'
import styles from '../admin.module.css'
import Image from 'next/image'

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
                No media uploaded yet. Drag an image or use the add-action in the toolbar above to get started.
              </td>
            </tr>
          ) : (
            (media ?? []).map((m) => (
              <tr key={m.id}>
                <td data-label="Preview">
                  <Image src={m.url} alt={m.alt ?? ''} width={96} height={96} style={{ objectFit: 'contain' }} />
                </td>
                <td data-label="Alt">{m.alt}</td>
                <td data-label="MIME">{m.mime}</td>
                <td data-label="Bytes">{m.bytes}</td>
                <td data-label="ID">{m.id}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  )
}
