import { createServerClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import type { Database } from './database.types'
import { supabaseEnv } from './env'

/**
 * A client acting as the signed-in user, for Server Components, Server
 * Actions and Route Handlers. Create one per request; never share it.
 *
 * Never use it inside `'use cache'`: it reads cookies, so its results are
 * per-user. Public cached reads use `createPublicClient` instead.
 */
export async function createServerSupabase(): Promise<SupabaseClient<Database>> {
  const { url, publishableKey } = supabaseEnv()
  const cookieStore = await cookies()

  return createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options)
          }
        } catch (error) {
          // Server Components cannot write cookies. That is expected: the
          // session was already refreshed by `src/proxy.ts` on this request,
          // so the write is redundant here. Anything else is a real failure.
          if (!(error instanceof Error && /Cookies can only be modified/i.test(error.message))) {
            throw error
          }
        }
      },
    },
  })
}
