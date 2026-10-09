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
              <td data-label="Name">{m.name}</td>
              <td data-label="Email">{m.email}</td>
              <td data-label="Message">{typeof m.message === 'string' ? m.message.slice(0, 80) : ''}</td>
              <td data-label="Status">{m.status}</td>
              <td data-label="Created">{m.created_at ? new Date(m.created_at).toLocaleString() : ''}</td>
              <td data-label="Actions">
                <MessageActions id={m.id} status={m.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
