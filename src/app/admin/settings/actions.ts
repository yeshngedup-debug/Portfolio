'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { createServerSupabase } from '@/lib/supabase/server'

export type SettingsFormState = { error?: string }

export async function updateSettings(formData: FormData): Promise<SettingsFormState> {
  const supabase = await createServerSupabase()
  const { data: row, error: rowError } = await supabase
    .from('site_settings')
    .select('id')
    .limit(1)
    .maybeSingle()
  if (rowError) return { error: rowError.message }
  if (!row) return { error: 'No settings row found.' }

  const str = (key: string) => String(formData.get(key) ?? '').trim()
  const nullable = (key: string) => {
    const v = str(key)
    return v === '' ? null : v
  }
  const heroRoleLines = String(formData.get('hero_role_lines') ?? '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  const { error } = await supabase
    .from('site_settings')
    .update({
      site_title: str('site_title'),
      seo_description: str('seo_description'),
      hero_name: str('hero_name'),
      hero_role_lines: heroRoleLines,
      hero_bio: str('hero_bio'),
      hero_cta_label: str('hero_cta_label'),
      availability_label: str('availability_label'),
      availability_href: nullable('availability_href'),
      services_eyebrow: str('services_eyebrow'),
      services_heading: str('services_heading'),
      works_eyebrow: str('works_eyebrow'),
      works_heading: str('works_heading'),
      skills_eyebrow: str('skills_eyebrow'),
      skills_heading: str('skills_heading'),
      about_eyebrow: str('about_eyebrow'),
      about_heading: str('about_heading'),
      philosophy_quote: str('philosophy_quote'),
      contact_eyebrow: str('contact_eyebrow'),
      contact_heading: str('contact_heading'),
      contact_subheading: str('contact_subheading'),
      closer_heading: str('closer_heading'),
      local_time_zone: str('local_time_zone'),
      footer_note: str('footer_note'),
    })
    .eq('id', row.id)
  if (error) return { error: error.message }
  revalidateTag('settings', 'max')
  revalidatePath('/admin/settings')
  return {}
}
