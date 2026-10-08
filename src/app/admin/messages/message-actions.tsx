'use client'

import styles from '../admin.module.css'
import { deleteMessage, updateMessageStatus } from './actions'

export default function MessageActions({ id, status }: { id: string; status: string }) {
  return (
    <div className={styles.row}>
      <form action={updateMessageStatus.bind(null, id)}>
        <input type="hidden" name="id" value={id} />
        <select className={styles.select} name="status" defaultValue={status}>
          <option value="new">new</option>
          <option value="read">read</option>
          <option value="archived">archived</option>
        </select>
        <button className={styles.button}>Save</button>
      </form>
      <form action={deleteMessage.bind(null, id)}>
        <input type="hidden" name="id" value={id} />
        <button className={`${styles.button} ${styles.danger}`}>Delete</button>
      </form>
    </div>
  )
}
