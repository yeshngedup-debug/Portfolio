'use client'

import { useActionState } from 'react'
import styles from '../admin.module.css'
import { updateSettings, type SettingsFormState } from './actions'

const initial: SettingsFormState = {}

type Defaults = Record<string, unknown>

export default function SettingsForm({ defaults }: { defaults: Defaults }) {
  const [state, formAction, pending] = useActionState(
    async (_prev: SettingsFormState, formData: FormData) => updateSettings(formData),
    initial,
  )
  const str = (key: string) => {
    const v = defaults?.[key]
    return typeof v === 'string' ? v : ''
  }
  const roleLines = Array.isArray(defaults?.hero_role_lines)
    ? (defaults.hero_role_lines as string[]).join('\n')
    : ''
  return (
    <form action={formAction} className={styles.form}>
      {state.error ? <p className={styles.error}>{state.error}</p> : null}
      <Field label="Site title">
        <input className={styles.input} name="site_title" defaultValue={str('site_title')} />
      </Field>
      <Field label="SEO description">
        <textarea className={styles.textarea} name="seo_description" rows={3} defaultValue={str('seo_description')} />
      </Field>
      <Field label="Hero name">
        <input className={styles.input} name="hero_name" defaultValue={str('hero_name')} />
      </Field>
      <Field label="Hero role lines (one per line)">
        <textarea className={styles.textarea} name="hero_role_lines" rows={3} defaultValue={roleLines} />
      </Field>
      <Field label="Hero bio">
        <textarea className={styles.textarea} name="hero_bio" rows={4} defaultValue={str('hero_bio')} />
      </Field>
      <Field label="Hero CTA label">
        <input className={styles.input} name="hero_cta_label" defaultValue={str('hero_cta_label')} />
      </Field>
      <Field label="Availability label">
        <input className={styles.input} name="availability_label" defaultValue={str('availability_label')} />
      </Field>
      <Field label="Availability href">
        <input className={styles.input} name="availability_href" defaultValue={str('availability_href')} />
      </Field>
      <Field label="Services eyebrow">
        <input className={styles.input} name="services_eyebrow" defaultValue={str('services_eyebrow')} />
      </Field>
      <Field label="Services heading">
        <input className={styles.input} name="services_heading" defaultValue={str('services_heading')} />
      </Field>
      <Field label="Works eyebrow">
        <input className={styles.input} name="works_eyebrow" defaultValue={str('works_eyebrow')} />
      </Field>
      <Field label="Works heading">
        <input className={styles.input} name="works_heading" defaultValue={str('works_heading')} />
      </Field>
      <Field label="Skills eyebrow">
        <input className={styles.input} name="skills_eyebrow" defaultValue={str('skills_eyebrow')} />
      </Field>
      <Field label="Skills heading">
        <input className={styles.input} name="skills_heading" defaultValue={str('skills_heading')} />
      </Field>
      <Field label="About eyebrow">
        <input className={styles.input} name="about_eyebrow" defaultValue={str('about_eyebrow')} />
      </Field>
      <Field label="About heading">
        <input className={styles.input} name="about_heading" defaultValue={str('about_heading')} />
      </Field>
      <Field label="Philosophy quote">
        <textarea className={styles.textarea} name="philosophy_quote" rows={3} defaultValue={str('philosophy_quote')} />
      </Field>
      <Field label="Contact eyebrow">
        <input className={styles.input} name="contact_eyebrow" defaultValue={str('contact_eyebrow')} />
      </Field>
      <Field label="Contact heading">
        <input className={styles.input} name="contact_heading" defaultValue={str('contact_heading')} />
      </Field>
      <Field label="Contact subheading">
        <textarea className={styles.textarea} name="contact_subheading" rows={2} defaultValue={str('contact_subheading')} />
      </Field>
      <Field label="Closer heading">
        <input className={styles.input} name="closer_heading" defaultValue={str('closer_heading')} />
      </Field>
      <Field label="Local time zone">
        <input className={styles.input} name="local_time_zone" defaultValue={str('local_time_zone')} />
      </Field>
      <Field label="Footer note">
        <textarea className={styles.textarea} name="footer_note" rows={2} defaultValue={str('footer_note')} />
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
