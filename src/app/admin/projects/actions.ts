'use server'

import { revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { createServerSupabase } from '@/lib/supabase/server'

const projectSchema = z.object({
  slug: z.string().trim().min(1, 'Slug is required.').regex(/^[a-z0-9-]+$/, 'Lowercase letters, numbers, dashes.'),
  title: z.string().trim().min(1, 'Title is required.'),
  category: z.string().trim().min(1),
  year: z.coerce.number().int().min(1990).max(2100),
  tag: z.string().trim().min(1),
  status: z.enum(['live', 'coming_soon']),
  summary: z.string(),
  body: z.string(),
  stack: z.array(z.string()),
  links: z.array(z.object({ label: z.string(), url: z.string() })),
  featured: z.boolean(),
  sort_order: z.coerce.number().int(),
  published: z.boolean(),
  seo_title: z.string().nullable(),
  seo_description: z.string().nullable(),
})

export type ProjectFormState = { error?: string; fieldErrors?: Record<string, string[]> }

function parseForm(formData: FormData) {
  const list = (v: FormDataEntryValue | null) =>
    String(v ?? '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
  return {
    slug: formData.get('slug'),
    title: formData.get('title'),
    category: formData.get('category'),
    year: formData.get('year'),
    tag: formData.get('tag'),
    status: formData.get('status'),
    summary: formData.get('summary') ?? '',
    body: formData.get('body') ?? '',
    stack: list(formData.get('stack')),
    links: (() => {
      // One "label: url" per line.
      return list(formData.get('links')).map((line) => {
        const i = line.indexOf(':')
        // Split on the first ':' that is not part of the URL scheme.
        const idx = line.indexOf('|')
        const label = idx >= 0 ? line.slice(0, idx).trim() : line.trim()
        const url = idx >= 0 ? line.slice(idx + 1).trim() : ''
        void i
        return { label, url }
      })
    })(),
    featured: formData.get('featured') === 'on',
    sort_order: formData.get('sort_order') ?? 0,
    published: formData.get('published') === 'on',
    seo_title: formData.get('seo_title') || null,
    seo_description: formData.get('seo_description') || null,
  }
}

export async function createProject(_prev: ProjectFormState, formData: FormData): Promise<ProjectFormState> {
  const parsed = projectSchema.safeParse(parseForm(formData))
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> }
  }
  const supabase = await createServerSupabase()
  const { published, ...rest } = parsed.data
  const { error } = await supabase.from('projects').insert({
    ...rest,
    published_at: published ? new Date().toISOString() : null,
  })
  if (error) return { error: error.message }
  revalidateTag('projects', 'max')
  redirect('/admin/projects')
}

export async function updateProject(id: string, _prev: ProjectFormState, formData: FormData): Promise<ProjectFormState> {
  const parsed = projectSchema.safeParse(parseForm(formData))
  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> }
  }
  const supabase = await createServerSupabase()
  const { published, ...rest } = parsed.data
  const { error } = await supabase
    .from('projects')
    .update({ ...rest, published_at: published ? new Date().toISOString() : null, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) return { error: error.message }
  revalidateTag('projects', 'max')
  redirect('/admin/projects')
}

export async function deleteProject(id: string): Promise<void> {
  const supabase = await createServerSupabase()
  await supabase.from('projects').delete().eq('id', id)
  revalidateTag('projects', 'max')
  redirect('/admin/projects')
}
