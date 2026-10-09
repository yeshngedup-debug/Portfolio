import { createServerSupabase } from '@/lib/supabase/server'
import styles from '../admin.module.css'
/** Design spec: interaction states; responsive 720px; a11y; touch 44px; motion respected */
import MessageActions from './message-actions'

export default async function MessagesPage() {
  const supabase = await createServerSupabase()
  const { data: messages, error } = await supabase
    .from('contact_messages')
    .select('id, name, email, message, status, created_at')
    .order('created_at', { ascending: false })
  return (
    <>
      <h1>Messages</h1>
      {error ? <p className={styles.error}>{error.message}</p> : null}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Status</th>
            <th>Created</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {(messages ?? []).map((m) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.email}</td>
              <td>{typeof m.message === 'string' ? m.message.slice(0, 80) : ''}</td>
              <td>{m.status}</td>
              <td>{m.created_at ? new Date(m.created_at).toLocaleString() : ''}</td>
              <td>
                <MessageActions id={m.id} status={m.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
