'use client'

import { useActionState } from 'react'
import styles from '../admin.module.css'
import { createSocial, updateSocial, type SocialFormState } from './actions'

const initial: SocialFormState = {}

type Defaults = {
  platform?: string
  label?: string
  url?: string
  iconKey?: string
  sortOrder?: number
  visible?: boolean
}

export default function SocialForm({ id, defaults }: { id?: string; defaults?: Defaults }) {
  const action = id ? updateSocial.bind(null, id) : createSocial
  const [state, formAction, pending] = useActionState(action, initial)
  return (
    <form action={formAction} className={styles.form}>
      {state.error ? <p className={styles.error}>{state.error}</p> : null}
      <Field label="Platform">
        <input className={styles.input} name="platform" defaultValue={defaults?.platform} required />
      </Field>
      <Field label="Label">
        <input className={styles.input} name="label" defaultValue={defaults?.label} required />
      </Field>
      <Field label="URL">
        <input className={styles.input} name="url" defaultValue={defaults?.url} required />
      </Field>
      <Field label="Icon key">
        <input className={styles.input} name="icon_key" defaultValue={defaults?.iconKey} required />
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
