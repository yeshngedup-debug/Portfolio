'use client'

import { useActionState } from 'react'
import styles from '../admin.module.css'
import { createSkillGroup, updateSkillGroup, type SkillGroupFormState } from './actions'

const initial: SkillGroupFormState = {}

type Defaults = {
  title?: string
  sortOrder?: number
  skills?: string[]
}

export default function SkillGroupForm({ id, defaults }: { id?: string; defaults?: Defaults }) {
  const action = id ? updateSkillGroup.bind(null, id) : createSkillGroup
  const [state, formAction, pending] = useActionState(action, initial)
  return (
    <form action={formAction} className={styles.form}>
      {state.error ? <p className={styles.error}>{state.error}</p> : null}
      <Field label="Title">
        <input className={styles.input} name="title" defaultValue={defaults?.title} required />
      </Field>
      <Field label="Sort order">
        <input className={styles.input} name="sort_order" type="number" defaultValue={defaults?.sortOrder ?? 0} />
      </Field>
      <Field label="Skills (one per line)">
        <textarea className={styles.textarea} name="skills" rows={6} defaultValue={defaults?.skills?.join('\n')} />
      </Field>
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
