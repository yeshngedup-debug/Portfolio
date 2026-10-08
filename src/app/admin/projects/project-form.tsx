'use client'

import { useActionState } from 'react'
import styles from '../admin.module.css'
import { createProject, updateProject, type ProjectFormState } from './actions'

const initial: ProjectFormState = {}

type Defaults = {
  slug?: string
  title?: string
  category?: string
  year?: number
  tag?: string
  status?: string
  summary?: string
  body?: string
  stack?: string[]
  links?: Array<{ label: string; url: string }>
  featured?: boolean
  sortOrder?: number
  published?: boolean
  seoTitle?: string | null
  seoDescription?: string | null
}

export default function ProjectForm({ id, defaults }: { id?: string; defaults?: Defaults }) {
  const action = id ? updateProject.bind(null, id) : createProject
  const [state, formAction, pending] = useActionState(action, initial)
  return (
    <form action={formAction} className={styles.form}>
      {state.error ? <p className={styles.error}>{state.error}</p> : null}
      <Field label="Title">
        <input className={styles.input} name="title" defaultValue={defaults?.title} required />
      </Field>
      <Field label="Slug">
        <input className={styles.input} name="slug" defaultValue={defaults?.slug} required />
      </Field>
      <div className={styles.row}>
        <Field label="Category">
          <input className={styles.input} name="category" defaultValue={defaults?.category ?? 'Web Platform'} />
        </Field>
        <Field label="Year">
          <input className={styles.input} name="year" type="number" defaultValue={defaults?.year ?? new Date().getFullYear()} />
        </Field>
        <Field label="Tag">
          <input className={styles.input} name="tag" defaultValue={defaults?.tag ?? 'Development'} />
        </Field>
      </div>
      <Field label="Status">
        <select className={styles.select} name="status" defaultValue={defaults?.status ?? 'live'}>
          <option value="live">live</option>
          <option value="coming_soon">coming_soon</option>
        </select>
      </Field>
      <Field label="Summary">
        <textarea className={styles.textarea} name="summary" rows={2} defaultValue={defaults?.summary} />
      </Field>
      <Field label="Body (markdown)">
        <textarea className={styles.textarea} name="body" rows={8} defaultValue={defaults?.body} />
      </Field>
      <Field label="Stack (one per line)">
        <textarea className={styles.textarea} name="stack" rows={4} defaultValue={defaults?.stack?.join('\n')} />
      </Field>
      <Field label="Links (label | url, one per line)">
        <textarea
          className={styles.textarea}
          name="links"
          rows={3}
          defaultValue={defaults?.links?.map((l) => `${l.label} | ${l.url}`).join('\n')}
        />
      </Field>
      <Field label="Sort order">
        <input className={styles.input} name="sort_order" type="number" defaultValue={defaults?.sortOrder ?? 0} />
      </Field>
      <Field label="SEO title">
        <input className={styles.input} name="seo_title" defaultValue={defaults?.seoTitle ?? ''} />
      </Field>
      <Field label="SEO description">
        <input className={styles.input} name="seo_description" defaultValue={defaults?.seoDescription ?? ''} />
      </Field>
      <label className={styles.check}>
        <input type="checkbox" name="featured" defaultChecked={defaults?.featured} /> Featured
      </label>
      <label className={styles.check}>
        <input type="checkbox" name="published" defaultChecked={defaults?.published} /> Published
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
