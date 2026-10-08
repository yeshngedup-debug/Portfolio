'use client'

import { useActionState } from 'react'
import styles from '../admin.module.css'
import { createService, updateService, type ServiceFormState } from './actions'

const initial: ServiceFormState = {}

type Defaults = {
  indexLabel?: string
  title?: string
  description?: string
  tags?: string[]
  imageId?: string | null
  sortOrder?: number
  visible?: boolean
}

export default function ServiceForm({ id, defaults }: { id?: string; defaults?: Defaults }) {
  const action = id ? updateService.bind(null, id) : createService
  const [state, formAction, pending] = useActionState(action, initial)
  return (
    <form action={formAction} className={styles.form}>
      {state.error ? <p className={styles.error}>{state.error}</p> : null}
      <Field label="Index label">
        <input className={styles.input} name="index_label" defaultValue={defaults?.indexLabel} required />
      </Field>
      <Field label="Title">
        <input className={styles.input} name="title" defaultValue={defaults?.title} required />
      </Field>
      <Field label="Description">
        <textarea className={styles.textarea} name="description" rows={4} defaultValue={defaults?.description} />
      </Field>
      <Field label="Tags (one per line)">
        <textarea className={styles.textarea} name="tags" rows={4} defaultValue={defaults?.tags?.join('\n')} />
      </Field>
      <Field label="Image ID">
        <input className={styles.input} name="image_id" defaultValue={defaults?.imageId ?? ''} />
      </Field>
      <Field label="Sort order">
        <input className={styles.input} name="sort_order" type="number" defaultValue={defaults?.sortOrder ?? 0} />
      </Field>
      <label className={styles.check}>
        <input type="checkbox" name="visible" defaultChecked={defaults?.visible} /> Visible
      </label>
      <button className={styles.button} disabled={pending}>
        {pending ? 'Saving…' : 'Save'}
      </button>
    </form>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      {children}
    </label>
  )
}
