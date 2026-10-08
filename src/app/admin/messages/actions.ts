'use server'

import { revalidatePath } from 'next/cache'
import { createServerSupabase } from '@/lib/supabase/server'

export async function updateMessageStatus(id: string, formData: FormData): Promise<void> {
  const supabase = await createServerSupabase()
  const status = String(formData.get('status') ?? '')
  const readAt = status === 'read' ? new Date().toISOString() : null
  const { error } = await supabase
    .from('contact_messages')
    .update({ status, read_at: readAt })
    .eq('id', id)
  if (error) return
  revalidatePath('/admin/messages')
}

export async function deleteMessage(id: string): Promise<void> {
  const supabase = await createServerSupabase()
  const { error } = await supabase.from('contact_messages').delete().eq('id', id)
  if (error) return
  revalidatePath('/admin/messages')
}
