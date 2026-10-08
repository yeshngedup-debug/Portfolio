'use server'

import { revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { createServerSupabase } from '@/lib/supabase/server'

const serviceSchema = z.object({
  index_label: z.string().trim().min(1, 'Index label is required.'),
  title: z.string().trim().min(1, 'Title is required.'),
  description: z.string(),
  tags: z.array(z.string()),
  image_id: z.string().nullable(),
  sort_order: z.coerce.number().int(),
  visible: z.boolean(),
})

export type ServiceFormState = { error?: string }

function parseForm(formData: FormData) {
  const list = (v: FormDataEntryValue | null) =>
    String(v ?? '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
  return {
    index_label: formData.get('index_label'),
    title: formData.get('title'),
    description: formData.get('description') ?? '',
    tags: list(formData.get('tags')),
    image_id: formData.get('image_id') || null,
    sort_order: formData.get('sort_order') ?? 0,
    visible: formData.get('visible') === 'on',
  }
}

export async function createService(_prev: ServiceFormState, formData: FormData): Promise<ServiceFormState> {
  const parsed = serviceSchema.safeParse(parseForm(formData))
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input.' }
  }
  const supabase = await createServerSupabase()
  const { error } = await supabase.from('services').insert(parsed.data)
  if (error) return { error: error.message }
  revalidateTag('services', 'max')
  redirect('/admin/services')
}

export async function updateService(id: string, _prev: ServiceFormState, formData: FormData): Promise<ServiceFormState> {
  const parsed = serviceSchema.safeParse(parseForm(formData))
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input.' }
  }
  const supabase = await createServerSupabase()
  const { error } = await supabase
    .from('services')
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) return { error: error.message }
  revalidateTag('services', 'max')
  redirect('/admin/services')
}

export async function deleteService(id: string): Promise<void> {
  const supabase = await createServerSupabase()
  await supabase.from('services').delete().eq('id', id)
  revalidateTag('services', 'max')
  redirect('/admin/services')
}
