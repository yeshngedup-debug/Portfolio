'use server'

import { revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { createServerSupabase } from '@/lib/supabase/server'

const socialSchema = z.object({
  platform: z.string().trim().min(1, 'Platform is required.'),
  label: z.string().trim().min(1, 'Label is required.'),
  url: z.string().trim().min(1, 'URL is required.'),
  icon_key: z.string().trim().min(1, 'Icon key is required.'),
  sort_order: z.coerce.number().int(),
  visible: z.boolean(),
})

export type SocialFormState = { error?: string }

function parseForm(formData: FormData) {
  return {
    platform: formData.get('platform'),
    label: formData.get('label'),
    url: formData.get('url'),
    icon_key: formData.get('icon_key'),
    sort_order: formData.get('sort_order') ?? 0,
    visible: formData.get('visible') === 'on',
  }
}

export async function createSocial(_prev: SocialFormState, formData: FormData): Promise<SocialFormState> {
  const parsed = socialSchema.safeParse(parseForm(formData))
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input.' }
  }
  const supabase = await createServerSupabase()
  const { error } = await supabase.from('social_links').insert(parsed.data)
  if (error) return { error: error.message }
  revalidateTag('socials', 'max')
  redirect('/admin/socials')
}

export async function updateSocial(id: string, _prev: SocialFormState, formData: FormData): Promise<SocialFormState> {
  const parsed = socialSchema.safeParse(parseForm(formData))
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid input.' }
  }
  const supabase = await createServerSupabase()
  const { error } = await supabase
    .from('social_links')
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) return { error: error.message }
  revalidateTag('socials', 'max')
  redirect('/admin/socials')
}

export async function deleteSocial(id: string): Promise<void> {
  const supabase = await createServerSupabase()
  await supabase.from('social_links').delete().eq('id', id)
  revalidateTag('socials', 'max')
  redirect('/admin/socials')
}
