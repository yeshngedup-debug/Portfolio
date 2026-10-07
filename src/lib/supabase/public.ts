import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Database } from './database.types'
import { supabaseEnv } from './env'

/**
 * A signed-out client for public content reads on the server.
 *
 * It never touches cookies, which is what makes it usable inside `'use cache'`
 * functions: a cached function cannot read request state, and a result cached
 * for one visitor must be valid for all of them. Because it is always anon,
 * RLS guarantees it only ever sees published/visible rows — a draft can never
 * leak into the shared cache.
 */
export function createPublicClient(): SupabaseClient<Database> {
  const { url, publishableKey } = supabaseEnv()
  return createClient<Database>(url, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
}
