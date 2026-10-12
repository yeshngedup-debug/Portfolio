import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { supabaseEnv } from './lib/supabase/env'

/**
 * Refreshes session cookies for authenticated routes.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })
  const { url, publishableKey } = supabaseEnv()

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value)
        response = NextResponse.next({ request })
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options)
        }
        // Cache-Control etc. so a CDN never caches a response carrying auth cookies.
        for (const [key, value] of Object.entries(headers)) response.headers.set(key, value)
      },
    },
  })

  // Must run before anything else reads the session: it is what triggers the
  // refresh. getClaims() validates the JWT rather than trusting the cookie.
  await supabase.auth.getClaims()

  return response
}

export const config = {
  matcher: ['/login'],
}
