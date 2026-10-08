import { redirect } from 'next/navigation'
import { createServerSupabase } from '@/lib/supabase/server'

/**
 * The auth half of the admin guard: a valid Supabase session must exist.
 * Used by the admin layout before any admin UI renders.
 */
export async function requireAdmin(): Promise<{ userId: string; email: string | null }> {
  const supabase = await createServerSupabase()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data.user) redirect('/login?next=/admin')

  // The other half: the user must be listed in public.admins. RLS lets
  // each user read only their own admin row, so a row here means listed.
  const { data: admin } = await supabase
    .from('admins')
    .select('user_id')
    .eq('user_id', data.user.id)
    .limit(1)
  if (!admin || admin.length === 0) redirect('/')

  return { userId: data.user.id, email: data.user.email ?? null }
}
